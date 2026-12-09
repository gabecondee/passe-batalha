CREATE TABLE public.nutrition_days (
 user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
 day date NOT NULL,
 meals jsonb NOT NULL DEFAULT '[]',
 completed uuid[] NOT NULL DEFAULT '{}',
 water integer[] NOT NULL DEFAULT '{}',
 frozen boolean NOT NULL DEFAULT false,
 PRIMARY KEY(user_id, day)
);
ALTER TABLE public.nutrition_days ENABLE ROW LEVEL SECURITY;
CREATE POLICY nutrition_days_read ON public.nutrition_days FOR SELECT TO authenticated USING (user_id = auth.uid());
REVOKE ALL ON public.nutrition_days FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.nutrition_days TO authenticated;

CREATE FUNCTION public.update_nutrition_day(p_action text DEFAULT 'read', p_meal uuid DEFAULT NULL,
 p_slot integer DEFAULT NULL, p_checked boolean DEFAULT true) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
 v_user uuid := auth.uid();
 v_day date := (now() AT TIME ZONE 'America/Sao_Paulo')::date;
 v_row public.nutrition_days;
 v_awarded boolean := false;
BEGIN
 IF v_user IS NULL THEN RAISE EXCEPTION 'Authentication required'; END IF;
 IF p_action IS NULL OR p_action NOT IN ('read','meal','water') OR p_checked IS NULL THEN RAISE EXCEPTION 'Invalid action'; END IF;
 -- Serializes initialization, changes and reward checks for this user.
 PERFORM 1 FROM public.profiles WHERE id = v_user FOR UPDATE;
 INSERT INTO public.nutrition_days(user_id,day) VALUES(v_user,v_day) ON CONFLICT DO NOTHING;
 SELECT * INTO STRICT v_row FROM public.nutrition_days WHERE user_id=v_user AND day=v_day FOR UPDATE;
 -- Freeze the plan on the first actual meal check, allowing setup beforehand.
 IF NOT v_row.frozen THEN
 SELECT coalesce(jsonb_agg(to_jsonb(s) ORDER BY s.time NULLS LAST,s.id),'[]') INTO v_row.meals
 FROM (SELECT m.id,m.name,m.meal_time AS time,
 coalesce(sum(f.kcal),0) AS kcal,coalesce(sum(f.carbs),0) AS carbs,
 coalesce(sum(f.protein),0) AS protein,coalesce(sum(f.fat),0) AS fat
 FROM public.meals m LEFT JOIN public.foods f ON f.meal_id=m.id AND f.user_id=v_user
 WHERE m.user_id=v_user GROUP BY m.id,m.name,m.meal_time) s;
 END IF;
 IF p_action='meal' THEN
 IF p_meal IS NULL OR NOT EXISTS (SELECT 1 FROM jsonb_array_elements(v_row.meals) m WHERE m->>'id'=p_meal::text)
 THEN RAISE EXCEPTION 'Meal not in daily plan'; END IF;
 v_row.completed := array_remove(v_row.completed,p_meal);
 v_row.frozen := true;
 IF p_checked THEN v_row.completed := array_append(v_row.completed,p_meal); END IF;
 ELSIF p_action='water' THEN
 IF p_slot IS NULL OR p_slot < 0 OR p_slot > 199 THEN RAISE EXCEPTION 'Invalid water slot'; END IF;
 v_row.water := array_remove(v_row.water,p_slot);
 IF p_checked THEN v_row.water := array_append(v_row.water,p_slot); END IF;
 END IF;
 UPDATE public.nutrition_days SET meals=v_row.meals,completed=v_row.completed,water=v_row.water,frozen=v_row.frozen WHERE user_id=v_user AND day=v_day;
 IF p_action='meal' AND p_checked AND jsonb_array_length(v_row.meals)>0
 AND cardinality(v_row.completed)=jsonb_array_length(v_row.meals)
 AND NOT EXISTS(SELECT 1 FROM public.xp_events WHERE user_id=v_user AND area='physical' AND source_type='diet_daily' AND source_id=v_day::text) THEN
 PERFORM public.record_xp_event(v_user,'physical','diet_daily',v_day::text,10);
 v_awarded := true;
 END IF;
 RETURN jsonb_build_object('day',to_jsonb(v_row),'awarded',v_awarded);
END;
$$;
REVOKE ALL ON FUNCTION public.update_nutrition_day(text,uuid,integer,boolean) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.update_nutrition_day(text,uuid,integer,boolean) TO authenticated;
