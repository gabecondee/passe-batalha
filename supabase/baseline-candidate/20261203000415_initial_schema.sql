-- CANDIDATA NÃO VALIDADA. SOMENTE SUPABASE LOCAL DESCARTÁVEL.
-- Fonte: catálogos do projeto confirmado; captura privada somente leitura.
-- Não aplicar em produção. Não inclui registros de usuários ou catálogos de referência.
-- Identificador gerado pela Supabase CLI 3.5.0; aguarda validação na stack oficial.
BEGIN;
SET LOCAL search_path = public, extensions;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA "extensions";
CREATE EXTENSION IF NOT EXISTS "pgcrypto" WITH SCHEMA "extensions";

CREATE TABLE public."achievement_xp_rules" (
  "achievement_id" text NOT NULL,
  "area" text NOT NULL,
  "xp" integer NOT NULL
);
ALTER TABLE public."achievement_xp_rules" OWNER TO "postgres";

CREATE TABLE public."agenda_categories" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "key" text NOT NULL,
  "label" text NOT NULL,
  "icon" text DEFAULT '📄'::text,
  "color" text DEFAULT 'text-cyan-400 border-cyan-400/50'::text,
  "bg" text DEFAULT 'bg-cyan-400/10'::text,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."agenda_categories" OWNER TO "postgres";

CREATE TABLE public."agenda_events" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "title" text NOT NULL,
  "category" text,
  "event_date" date NOT NULL,
  "event_time" time without time zone,
  "recurrence" text,
  "description" text,
  "status" text DEFAULT 'pending'::text,
  "source" text DEFAULT 'manual'::text,
  "created_at" timestamp with time zone DEFAULT now(),
  "google_calendar_id" text,
  "google_calendar_link" text
);
ALTER TABLE public."agenda_events" OWNER TO "postgres";

CREATE TABLE public."boss_battles" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "boss_id" text NOT NULL,
  "status" text NOT NULL,
  "started_at" timestamp with time zone,
  "duration_days" integer,
  "days_history" jsonb,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."boss_battles" OWNER TO "postgres";

CREATE TABLE public."cakto_products" (
  "cakto_product_id" text NOT NULL,
  "plan" text NOT NULL,
  "name" text
);
ALTER TABLE public."cakto_products" OWNER TO "postgres";

CREATE TABLE public."cakto_subscriptions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid,
  "email" text NOT NULL,
  "cakto_customer_id" text,
  "cakto_subscription_id" text,
  "plan" text,
  "status" text DEFAULT 'active'::text NOT NULL,
  "current_period_end" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now(),
  "updated_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."cakto_subscriptions" OWNER TO "postgres";

CREATE TABLE public."cakto_webhook_events" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "cakto_event_id" text,
  "event_type" text NOT NULL,
  "payload" jsonb NOT NULL,
  "processed" boolean DEFAULT false,
  "error" text,
  "received_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."cakto_webhook_events" OWNER TO "postgres";

CREATE TABLE public."custom_bosses" (
  "id" text NOT NULL,
  "user_id" uuid,
  "name" text NOT NULL,
  "class" text,
  "portrait" text,
  "description" text,
  "origin" text,
  "vice" text,
  "difficulty" text,
  "xp_reward" integer,
  "duration_days" integer,
  "rules" jsonb,
  "abilities" jsonb,
  "weaknesses" jsonb,
  "daily_tasks" jsonb,
  "created_at" timestamp with time zone DEFAULT now(),
  "is_system" boolean DEFAULT false,
  "attribute_area" text DEFAULT 'Mental'::text,
  "penalty_xp" integer DEFAULT 100,
  "max_fails" integer DEFAULT 3
);
ALTER TABLE public."custom_bosses" OWNER TO "postgres";

CREATE TABLE public."diet_plans" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "gender" text,
  "age" integer,
  "height" integer,
  "weight" numeric,
  "activity" text,
  "goal" text,
  "kcal_target" integer,
  "protein_target" integer,
  "carbs_target" integer,
  "fat_target" integer,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."diet_plans" OWNER TO "postgres";

CREATE TABLE public."exercises" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "day_of_week" text,
  "name" text NOT NULL,
  "sets" integer,
  "reps" integer,
  "weight_kg" numeric,
  "created_at" timestamp with time zone DEFAULT now(),
  "sets_details" jsonb
);
ALTER TABLE public."exercises" OWNER TO "postgres";

CREATE TABLE public."foods" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "meal_id" uuid NOT NULL,
  "name" text,
  "quantity" numeric,
  "kcal" integer,
  "carbs" numeric,
  "protein" numeric,
  "fat" numeric,
  "created_at" timestamp with time zone DEFAULT now(),
  "user_id" uuid NOT NULL
);
ALTER TABLE public."foods" OWNER TO "postgres";

CREATE TABLE public."google_calendar_connections" (
  "user_id" uuid NOT NULL,
  "access_token" text NOT NULL,
  "refresh_token" text NOT NULL,
  "expires_at" timestamp with time zone NOT NULL,
  "needs_reconnect" boolean DEFAULT false NOT NULL,
  "revision" uuid DEFAULT gen_random_uuid() NOT NULL
);
ALTER TABLE public."google_calendar_connections" OWNER TO "postgres";

CREATE TABLE public."google_calendar_oauth_states" (
  "state_hash" text NOT NULL,
  "user_id" uuid NOT NULL,
  "return_origin" text NOT NULL,
  "expires_at" timestamp with time zone NOT NULL
);
ALTER TABLE public."google_calendar_oauth_states" OWNER TO "postgres";

CREATE TABLE public."journal_entries" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "title" character varying(120) NOT NULL,
  "category" text NOT NULL,
  "content" text NOT NULL,
  "entry_date" date,
  "word_count" integer,
  "reading_minutes" integer,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."journal_entries" OWNER TO "postgres";

CREATE TABLE public."meals" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "name" text,
  "meal_time" text,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."meals" OWNER TO "postgres";

CREATE TABLE public."missions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "type" text,
  "attribute" text NOT NULL,
  "daily_action" text,
  "week_days" jsonb,
  "difficulty" integer NOT NULL,
  "xp_reward" integer,
  "progress" numeric DEFAULT 0,
  "status" text,
  "last_daily_action_date" date,
  "completed_dates" jsonb,
  "deadline" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now(),
  "notified" boolean DEFAULT false
);
ALTER TABLE public."missions" OWNER TO "postgres";

CREATE TABLE public."profiles" (
  "id" uuid NOT NULL,
  "name" text NOT NULL,
  "avatar" text DEFAULT '/placeholder.svg'::text,
  "level" integer DEFAULT 1 NOT NULL,
  "total_xp" integer DEFAULT 0 NOT NULL,
  "xp_to_next_level" integer DEFAULT 100 NOT NULL,
  "current_xp" integer DEFAULT 0 NOT NULL,
  "energy" integer DEFAULT 100 NOT NULL,
  "max_energy" integer DEFAULT 100 NOT NULL,
  "rank" integer DEFAULT 0 NOT NULL,
  "title" text DEFAULT 'Iniciante'::text NOT NULL,
  "created_at" timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  "updated_at" timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  "xp_physical" integer DEFAULT 0,
  "xp_mental" integer DEFAULT 0,
  "xp_spiritual" integer DEFAULT 0,
  "xp_professional" integer DEFAULT 0,
  "xp_financial" integer DEFAULT 0,
  "onboarding_completed" boolean DEFAULT false,
  "class" text,
  "main_area" text,
  "avatar_url" text,
  "last_seen_level" integer DEFAULT 1,
  "birth_date" date,
  "weight" numeric,
  "height" numeric,
  "gender" text,
  "password_set" boolean DEFAULT false NOT NULL
);
ALTER TABLE public."profiles" OWNER TO "postgres";

CREATE TABLE public."shop_items" (
  "id" text NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "cost" integer DEFAULT 0 NOT NULL,
  "category" text NOT NULL,
  "image_url" text NOT NULL,
  "shield_days" integer DEFAULT 0,
  "accent" text DEFAULT 'gold'::text,
  "status" boolean DEFAULT true NOT NULL,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."shop_items" OWNER TO "postgres";

CREATE TABLE public."skills" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "description" text,
  "icon" text DEFAULT '⭐'::text,
  "attribute" text NOT NULL,
  "is_default" boolean DEFAULT false,
  "user_id" uuid,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."skills" OWNER TO "postgres";

CREATE TABLE public."subscriptions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "stripe_customer_id" text,
  "stripe_subscription_id" text,
  "status" text NOT NULL,
  "current_period_end" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."subscriptions" OWNER TO "postgres";

CREATE TABLE public."training_plans" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "age" integer,
  "height" numeric,
  "weight" numeric,
  "days_of_week" jsonb,
  "schedule_time" time without time zone,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."training_plans" OWNER TO "postgres";

CREATE TABLE public."transactions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "description" text NOT NULL,
  "category" text NOT NULL,
  "type" text NOT NULL,
  "date" date NOT NULL,
  "amount" numeric NOT NULL,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."transactions" OWNER TO "postgres";

CREATE TABLE public."user_achievements" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "achievement_id" text NOT NULL,
  "unlocked_at" timestamp with time zone DEFAULT now(),
  "notified" boolean DEFAULT false
);
ALTER TABLE public."user_achievements" OWNER TO "postgres";

CREATE TABLE public."user_attributes" (
  "user_id" uuid NOT NULL,
  "initial_xp" jsonb,
  "updated_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."user_attributes" OWNER TO "postgres";

CREATE TABLE public."user_day_muscles" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "day_of_week" text NOT NULL,
  "muscles" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."user_day_muscles" OWNER TO "postgres";

CREATE TABLE public."user_economy" (
  "user_id" uuid NOT NULL,
  "streak_days" integer DEFAULT 0,
  "best_streak" integer DEFAULT 0,
  "total_fragments" integer DEFAULT 0,
  "streak_shields" integer DEFAULT 0,
  "last_checkin_date" date
);
ALTER TABLE public."user_economy" OWNER TO "postgres";

CREATE TABLE public."user_redemptions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "item_id" text NOT NULL,
  "cost" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."user_redemptions" OWNER TO "postgres";

CREATE TABLE public."user_stats" (
  "user_id" uuid NOT NULL,
  "trainings_completed" integer DEFAULT 0,
  "diet_plans_created" integer DEFAULT 0,
  "journal_entries" integer DEFAULT 0,
  "seasons_won" integer DEFAULT 0,
  "updated_at" timestamp with time zone DEFAULT now()
);
ALTER TABLE public."user_stats" OWNER TO "postgres";

CREATE TABLE public."workout_logs" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "date" date,
  "status" text,
  "created_at" timestamp with time zone DEFAULT now(),
  "details" jsonb
);
ALTER TABLE public."workout_logs" OWNER TO "postgres";

CREATE TABLE public."xp_events" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "area" text NOT NULL,
  "source_type" text NOT NULL,
  "source_id" text NOT NULL,
  "requested_amount" bigint NOT NULL,
  "amount" bigint NOT NULL,
  "balance_after" bigint NOT NULL,
  "metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);
ALTER TABLE public."xp_events" OWNER TO "postgres";
ALTER TABLE public."achievement_xp_rules" ADD CONSTRAINT "achievement_xp_rules_xp_check" CHECK ((xp >= 0));
ALTER TABLE public."agenda_events" ADD CONSTRAINT "agenda_events_recurrence_check" CHECK ((recurrence = ANY (ARRAY['none'::text, 'daily'::text, 'weekly'::text, 'monthly'::text])));
ALTER TABLE public."cakto_products" ADD CONSTRAINT "cakto_products_plan_check" CHECK ((plan = ANY (ARRAY['monthly'::text, 'annual'::text])));
ALTER TABLE public."cakto_subscriptions" ADD CONSTRAINT "cakto_subscriptions_plan_check" CHECK ((plan = ANY (ARRAY['monthly'::text, 'annual'::text])));
ALTER TABLE public."cakto_subscriptions" ADD CONSTRAINT "cakto_subscriptions_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'past_due'::text, 'canceled'::text, 'paused'::text])));
ALTER TABLE public."shop_items" ADD CONSTRAINT "shop_items_category_check" CHECK ((category = ANY (ARRAY['physical'::text, 'consumable'::text])));
ALTER TABLE public."transactions" ADD CONSTRAINT "transactions_type_check" CHECK ((type = ANY (ARRAY['income'::text, 'expense'::text, 'investment'::text])));
ALTER TABLE public."xp_events" ADD CONSTRAINT "xp_events_area_check" CHECK ((area = ANY (ARRAY['physical'::text, 'mental'::text, 'spiritual'::text, 'professional'::text, 'financial'::text])));
ALTER TABLE public."achievement_xp_rules" ADD CONSTRAINT "achievement_xp_rules_pkey" PRIMARY KEY (achievement_id);
ALTER TABLE public."agenda_categories" ADD CONSTRAINT "agenda_categories_pkey" PRIMARY KEY (id);
ALTER TABLE public."agenda_events" ADD CONSTRAINT "agenda_events_pkey" PRIMARY KEY (id);
ALTER TABLE public."boss_battles" ADD CONSTRAINT "boss_battles_pkey" PRIMARY KEY (id);
ALTER TABLE public."cakto_products" ADD CONSTRAINT "cakto_products_pkey" PRIMARY KEY (cakto_product_id);
ALTER TABLE public."cakto_subscriptions" ADD CONSTRAINT "cakto_subscriptions_pkey" PRIMARY KEY (id);
ALTER TABLE public."cakto_webhook_events" ADD CONSTRAINT "cakto_webhook_events_pkey" PRIMARY KEY (id);
ALTER TABLE public."custom_bosses" ADD CONSTRAINT "custom_bosses_pkey" PRIMARY KEY (id);
ALTER TABLE public."diet_plans" ADD CONSTRAINT "diet_plans_pkey" PRIMARY KEY (id);
ALTER TABLE public."exercises" ADD CONSTRAINT "exercises_pkey" PRIMARY KEY (id);
ALTER TABLE public."foods" ADD CONSTRAINT "foods_pkey" PRIMARY KEY (id);
ALTER TABLE public."google_calendar_connections" ADD CONSTRAINT "google_calendar_connections_pkey" PRIMARY KEY (user_id);
ALTER TABLE public."google_calendar_oauth_states" ADD CONSTRAINT "google_calendar_oauth_states_pkey" PRIMARY KEY (state_hash);
ALTER TABLE public."journal_entries" ADD CONSTRAINT "journal_entries_pkey" PRIMARY KEY (id);
ALTER TABLE public."meals" ADD CONSTRAINT "meals_pkey" PRIMARY KEY (id);
ALTER TABLE public."missions" ADD CONSTRAINT "missions_pkey" PRIMARY KEY (id);
ALTER TABLE public."profiles" ADD CONSTRAINT "profiles_pkey" PRIMARY KEY (id);
ALTER TABLE public."shop_items" ADD CONSTRAINT "shop_items_pkey" PRIMARY KEY (id);
ALTER TABLE public."skills" ADD CONSTRAINT "skills_pkey" PRIMARY KEY (id);
ALTER TABLE public."subscriptions" ADD CONSTRAINT "subscriptions_pkey" PRIMARY KEY (id);
ALTER TABLE public."training_plans" ADD CONSTRAINT "training_plans_pkey" PRIMARY KEY (id);
ALTER TABLE public."transactions" ADD CONSTRAINT "transactions_pkey" PRIMARY KEY (id);
ALTER TABLE public."user_achievements" ADD CONSTRAINT "user_achievements_pkey" PRIMARY KEY (id);
ALTER TABLE public."user_attributes" ADD CONSTRAINT "user_attributes_pkey" PRIMARY KEY (user_id);
ALTER TABLE public."user_day_muscles" ADD CONSTRAINT "user_day_muscles_pkey" PRIMARY KEY (id);
ALTER TABLE public."user_economy" ADD CONSTRAINT "user_economy_pkey" PRIMARY KEY (user_id);
ALTER TABLE public."user_redemptions" ADD CONSTRAINT "user_redemptions_pkey" PRIMARY KEY (id);
ALTER TABLE public."user_stats" ADD CONSTRAINT "user_stats_pkey" PRIMARY KEY (user_id);
ALTER TABLE public."workout_logs" ADD CONSTRAINT "workout_logs_pkey" PRIMARY KEY (id);
ALTER TABLE public."xp_events" ADD CONSTRAINT "xp_events_pkey" PRIMARY KEY (id);
ALTER TABLE public."agenda_categories" ADD CONSTRAINT "agenda_categories_key_key" UNIQUE (key);
ALTER TABLE public."cakto_subscriptions" ADD CONSTRAINT "cakto_subscriptions_cakto_subscription_id_key" UNIQUE (cakto_subscription_id);
ALTER TABLE public."cakto_webhook_events" ADD CONSTRAINT "cakto_webhook_events_cakto_event_id_key" UNIQUE (cakto_event_id);
ALTER TABLE public."google_calendar_oauth_states" ADD CONSTRAINT "google_calendar_oauth_states_user_id_key" UNIQUE (user_id);
ALTER TABLE public."user_achievements" ADD CONSTRAINT "user_achievements_user_id_achievement_id_key" UNIQUE (user_id, achievement_id);
ALTER TABLE public."user_day_muscles" ADD CONSTRAINT "user_day_muscles_user_day_key" UNIQUE (user_id, day_of_week);
ALTER TABLE public."xp_events" ADD CONSTRAINT "xp_events_user_id_area_source_type_source_id_key" UNIQUE (user_id, area, source_type, source_id);
ALTER TABLE public."agenda_events" ADD CONSTRAINT "agenda_events_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."boss_battles" ADD CONSTRAINT "boss_battles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."cakto_subscriptions" ADD CONSTRAINT "cakto_subscriptions_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id);
ALTER TABLE public."custom_bosses" ADD CONSTRAINT "custom_bosses_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."diet_plans" ADD CONSTRAINT "diet_plans_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."exercises" ADD CONSTRAINT "exercises_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."foods" ADD CONSTRAINT "foods_meal_id_fkey" FOREIGN KEY (meal_id) REFERENCES meals(id) ON DELETE CASCADE;
ALTER TABLE public."foods" ADD CONSTRAINT "foods_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."google_calendar_connections" ADD CONSTRAINT "google_calendar_connections_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."google_calendar_oauth_states" ADD CONSTRAINT "google_calendar_oauth_states_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."journal_entries" ADD CONSTRAINT "journal_entries_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."meals" ADD CONSTRAINT "meals_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."missions" ADD CONSTRAINT "missions_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."profiles" ADD CONSTRAINT "profiles_id_fkey" FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."skills" ADD CONSTRAINT "skills_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."subscriptions" ADD CONSTRAINT "subscriptions_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."training_plans" ADD CONSTRAINT "training_plans_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."transactions" ADD CONSTRAINT "transactions_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."user_achievements" ADD CONSTRAINT "user_achievements_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."user_attributes" ADD CONSTRAINT "user_attributes_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."user_day_muscles" ADD CONSTRAINT "user_day_muscles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."user_economy" ADD CONSTRAINT "user_economy_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."user_redemptions" ADD CONSTRAINT "user_redemptions_item_id_fkey" FOREIGN KEY (item_id) REFERENCES shop_items(id) ON DELETE CASCADE;
ALTER TABLE public."user_redemptions" ADD CONSTRAINT "user_redemptions_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."user_stats" ADD CONSTRAINT "user_stats_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."workout_logs" ADD CONSTRAINT "workout_logs_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE public."xp_events" ADD CONSTRAINT "xp_events_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
CREATE INDEX cakto_subscriptions_email_idx ON public.cakto_subscriptions USING btree (email);
CREATE INDEX cakto_subscriptions_status_idx ON public.cakto_subscriptions USING btree (status);
CREATE INDEX cakto_subscriptions_user_id_idx ON public.cakto_subscriptions USING btree (user_id);
CREATE INDEX cakto_webhook_events_event_type_idx ON public.cakto_webhook_events USING btree (event_type);
CREATE INDEX cakto_webhook_events_processed_idx ON public.cakto_webhook_events USING btree (processed);
CREATE INDEX xp_events_user_date ON public.xp_events USING btree (user_id, created_at, id);

CREATE OR REPLACE FUNCTION public.credit_achievement_xp()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_rule public.achievement_xp_rules;
BEGIN
  IF TG_OP='UPDATE' AND (NEW.user_id IS DISTINCT FROM OLD.user_id OR NEW.achievement_id IS DISTINCT FROM OLD.achievement_id) THEN
    RAISE EXCEPTION 'Achievement identity cannot change';
  END IF;
  SELECT * INTO v_rule FROM public.achievement_xp_rules WHERE achievement_id=NEW.achievement_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Unknown achievement XP rule: %',NEW.achievement_id; END IF;
  PERFORM public.record_xp_event(NEW.user_id,v_rule.area,'achievement',NEW.achievement_id,v_rule.xp);
  RETURN NEW;
END;
$function$
;
ALTER FUNCTION public.credit_achievement_xp() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.credit_mission_xp()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE v_day text; v_xp integer; v_old jsonb := '[]'::jsonb;
BEGIN
  IF TG_OP='UPDATE' THEN
    IF NEW.user_id IS DISTINCT FROM OLD.user_id THEN RAISE EXCEPTION 'Mission owner cannot change'; END IF;
    v_old := CASE WHEN jsonb_typeof(OLD.completed_dates)='array' THEN OLD.completed_dates ELSE '[]'::jsonb END;
  END IF;
  v_xp := CASE NEW.difficulty WHEN 1 THEN 5 WHEN 2 THEN 10 WHEN 3 THEN 20 WHEN 4 THEN 35 WHEN 5 THEN 50 END;
  IF v_xp IS NULL THEN RAISE EXCEPTION 'Invalid mission difficulty'; END IF;
  FOR v_day IN SELECT DISTINCT value FROM jsonb_array_elements_text(
    CASE WHEN jsonb_typeof(NEW.completed_dates)='array' THEN NEW.completed_dates ELSE '[]'::jsonb END
  ) WHERE NOT (v_old ? value) LOOP
    PERFORM public.record_xp_event(NEW.user_id,NEW.attribute,'mission_daily',NEW.id::text||':'||v_day,v_xp,
      jsonb_build_object('date',v_day,'difficulty',NEW.difficulty));
  END LOOP;
  RETURN NEW;
END;
$function$
;
ALTER FUNCTION public.credit_mission_xp() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.credit_workout_xp()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
BEGIN
  IF TG_OP='UPDATE' AND NEW.user_id IS DISTINCT FROM OLD.user_id THEN RAISE EXCEPTION 'Workout owner cannot change'; END IF;
  IF NEW.status='success' THEN
    PERFORM public.record_xp_event(NEW.user_id,'physical','workout',NEW.id::text,10);
  END IF;
  RETURN NEW;
END;
$function$
;
ALTER FUNCTION public.credit_workout_xp() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.delete_user_account()
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  DELETE FROM auth.users WHERE id = auth.uid();
END;
$function$
;
ALTER FUNCTION public.delete_user_account() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
BEGIN
  INSERT INTO public.profiles (id, name, avatar)
  VALUES (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar'
  );

  INSERT INTO public.user_economy (user_id)
  VALUES (new.id);

  RETURN new;
END;
$function$
;
ALTER FUNCTION public.handle_new_user() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.protect_completed_workout()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
BEGIN
  IF current_user IN ('anon','authenticated') AND (
    NEW.id IS DISTINCT FROM OLD.id OR NEW.user_id IS DISTINCT FROM OLD.user_id OR
    (OLD.status='success' AND NEW.status IS DISTINCT FROM 'success')
  ) THEN
    RAISE EXCEPTION 'A confirmed workout cannot be reopened by a stale save' USING ERRCODE='23514';
  END IF;
  RETURN NEW;
END;
$function$
;
ALTER FUNCTION public.protect_completed_workout() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.protect_recorded_boss_days()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'pg_catalog', 'public'
AS $function$
declare
  recorded_day jsonb;
  replacement jsonb;
  matching_days integer;
begin
  -- Must remain SECURITY INVOKER: SECURITY DEFINER would make app requests
  -- run this check as the function owner, bypassing protection for everyone.
  -- Check the actual database role, never a client-controlled profile/JWT field.
  if current_user in ('postgres', 'supabase_admin') then
    return new;
  end if;

  if new.days_history is not distinct from old.days_history then
    return new;
  end if;

  for recorded_day in
    select value from jsonb_array_elements(coalesce(old.days_history, '[]'::jsonb))
    where value->>'status' in ('success', 'fail')
  loop
    select count(*), jsonb_agg(value)->0 into matching_days, replacement
    from jsonb_array_elements(coalesce(new.days_history, '[]'::jsonb))
    where value->>'day' = recorded_day->>'day';

    if matching_days <> 1 or replacement is distinct from recorded_day then
      raise exception using
        errcode = '23514',
        message = 'Um dia de batalha já confirmado não pode ser sobrescrito pelo aplicativo. Atualize a batalha antes de tentar novamente.';
    end if;
  end loop;

  return new;
end;
$function$
;
ALTER FUNCTION public.protect_recorded_boss_days() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.protect_xp_balances()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO ''
AS $function$
BEGIN
  -- This function is SECURITY INVOKER. Only the private definer functions and
  -- administrative SQL may write balances. Nested trigger depth is not a bypass.
  IF TG_OP='INSERT' THEN
    IF current_user IN ('anon','authenticated') AND
      (coalesce(NEW.xp_physical,0)<>0 OR coalesce(NEW.xp_mental,0)<>0 OR
       coalesce(NEW.xp_spiritual,0)<>0 OR coalesce(NEW.xp_professional,0)<>0 OR coalesce(NEW.xp_financial,0)<>0) THEN
      RAISE EXCEPTION 'New profiles must start with zero earned XP' USING ERRCODE='42501';
    END IF;
    RETURN NEW;
  END IF;
  IF current_user IN ('anon','authenticated') AND (
    ROW(NEW.xp_physical,NEW.xp_mental,NEW.xp_spiritual,NEW.xp_professional,NEW.xp_financial)
    IS DISTINCT FROM
    ROW(OLD.xp_physical,OLD.xp_mental,OLD.xp_spiritual,OLD.xp_professional,OLD.xp_financial)
  ) THEN
    RAISE EXCEPTION 'XP is managed by confirmed activities. Refresh the app.' USING ERRCODE='42501';
  END IF;
  RETURN NEW;
END;
$function$
;
ALTER FUNCTION public.protect_xp_balances() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.record_xp_event(p_user uuid, p_area text, p_source text, p_id text, p_amount bigint, p_metadata jsonb DEFAULT '{}'::jsonb)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_before bigint;
  v_after bigint;
  v_inserted uuid;
BEGIN
  IF p_area NOT IN ('physical','mental','spiritual','professional','financial') THEN
    RAISE EXCEPTION 'Invalid XP area: %',p_area;
  END IF;
  -- Lock the SAME profile for every source/area: serializes different tabs and
  -- simultaneous mission/achievement/workout/boss operations for this user.
  EXECUTE format('SELECT coalesce(%I,0) FROM public.profiles WHERE id=$1 FOR UPDATE','xp_'||p_area)
    INTO v_before USING p_user;
  IF v_before IS NULL THEN RAISE EXCEPTION 'XP profile missing'; END IF;
  v_after := greatest(0,v_before+p_amount);
  INSERT INTO public.xp_events(user_id,area,source_type,source_id,
    requested_amount,amount,balance_after,metadata)
  VALUES(p_user,p_area,p_source,p_id,p_amount,v_after-v_before,v_after,p_metadata)
  ON CONFLICT(user_id,area,source_type,source_id) DO NOTHING
  RETURNING id INTO v_inserted;
  IF v_inserted IS NOT NULL THEN
    EXECUTE format('UPDATE public.profiles SET %I=$1 WHERE id=$2','xp_'||p_area)
      USING v_after,p_user;
  END IF;
END;
$function$
;
ALTER FUNCTION public.record_xp_event(uuid,text,text,text,bigint,jsonb) OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.settle_boss_xp()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
  v_boss public.custom_bosses; v_rules jsonb; v_areas jsonb;
  v_attrs text[] := '{}'; v_label text; v_attr text;
  v_total bigint; v_part bigint; v_first bigint; v_count integer; v_i integer;
BEGIN
  IF TG_OP='UPDATE' AND (NEW.user_id IS DISTINCT FROM OLD.user_id OR NEW.boss_id IS DISTINCT FROM OLD.boss_id) THEN
    RAISE EXCEPTION 'Battle identity cannot change';
  END IF;
  IF NEW.status NOT IN ('won','lost') THEN RETURN NEW; END IF;
  PERFORM 1 FROM public.profiles WHERE id=NEW.user_id FOR UPDATE;
  IF EXISTS(SELECT 1 FROM public.xp_events WHERE user_id=NEW.user_id
    AND source_type='boss' AND source_id=NEW.id::text) THEN RETURN NEW; END IF;
  SELECT * INTO v_boss FROM public.custom_bosses
    WHERE id=NEW.boss_id AND (user_id=NEW.user_id OR is_system=true);
  IF NOT FOUND THEN RAISE EXCEPTION 'Boss XP rules missing: %',NEW.boss_id; END IF;
  v_rules := coalesce(v_boss.rules,'{}'::jsonb);
  IF NEW.status='won' THEN
    v_total := coalesce((v_rules->>'rewardXp')::bigint,nullif(v_boss.xp_reward,0),300);
    v_areas := coalesce(v_rules->'rewardAreas',jsonb_build_array(coalesce(v_boss.attribute_area,'Mental')));
  ELSE
    v_total := coalesce((v_rules->>'penaltyPoints')::bigint,nullif(v_boss.penalty_xp,0),100);
    v_areas := coalesce(v_rules->'penaltyAreas',jsonb_build_array(coalesce(v_boss.attribute_area,'Mental')));
  END IF;
  FOR v_label IN SELECT lower(value) FROM jsonb_array_elements_text(v_areas) LOOP
    v_attr := CASE WHEN v_label LIKE '%mental%' THEN 'mental'
      WHEN v_label LIKE '%espiritual%' THEN 'spiritual'
      WHEN v_label LIKE '%físic%' OR v_label LIKE '%fisic%' THEN 'physical'
      WHEN v_label LIKE '%profission%' THEN 'professional'
      WHEN v_label LIKE '%financeir%' THEN 'financial' END;
    IF v_attr IS NOT NULL AND NOT v_attr=ANY(v_attrs) THEN v_attrs:=array_append(v_attrs,v_attr); END IF;
  END LOOP;
  v_count:=cardinality(v_attrs);
  IF v_count=0 OR v_total<=0 THEN RETURN NEW; END IF;
  FOR v_i IN 1..v_count LOOP
    IF v_count=2 THEN
      v_first:=round(v_total*0.3);
      v_part:=CASE WHEN v_i=1 THEN v_first ELSE v_total-v_first END;
    ELSE
      v_part:=v_total/v_count+CASE WHEN v_i<=v_total%v_count THEN 1 ELSE 0 END;
    END IF;
    PERFORM public.record_xp_event(NEW.user_id,v_attrs[v_i],'boss',NEW.id::text,
      CASE WHEN NEW.status='lost' THEN -v_part ELSE v_part END,
      jsonb_build_object('boss_id',NEW.boss_id,'status',NEW.status,'rules',v_rules));
  END LOOP;
  RETURN NEW;
END;
$function$
;
ALTER FUNCTION public.settle_boss_xp() OWNER TO "postgres";

CREATE OR REPLACE FUNCTION public.xp_control_status()
 RETURNS boolean
 LANGUAGE sql
 STABLE
 SET search_path TO ''
AS $function$
  SELECT auth.uid() IS NOT NULL AND to_regclass('public.xp_events') IS NOT NULL AND NOT EXISTS(
    SELECT 1 FROM (VALUES
      ('profiles','protect_xp_balances'),('missions','credit_mission_xp'),
      ('user_achievements','credit_achievement_xp'),('workout_logs','credit_workout_xp'),
      ('boss_battles','settle_boss_xp'),('workout_logs','protect_completed_workout')
    ) expected(table_name,trigger_name)
    WHERE NOT EXISTS(SELECT 1 FROM pg_trigger t JOIN pg_class c ON c.oid=t.tgrelid
      JOIN pg_namespace n ON n.oid=c.relnamespace
      WHERE n.nspname='public' AND c.relname=expected.table_name
        AND t.tgname=expected.trigger_name AND t.tgenabled IN ('O','A') AND NOT t.tgisinternal)
  );
$function$
;
ALTER FUNCTION public.xp_control_status() OWNER TO "postgres";

CREATE VIEW public."global_ranking" WITH (security_invoker=true) AS
 SELECT p.id,
    p.name,
    p.avatar,
    p.created_at,
    (GREATEST(0, COALESCE(p.xp_physical, 0))::bigint + GREATEST(0, COALESCE(p.xp_mental, 0)) + GREATEST(0, COALESCE(p.xp_spiritual, 0)) + GREATEST(0, COALESCE(p.xp_professional, 0)) + GREATEST(0, COALESCE(p.xp_financial, 0)))::integer AS total_xp,
    COALESCE(e.streak_days, 0) AS streak
   FROM profiles p
     LEFT JOIN user_economy e ON e.user_id = p.id;
ALTER VIEW public."global_ranking" OWNER TO "postgres";
ALTER TABLE public."achievement_xp_rules" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."agenda_categories" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."agenda_events" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."boss_battles" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."cakto_products" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."cakto_subscriptions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."cakto_webhook_events" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."custom_bosses" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."diet_plans" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."exercises" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."foods" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."google_calendar_connections" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."google_calendar_oauth_states" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."journal_entries" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."meals" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."missions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."profiles" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."shop_items" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."skills" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."subscriptions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."training_plans" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."transactions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."user_achievements" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."user_attributes" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."user_day_muscles" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."user_economy" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."user_redemptions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."user_stats" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."workout_logs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."xp_events" ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION handle_new_user();

CREATE TRIGGER protect_recorded_boss_days BEFORE UPDATE OF days_history ON boss_battles FOR EACH ROW EXECUTE FUNCTION protect_recorded_boss_days();

CREATE TRIGGER protect_xp_balances BEFORE INSERT OR UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION protect_xp_balances();

CREATE TRIGGER credit_mission_xp AFTER INSERT OR UPDATE ON missions FOR EACH ROW EXECUTE FUNCTION credit_mission_xp();

CREATE TRIGGER credit_achievement_xp AFTER INSERT OR UPDATE ON user_achievements FOR EACH ROW EXECUTE FUNCTION credit_achievement_xp();

CREATE TRIGGER credit_workout_xp AFTER INSERT OR UPDATE ON workout_logs FOR EACH ROW EXECUTE FUNCTION credit_workout_xp();

CREATE TRIGGER settle_boss_xp AFTER INSERT OR UPDATE ON boss_battles FOR EACH ROW EXECUTE FUNCTION settle_boss_xp();

CREATE TRIGGER protect_completed_workout BEFORE UPDATE ON workout_logs FOR EACH ROW EXECUTE FUNCTION protect_completed_workout();

CREATE POLICY "Usuários podem atualizar seu próprio perfil" ON "public"."profiles" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = id));

CREATE POLICY "Usuários podem inserir seu próprio perfil" ON "public"."profiles" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = id));

CREATE POLICY "Users can view their own missions" ON "public"."missions" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own missions" ON "public"."missions" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own missions" ON "public"."missions" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own missions" ON "public"."missions" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can update their own economy" ON "public"."user_economy" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own boss battles" ON "public"."boss_battles" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own boss battles" ON "public"."boss_battles" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own boss battles" ON "public"."boss_battles" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own boss battles" ON "public"."boss_battles" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own journal entries" ON "public"."journal_entries" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own journal entries" ON "public"."journal_entries" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own journal entries" ON "public"."journal_entries" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own journal entries" ON "public"."journal_entries" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own transactions" ON "public"."transactions" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own transactions" ON "public"."transactions" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own transactions" ON "public"."transactions" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own transactions" ON "public"."transactions" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own diet plans" ON "public"."diet_plans" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own diet plans" ON "public"."diet_plans" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own diet plans" ON "public"."diet_plans" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own diet plans" ON "public"."diet_plans" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own meals" ON "public"."meals" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own meals" ON "public"."meals" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own meals" ON "public"."meals" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own meals" ON "public"."meals" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own foods" ON "public"."foods" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own foods" ON "public"."foods" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own foods" ON "public"."foods" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own foods" ON "public"."foods" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own subscription" ON "public"."subscriptions" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own training plans" ON "public"."training_plans" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own training plans" ON "public"."training_plans" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own training plans" ON "public"."training_plans" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own training plans" ON "public"."training_plans" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own exercises" ON "public"."exercises" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own exercises" ON "public"."exercises" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own exercises" ON "public"."exercises" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own exercises" ON "public"."exercises" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own workout logs" ON "public"."workout_logs" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own workout logs" ON "public"."workout_logs" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own workout logs" ON "public"."workout_logs" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own workout logs" ON "public"."workout_logs" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own agenda events" ON "public"."agenda_events" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own agenda events" ON "public"."agenda_events" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own agenda events" ON "public"."agenda_events" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own agenda events" ON "public"."agenda_events" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own stats" ON "public"."user_stats" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own stats" ON "public"."user_stats" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own stats" ON "public"."user_stats" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can view their own achievements" ON "public"."user_achievements" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own achievements" ON "public"."user_achievements" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Usuários autenticados podem ver perfis públicos" ON "public"."profiles" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.role() = 'authenticated'::text));

CREATE POLICY "Usuários autenticados podem ver economia pública" ON "public"."user_economy" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.role() = 'authenticated'::text));

CREATE POLICY "Users can view their own attributes" ON "public"."user_attributes" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own attributes" ON "public"."user_attributes" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own attributes" ON "public"."user_attributes" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Avatar images are publicly accessible." ON "storage"."objects" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((bucket_id = 'avatars'::text));

CREATE POLICY "Users can upload their own avatars." ON "storage"."objects" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (((bucket_id = 'avatars'::text) AND (auth.role() = 'authenticated'::text)));

CREATE POLICY "Users can update their own avatars." ON "storage"."objects" AS PERMISSIVE FOR UPDATE TO PUBLIC USING (((bucket_id = 'avatars'::text) AND (auth.role() = 'authenticated'::text)));

CREATE POLICY "Users can delete their own avatars." ON "storage"."objects" AS PERMISSIVE FOR DELETE TO PUBLIC USING (((bucket_id = 'avatars'::text) AND (auth.role() = 'authenticated'::text)));

CREATE POLICY "Users can view their own custom bosses" ON "public"."custom_bosses" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own custom bosses" ON "public"."custom_bosses" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can update their own custom bosses" ON "public"."custom_bosses" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can delete their own custom bosses" ON "public"."custom_bosses" AS PERMISSIVE FOR DELETE TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert own profile" ON "public"."profiles" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((auth.uid() = id));

CREATE POLICY "Users can update own profile" ON "public"."profiles" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = id)) WITH CHECK ((auth.uid() = id));

CREATE POLICY "Users can update own achievements" ON "public"."user_achievements" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can view default and own skills" ON "public"."skills" AS PERMISSIVE FOR SELECT TO PUBLIC USING (((is_default = true) OR (auth.uid() = user_id)));

CREATE POLICY "Users can insert own custom skills" ON "public"."skills" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (((auth.uid() = user_id) AND (is_default = false)));

CREATE POLICY "Users can delete own custom skills" ON "public"."skills" AS PERMISSIVE FOR DELETE TO PUBLIC USING (((auth.uid() = user_id) AND (is_default = false)));

CREATE POLICY "Authenticated users can view agenda categories" ON "public"."agenda_categories" AS PERMISSIVE FOR SELECT TO "authenticated" USING (true);

CREATE POLICY "Users can manage own day muscles" ON "public"."user_day_muscles" AS PERMISSIVE FOR ALL TO PUBLIC USING ((auth.uid() = user_id)) WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Authenticated users can view shop items" ON "public"."shop_items" AS PERMISSIVE FOR SELECT TO "authenticated" USING (true);

CREATE POLICY "Users can view their own redemptions" ON "public"."user_redemptions" AS PERMISSIVE FOR SELECT TO "authenticated" USING ((auth.uid() = user_id));

CREATE POLICY "Users can insert their own redemptions" ON "public"."user_redemptions" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK ((auth.uid() = user_id));

CREATE POLICY "Users can view system or own custom bosses" ON "public"."custom_bosses" AS PERMISSIVE FOR SELECT TO "authenticated" USING (((is_system = true) OR (user_id = auth.uid())));

CREATE POLICY "Users can insert own custom bosses" ON "public"."custom_bosses" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK (((auth.uid() = user_id) AND ((is_system = false) OR (is_system IS NULL))));

CREATE POLICY "Users can update own custom bosses" ON "public"."custom_bosses" AS PERMISSIVE FOR UPDATE TO "authenticated" USING (((auth.uid() = user_id) AND ((is_system = false) OR (is_system IS NULL)))) WITH CHECK (((auth.uid() = user_id) AND ((is_system = false) OR (is_system IS NULL))));

CREATE POLICY "Users can delete own custom bosses" ON "public"."custom_bosses" AS PERMISSIVE FOR DELETE TO "authenticated" USING (((auth.uid() = user_id) AND ((is_system = false) OR (is_system IS NULL))));

CREATE POLICY "Public Access Boss Portraits" ON "storage"."objects" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((bucket_id = 'boss-portraits'::text));

CREATE POLICY "Authenticated Upload Boss Portraits" ON "storage"."objects" AS PERMISSIVE FOR INSERT TO "authenticated" WITH CHECK ((bucket_id = 'boss-portraits'::text));

CREATE POLICY "usuário vê a própria assinatura" ON "public"."cakto_subscriptions" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((auth.uid() = user_id));

CREATE POLICY "Users can read own XP ledger" ON "public"."xp_events" AS PERMISSIVE FOR SELECT TO "authenticated" USING ((auth.uid() = user_id));
REVOKE ALL ON TABLE public."achievement_xp_rules" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."agenda_categories" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."agenda_events" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."boss_battles" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."cakto_products" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."cakto_subscriptions" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."cakto_webhook_events" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."custom_bosses" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."diet_plans" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."exercises" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."foods" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."google_calendar_connections" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."google_calendar_oauth_states" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."journal_entries" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."meals" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."missions" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."profiles" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."shop_items" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."skills" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."subscriptions" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."training_plans" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."transactions" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."user_achievements" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."user_attributes" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."user_day_muscles" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."user_economy" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."user_redemptions" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."user_stats" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."workout_logs" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."xp_events" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON TABLE public."global_ranking" FROM PUBLIC, anon, authenticated, service_role;
GRANT INSERT ON TABLE public."missions" TO "postgres";
GRANT SELECT ON TABLE public."missions" TO "postgres";
GRANT UPDATE ON TABLE public."missions" TO "postgres";
GRANT DELETE ON TABLE public."missions" TO "postgres";
GRANT TRUNCATE ON TABLE public."missions" TO "postgres";
GRANT REFERENCES ON TABLE public."missions" TO "postgres";
GRANT TRIGGER ON TABLE public."missions" TO "postgres";
GRANT MAINTAIN ON TABLE public."missions" TO "postgres";
GRANT INSERT ON TABLE public."missions" TO "anon";
GRANT SELECT ON TABLE public."missions" TO "anon";
GRANT UPDATE ON TABLE public."missions" TO "anon";
GRANT DELETE ON TABLE public."missions" TO "anon";
GRANT TRUNCATE ON TABLE public."missions" TO "anon";
GRANT REFERENCES ON TABLE public."missions" TO "anon";
GRANT TRIGGER ON TABLE public."missions" TO "anon";
GRANT MAINTAIN ON TABLE public."missions" TO "anon";
GRANT INSERT ON TABLE public."missions" TO "authenticated";
GRANT SELECT ON TABLE public."missions" TO "authenticated";
GRANT UPDATE ON TABLE public."missions" TO "authenticated";
GRANT DELETE ON TABLE public."missions" TO "authenticated";
GRANT TRUNCATE ON TABLE public."missions" TO "authenticated";
GRANT REFERENCES ON TABLE public."missions" TO "authenticated";
GRANT TRIGGER ON TABLE public."missions" TO "authenticated";
GRANT MAINTAIN ON TABLE public."missions" TO "authenticated";
GRANT INSERT ON TABLE public."missions" TO "service_role";
GRANT SELECT ON TABLE public."missions" TO "service_role";
GRANT UPDATE ON TABLE public."missions" TO "service_role";
GRANT DELETE ON TABLE public."missions" TO "service_role";
GRANT TRUNCATE ON TABLE public."missions" TO "service_role";
GRANT REFERENCES ON TABLE public."missions" TO "service_role";
GRANT TRIGGER ON TABLE public."missions" TO "service_role";
GRANT MAINTAIN ON TABLE public."missions" TO "service_role";
GRANT INSERT ON TABLE public."user_economy" TO "postgres";
GRANT SELECT ON TABLE public."user_economy" TO "postgres";
GRANT UPDATE ON TABLE public."user_economy" TO "postgres";
GRANT DELETE ON TABLE public."user_economy" TO "postgres";
GRANT TRUNCATE ON TABLE public."user_economy" TO "postgres";
GRANT REFERENCES ON TABLE public."user_economy" TO "postgres";
GRANT TRIGGER ON TABLE public."user_economy" TO "postgres";
GRANT MAINTAIN ON TABLE public."user_economy" TO "postgres";
GRANT INSERT ON TABLE public."user_economy" TO "anon";
GRANT SELECT ON TABLE public."user_economy" TO "anon";
GRANT UPDATE ON TABLE public."user_economy" TO "anon";
GRANT DELETE ON TABLE public."user_economy" TO "anon";
GRANT TRUNCATE ON TABLE public."user_economy" TO "anon";
GRANT REFERENCES ON TABLE public."user_economy" TO "anon";
GRANT TRIGGER ON TABLE public."user_economy" TO "anon";
GRANT MAINTAIN ON TABLE public."user_economy" TO "anon";
GRANT INSERT ON TABLE public."user_economy" TO "authenticated";
GRANT SELECT ON TABLE public."user_economy" TO "authenticated";
GRANT UPDATE ON TABLE public."user_economy" TO "authenticated";
GRANT DELETE ON TABLE public."user_economy" TO "authenticated";
GRANT TRUNCATE ON TABLE public."user_economy" TO "authenticated";
GRANT REFERENCES ON TABLE public."user_economy" TO "authenticated";
GRANT TRIGGER ON TABLE public."user_economy" TO "authenticated";
GRANT MAINTAIN ON TABLE public."user_economy" TO "authenticated";
GRANT INSERT ON TABLE public."user_economy" TO "service_role";
GRANT SELECT ON TABLE public."user_economy" TO "service_role";
GRANT UPDATE ON TABLE public."user_economy" TO "service_role";
GRANT DELETE ON TABLE public."user_economy" TO "service_role";
GRANT TRUNCATE ON TABLE public."user_economy" TO "service_role";
GRANT REFERENCES ON TABLE public."user_economy" TO "service_role";
GRANT TRIGGER ON TABLE public."user_economy" TO "service_role";
GRANT MAINTAIN ON TABLE public."user_economy" TO "service_role";
GRANT INSERT ON TABLE public."profiles" TO "postgres";
GRANT SELECT ON TABLE public."profiles" TO "postgres";
GRANT UPDATE ON TABLE public."profiles" TO "postgres";
GRANT DELETE ON TABLE public."profiles" TO "postgres";
GRANT TRUNCATE ON TABLE public."profiles" TO "postgres";
GRANT REFERENCES ON TABLE public."profiles" TO "postgres";
GRANT TRIGGER ON TABLE public."profiles" TO "postgres";
GRANT MAINTAIN ON TABLE public."profiles" TO "postgres";
GRANT INSERT ON TABLE public."profiles" TO "anon";
GRANT SELECT ON TABLE public."profiles" TO "anon";
GRANT UPDATE ON TABLE public."profiles" TO "anon";
GRANT DELETE ON TABLE public."profiles" TO "anon";
GRANT TRUNCATE ON TABLE public."profiles" TO "anon";
GRANT REFERENCES ON TABLE public."profiles" TO "anon";
GRANT TRIGGER ON TABLE public."profiles" TO "anon";
GRANT MAINTAIN ON TABLE public."profiles" TO "anon";
GRANT INSERT ON TABLE public."profiles" TO "authenticated";
GRANT SELECT ON TABLE public."profiles" TO "authenticated";
GRANT UPDATE ON TABLE public."profiles" TO "authenticated";
GRANT DELETE ON TABLE public."profiles" TO "authenticated";
GRANT TRUNCATE ON TABLE public."profiles" TO "authenticated";
GRANT REFERENCES ON TABLE public."profiles" TO "authenticated";
GRANT TRIGGER ON TABLE public."profiles" TO "authenticated";
GRANT MAINTAIN ON TABLE public."profiles" TO "authenticated";
GRANT INSERT ON TABLE public."profiles" TO "service_role";
GRANT SELECT ON TABLE public."profiles" TO "service_role";
GRANT UPDATE ON TABLE public."profiles" TO "service_role";
GRANT DELETE ON TABLE public."profiles" TO "service_role";
GRANT TRUNCATE ON TABLE public."profiles" TO "service_role";
GRANT REFERENCES ON TABLE public."profiles" TO "service_role";
GRANT TRIGGER ON TABLE public."profiles" TO "service_role";
GRANT MAINTAIN ON TABLE public."profiles" TO "service_role";
GRANT INSERT ON TABLE public."boss_battles" TO "postgres";
GRANT SELECT ON TABLE public."boss_battles" TO "postgres";
GRANT UPDATE ON TABLE public."boss_battles" TO "postgres";
GRANT DELETE ON TABLE public."boss_battles" TO "postgres";
GRANT TRUNCATE ON TABLE public."boss_battles" TO "postgres";
GRANT REFERENCES ON TABLE public."boss_battles" TO "postgres";
GRANT TRIGGER ON TABLE public."boss_battles" TO "postgres";
GRANT MAINTAIN ON TABLE public."boss_battles" TO "postgres";
GRANT INSERT ON TABLE public."boss_battles" TO "anon";
GRANT SELECT ON TABLE public."boss_battles" TO "anon";
GRANT UPDATE ON TABLE public."boss_battles" TO "anon";
GRANT DELETE ON TABLE public."boss_battles" TO "anon";
GRANT TRUNCATE ON TABLE public."boss_battles" TO "anon";
GRANT REFERENCES ON TABLE public."boss_battles" TO "anon";
GRANT TRIGGER ON TABLE public."boss_battles" TO "anon";
GRANT MAINTAIN ON TABLE public."boss_battles" TO "anon";
GRANT INSERT ON TABLE public."boss_battles" TO "authenticated";
GRANT SELECT ON TABLE public."boss_battles" TO "authenticated";
GRANT UPDATE ON TABLE public."boss_battles" TO "authenticated";
GRANT DELETE ON TABLE public."boss_battles" TO "authenticated";
GRANT TRUNCATE ON TABLE public."boss_battles" TO "authenticated";
GRANT REFERENCES ON TABLE public."boss_battles" TO "authenticated";
GRANT TRIGGER ON TABLE public."boss_battles" TO "authenticated";
GRANT MAINTAIN ON TABLE public."boss_battles" TO "authenticated";
GRANT INSERT ON TABLE public."boss_battles" TO "service_role";
GRANT SELECT ON TABLE public."boss_battles" TO "service_role";
GRANT UPDATE ON TABLE public."boss_battles" TO "service_role";
GRANT DELETE ON TABLE public."boss_battles" TO "service_role";
GRANT TRUNCATE ON TABLE public."boss_battles" TO "service_role";
GRANT REFERENCES ON TABLE public."boss_battles" TO "service_role";
GRANT TRIGGER ON TABLE public."boss_battles" TO "service_role";
GRANT MAINTAIN ON TABLE public."boss_battles" TO "service_role";
GRANT INSERT ON TABLE public."journal_entries" TO "postgres";
GRANT SELECT ON TABLE public."journal_entries" TO "postgres";
GRANT UPDATE ON TABLE public."journal_entries" TO "postgres";
GRANT DELETE ON TABLE public."journal_entries" TO "postgres";
GRANT TRUNCATE ON TABLE public."journal_entries" TO "postgres";
GRANT REFERENCES ON TABLE public."journal_entries" TO "postgres";
GRANT TRIGGER ON TABLE public."journal_entries" TO "postgres";
GRANT MAINTAIN ON TABLE public."journal_entries" TO "postgres";
GRANT INSERT ON TABLE public."journal_entries" TO "anon";
GRANT SELECT ON TABLE public."journal_entries" TO "anon";
GRANT UPDATE ON TABLE public."journal_entries" TO "anon";
GRANT DELETE ON TABLE public."journal_entries" TO "anon";
GRANT TRUNCATE ON TABLE public."journal_entries" TO "anon";
GRANT REFERENCES ON TABLE public."journal_entries" TO "anon";
GRANT TRIGGER ON TABLE public."journal_entries" TO "anon";
GRANT MAINTAIN ON TABLE public."journal_entries" TO "anon";
GRANT INSERT ON TABLE public."journal_entries" TO "authenticated";
GRANT SELECT ON TABLE public."journal_entries" TO "authenticated";
GRANT UPDATE ON TABLE public."journal_entries" TO "authenticated";
GRANT DELETE ON TABLE public."journal_entries" TO "authenticated";
GRANT TRUNCATE ON TABLE public."journal_entries" TO "authenticated";
GRANT REFERENCES ON TABLE public."journal_entries" TO "authenticated";
GRANT TRIGGER ON TABLE public."journal_entries" TO "authenticated";
GRANT MAINTAIN ON TABLE public."journal_entries" TO "authenticated";
GRANT INSERT ON TABLE public."journal_entries" TO "service_role";
GRANT SELECT ON TABLE public."journal_entries" TO "service_role";
GRANT UPDATE ON TABLE public."journal_entries" TO "service_role";
GRANT DELETE ON TABLE public."journal_entries" TO "service_role";
GRANT TRUNCATE ON TABLE public."journal_entries" TO "service_role";
GRANT REFERENCES ON TABLE public."journal_entries" TO "service_role";
GRANT TRIGGER ON TABLE public."journal_entries" TO "service_role";
GRANT MAINTAIN ON TABLE public."journal_entries" TO "service_role";
GRANT INSERT ON TABLE public."diet_plans" TO "postgres";
GRANT SELECT ON TABLE public."diet_plans" TO "postgres";
GRANT UPDATE ON TABLE public."diet_plans" TO "postgres";
GRANT DELETE ON TABLE public."diet_plans" TO "postgres";
GRANT TRUNCATE ON TABLE public."diet_plans" TO "postgres";
GRANT REFERENCES ON TABLE public."diet_plans" TO "postgres";
GRANT TRIGGER ON TABLE public."diet_plans" TO "postgres";
GRANT MAINTAIN ON TABLE public."diet_plans" TO "postgres";
GRANT INSERT ON TABLE public."diet_plans" TO "anon";
GRANT SELECT ON TABLE public."diet_plans" TO "anon";
GRANT UPDATE ON TABLE public."diet_plans" TO "anon";
GRANT DELETE ON TABLE public."diet_plans" TO "anon";
GRANT TRUNCATE ON TABLE public."diet_plans" TO "anon";
GRANT REFERENCES ON TABLE public."diet_plans" TO "anon";
GRANT TRIGGER ON TABLE public."diet_plans" TO "anon";
GRANT MAINTAIN ON TABLE public."diet_plans" TO "anon";
GRANT INSERT ON TABLE public."diet_plans" TO "authenticated";
GRANT SELECT ON TABLE public."diet_plans" TO "authenticated";
GRANT UPDATE ON TABLE public."diet_plans" TO "authenticated";
GRANT DELETE ON TABLE public."diet_plans" TO "authenticated";
GRANT TRUNCATE ON TABLE public."diet_plans" TO "authenticated";
GRANT REFERENCES ON TABLE public."diet_plans" TO "authenticated";
GRANT TRIGGER ON TABLE public."diet_plans" TO "authenticated";
GRANT MAINTAIN ON TABLE public."diet_plans" TO "authenticated";
GRANT INSERT ON TABLE public."diet_plans" TO "service_role";
GRANT SELECT ON TABLE public."diet_plans" TO "service_role";
GRANT UPDATE ON TABLE public."diet_plans" TO "service_role";
GRANT DELETE ON TABLE public."diet_plans" TO "service_role";
GRANT TRUNCATE ON TABLE public."diet_plans" TO "service_role";
GRANT REFERENCES ON TABLE public."diet_plans" TO "service_role";
GRANT TRIGGER ON TABLE public."diet_plans" TO "service_role";
GRANT MAINTAIN ON TABLE public."diet_plans" TO "service_role";
GRANT INSERT ON TABLE public."transactions" TO "postgres";
GRANT SELECT ON TABLE public."transactions" TO "postgres";
GRANT UPDATE ON TABLE public."transactions" TO "postgres";
GRANT DELETE ON TABLE public."transactions" TO "postgres";
GRANT TRUNCATE ON TABLE public."transactions" TO "postgres";
GRANT REFERENCES ON TABLE public."transactions" TO "postgres";
GRANT TRIGGER ON TABLE public."transactions" TO "postgres";
GRANT MAINTAIN ON TABLE public."transactions" TO "postgres";
GRANT INSERT ON TABLE public."transactions" TO "anon";
GRANT SELECT ON TABLE public."transactions" TO "anon";
GRANT UPDATE ON TABLE public."transactions" TO "anon";
GRANT DELETE ON TABLE public."transactions" TO "anon";
GRANT TRUNCATE ON TABLE public."transactions" TO "anon";
GRANT REFERENCES ON TABLE public."transactions" TO "anon";
GRANT TRIGGER ON TABLE public."transactions" TO "anon";
GRANT MAINTAIN ON TABLE public."transactions" TO "anon";
GRANT INSERT ON TABLE public."transactions" TO "authenticated";
GRANT SELECT ON TABLE public."transactions" TO "authenticated";
GRANT UPDATE ON TABLE public."transactions" TO "authenticated";
GRANT DELETE ON TABLE public."transactions" TO "authenticated";
GRANT TRUNCATE ON TABLE public."transactions" TO "authenticated";
GRANT REFERENCES ON TABLE public."transactions" TO "authenticated";
GRANT TRIGGER ON TABLE public."transactions" TO "authenticated";
GRANT MAINTAIN ON TABLE public."transactions" TO "authenticated";
GRANT INSERT ON TABLE public."transactions" TO "service_role";
GRANT SELECT ON TABLE public."transactions" TO "service_role";
GRANT UPDATE ON TABLE public."transactions" TO "service_role";
GRANT DELETE ON TABLE public."transactions" TO "service_role";
GRANT TRUNCATE ON TABLE public."transactions" TO "service_role";
GRANT REFERENCES ON TABLE public."transactions" TO "service_role";
GRANT TRIGGER ON TABLE public."transactions" TO "service_role";
GRANT MAINTAIN ON TABLE public."transactions" TO "service_role";
GRANT INSERT ON TABLE public."meals" TO "postgres";
GRANT SELECT ON TABLE public."meals" TO "postgres";
GRANT UPDATE ON TABLE public."meals" TO "postgres";
GRANT DELETE ON TABLE public."meals" TO "postgres";
GRANT TRUNCATE ON TABLE public."meals" TO "postgres";
GRANT REFERENCES ON TABLE public."meals" TO "postgres";
GRANT TRIGGER ON TABLE public."meals" TO "postgres";
GRANT MAINTAIN ON TABLE public."meals" TO "postgres";
GRANT INSERT ON TABLE public."meals" TO "anon";
GRANT SELECT ON TABLE public."meals" TO "anon";
GRANT UPDATE ON TABLE public."meals" TO "anon";
GRANT DELETE ON TABLE public."meals" TO "anon";
GRANT TRUNCATE ON TABLE public."meals" TO "anon";
GRANT REFERENCES ON TABLE public."meals" TO "anon";
GRANT TRIGGER ON TABLE public."meals" TO "anon";
GRANT MAINTAIN ON TABLE public."meals" TO "anon";
GRANT INSERT ON TABLE public."meals" TO "authenticated";
GRANT SELECT ON TABLE public."meals" TO "authenticated";
GRANT UPDATE ON TABLE public."meals" TO "authenticated";
GRANT DELETE ON TABLE public."meals" TO "authenticated";
GRANT TRUNCATE ON TABLE public."meals" TO "authenticated";
GRANT REFERENCES ON TABLE public."meals" TO "authenticated";
GRANT TRIGGER ON TABLE public."meals" TO "authenticated";
GRANT MAINTAIN ON TABLE public."meals" TO "authenticated";
GRANT INSERT ON TABLE public."meals" TO "service_role";
GRANT SELECT ON TABLE public."meals" TO "service_role";
GRANT UPDATE ON TABLE public."meals" TO "service_role";
GRANT DELETE ON TABLE public."meals" TO "service_role";
GRANT TRUNCATE ON TABLE public."meals" TO "service_role";
GRANT REFERENCES ON TABLE public."meals" TO "service_role";
GRANT TRIGGER ON TABLE public."meals" TO "service_role";
GRANT MAINTAIN ON TABLE public."meals" TO "service_role";
GRANT INSERT ON TABLE public."subscriptions" TO "postgres";
GRANT SELECT ON TABLE public."subscriptions" TO "postgres";
GRANT UPDATE ON TABLE public."subscriptions" TO "postgres";
GRANT DELETE ON TABLE public."subscriptions" TO "postgres";
GRANT TRUNCATE ON TABLE public."subscriptions" TO "postgres";
GRANT REFERENCES ON TABLE public."subscriptions" TO "postgres";
GRANT TRIGGER ON TABLE public."subscriptions" TO "postgres";
GRANT MAINTAIN ON TABLE public."subscriptions" TO "postgres";
GRANT INSERT ON TABLE public."subscriptions" TO "anon";
GRANT SELECT ON TABLE public."subscriptions" TO "anon";
GRANT UPDATE ON TABLE public."subscriptions" TO "anon";
GRANT DELETE ON TABLE public."subscriptions" TO "anon";
GRANT TRUNCATE ON TABLE public."subscriptions" TO "anon";
GRANT REFERENCES ON TABLE public."subscriptions" TO "anon";
GRANT TRIGGER ON TABLE public."subscriptions" TO "anon";
GRANT MAINTAIN ON TABLE public."subscriptions" TO "anon";
GRANT INSERT ON TABLE public."subscriptions" TO "authenticated";
GRANT SELECT ON TABLE public."subscriptions" TO "authenticated";
GRANT UPDATE ON TABLE public."subscriptions" TO "authenticated";
GRANT DELETE ON TABLE public."subscriptions" TO "authenticated";
GRANT TRUNCATE ON TABLE public."subscriptions" TO "authenticated";
GRANT REFERENCES ON TABLE public."subscriptions" TO "authenticated";
GRANT TRIGGER ON TABLE public."subscriptions" TO "authenticated";
GRANT MAINTAIN ON TABLE public."subscriptions" TO "authenticated";
GRANT INSERT ON TABLE public."subscriptions" TO "service_role";
GRANT SELECT ON TABLE public."subscriptions" TO "service_role";
GRANT UPDATE ON TABLE public."subscriptions" TO "service_role";
GRANT DELETE ON TABLE public."subscriptions" TO "service_role";
GRANT TRUNCATE ON TABLE public."subscriptions" TO "service_role";
GRANT REFERENCES ON TABLE public."subscriptions" TO "service_role";
GRANT TRIGGER ON TABLE public."subscriptions" TO "service_role";
GRANT MAINTAIN ON TABLE public."subscriptions" TO "service_role";
GRANT INSERT ON TABLE public."foods" TO "postgres";
GRANT SELECT ON TABLE public."foods" TO "postgres";
GRANT UPDATE ON TABLE public."foods" TO "postgres";
GRANT DELETE ON TABLE public."foods" TO "postgres";
GRANT TRUNCATE ON TABLE public."foods" TO "postgres";
GRANT REFERENCES ON TABLE public."foods" TO "postgres";
GRANT TRIGGER ON TABLE public."foods" TO "postgres";
GRANT MAINTAIN ON TABLE public."foods" TO "postgres";
GRANT INSERT ON TABLE public."foods" TO "anon";
GRANT SELECT ON TABLE public."foods" TO "anon";
GRANT UPDATE ON TABLE public."foods" TO "anon";
GRANT DELETE ON TABLE public."foods" TO "anon";
GRANT TRUNCATE ON TABLE public."foods" TO "anon";
GRANT REFERENCES ON TABLE public."foods" TO "anon";
GRANT TRIGGER ON TABLE public."foods" TO "anon";
GRANT MAINTAIN ON TABLE public."foods" TO "anon";
GRANT INSERT ON TABLE public."foods" TO "authenticated";
GRANT SELECT ON TABLE public."foods" TO "authenticated";
GRANT UPDATE ON TABLE public."foods" TO "authenticated";
GRANT DELETE ON TABLE public."foods" TO "authenticated";
GRANT TRUNCATE ON TABLE public."foods" TO "authenticated";
GRANT REFERENCES ON TABLE public."foods" TO "authenticated";
GRANT TRIGGER ON TABLE public."foods" TO "authenticated";
GRANT MAINTAIN ON TABLE public."foods" TO "authenticated";
GRANT INSERT ON TABLE public."foods" TO "service_role";
GRANT SELECT ON TABLE public."foods" TO "service_role";
GRANT UPDATE ON TABLE public."foods" TO "service_role";
GRANT DELETE ON TABLE public."foods" TO "service_role";
GRANT TRUNCATE ON TABLE public."foods" TO "service_role";
GRANT REFERENCES ON TABLE public."foods" TO "service_role";
GRANT TRIGGER ON TABLE public."foods" TO "service_role";
GRANT MAINTAIN ON TABLE public."foods" TO "service_role";
GRANT INSERT ON TABLE public."user_stats" TO "postgres";
GRANT SELECT ON TABLE public."user_stats" TO "postgres";
GRANT UPDATE ON TABLE public."user_stats" TO "postgres";
GRANT DELETE ON TABLE public."user_stats" TO "postgres";
GRANT TRUNCATE ON TABLE public."user_stats" TO "postgres";
GRANT REFERENCES ON TABLE public."user_stats" TO "postgres";
GRANT TRIGGER ON TABLE public."user_stats" TO "postgres";
GRANT MAINTAIN ON TABLE public."user_stats" TO "postgres";
GRANT INSERT ON TABLE public."user_stats" TO "anon";
GRANT SELECT ON TABLE public."user_stats" TO "anon";
GRANT UPDATE ON TABLE public."user_stats" TO "anon";
GRANT DELETE ON TABLE public."user_stats" TO "anon";
GRANT TRUNCATE ON TABLE public."user_stats" TO "anon";
GRANT REFERENCES ON TABLE public."user_stats" TO "anon";
GRANT TRIGGER ON TABLE public."user_stats" TO "anon";
GRANT MAINTAIN ON TABLE public."user_stats" TO "anon";
GRANT INSERT ON TABLE public."user_stats" TO "authenticated";
GRANT SELECT ON TABLE public."user_stats" TO "authenticated";
GRANT UPDATE ON TABLE public."user_stats" TO "authenticated";
GRANT DELETE ON TABLE public."user_stats" TO "authenticated";
GRANT TRUNCATE ON TABLE public."user_stats" TO "authenticated";
GRANT REFERENCES ON TABLE public."user_stats" TO "authenticated";
GRANT TRIGGER ON TABLE public."user_stats" TO "authenticated";
GRANT MAINTAIN ON TABLE public."user_stats" TO "authenticated";
GRANT INSERT ON TABLE public."user_stats" TO "service_role";
GRANT SELECT ON TABLE public."user_stats" TO "service_role";
GRANT UPDATE ON TABLE public."user_stats" TO "service_role";
GRANT DELETE ON TABLE public."user_stats" TO "service_role";
GRANT TRUNCATE ON TABLE public."user_stats" TO "service_role";
GRANT REFERENCES ON TABLE public."user_stats" TO "service_role";
GRANT TRIGGER ON TABLE public."user_stats" TO "service_role";
GRANT MAINTAIN ON TABLE public."user_stats" TO "service_role";
GRANT INSERT ON TABLE public."training_plans" TO "postgres";
GRANT SELECT ON TABLE public."training_plans" TO "postgres";
GRANT UPDATE ON TABLE public."training_plans" TO "postgres";
GRANT DELETE ON TABLE public."training_plans" TO "postgres";
GRANT TRUNCATE ON TABLE public."training_plans" TO "postgres";
GRANT REFERENCES ON TABLE public."training_plans" TO "postgres";
GRANT TRIGGER ON TABLE public."training_plans" TO "postgres";
GRANT MAINTAIN ON TABLE public."training_plans" TO "postgres";
GRANT INSERT ON TABLE public."training_plans" TO "anon";
GRANT SELECT ON TABLE public."training_plans" TO "anon";
GRANT UPDATE ON TABLE public."training_plans" TO "anon";
GRANT DELETE ON TABLE public."training_plans" TO "anon";
GRANT TRUNCATE ON TABLE public."training_plans" TO "anon";
GRANT REFERENCES ON TABLE public."training_plans" TO "anon";
GRANT TRIGGER ON TABLE public."training_plans" TO "anon";
GRANT MAINTAIN ON TABLE public."training_plans" TO "anon";
GRANT INSERT ON TABLE public."training_plans" TO "authenticated";
GRANT SELECT ON TABLE public."training_plans" TO "authenticated";
GRANT UPDATE ON TABLE public."training_plans" TO "authenticated";
GRANT DELETE ON TABLE public."training_plans" TO "authenticated";
GRANT TRUNCATE ON TABLE public."training_plans" TO "authenticated";
GRANT REFERENCES ON TABLE public."training_plans" TO "authenticated";
GRANT TRIGGER ON TABLE public."training_plans" TO "authenticated";
GRANT MAINTAIN ON TABLE public."training_plans" TO "authenticated";
GRANT INSERT ON TABLE public."training_plans" TO "service_role";
GRANT SELECT ON TABLE public."training_plans" TO "service_role";
GRANT UPDATE ON TABLE public."training_plans" TO "service_role";
GRANT DELETE ON TABLE public."training_plans" TO "service_role";
GRANT TRUNCATE ON TABLE public."training_plans" TO "service_role";
GRANT REFERENCES ON TABLE public."training_plans" TO "service_role";
GRANT TRIGGER ON TABLE public."training_plans" TO "service_role";
GRANT MAINTAIN ON TABLE public."training_plans" TO "service_role";
GRANT INSERT ON TABLE public."global_ranking" TO "postgres";
GRANT SELECT ON TABLE public."global_ranking" TO "postgres";
GRANT UPDATE ON TABLE public."global_ranking" TO "postgres";
GRANT DELETE ON TABLE public."global_ranking" TO "postgres";
GRANT TRUNCATE ON TABLE public."global_ranking" TO "postgres";
GRANT REFERENCES ON TABLE public."global_ranking" TO "postgres";
GRANT TRIGGER ON TABLE public."global_ranking" TO "postgres";
GRANT MAINTAIN ON TABLE public."global_ranking" TO "postgres";
GRANT INSERT ON TABLE public."global_ranking" TO "anon";
GRANT SELECT ON TABLE public."global_ranking" TO "anon";
GRANT UPDATE ON TABLE public."global_ranking" TO "anon";
GRANT DELETE ON TABLE public."global_ranking" TO "anon";
GRANT TRUNCATE ON TABLE public."global_ranking" TO "anon";
GRANT REFERENCES ON TABLE public."global_ranking" TO "anon";
GRANT TRIGGER ON TABLE public."global_ranking" TO "anon";
GRANT MAINTAIN ON TABLE public."global_ranking" TO "anon";
GRANT INSERT ON TABLE public."global_ranking" TO "authenticated";
GRANT SELECT ON TABLE public."global_ranking" TO "authenticated";
GRANT UPDATE ON TABLE public."global_ranking" TO "authenticated";
GRANT DELETE ON TABLE public."global_ranking" TO "authenticated";
GRANT TRUNCATE ON TABLE public."global_ranking" TO "authenticated";
GRANT REFERENCES ON TABLE public."global_ranking" TO "authenticated";
GRANT TRIGGER ON TABLE public."global_ranking" TO "authenticated";
GRANT MAINTAIN ON TABLE public."global_ranking" TO "authenticated";
GRANT INSERT ON TABLE public."global_ranking" TO "service_role";
GRANT SELECT ON TABLE public."global_ranking" TO "service_role";
GRANT UPDATE ON TABLE public."global_ranking" TO "service_role";
GRANT DELETE ON TABLE public."global_ranking" TO "service_role";
GRANT TRUNCATE ON TABLE public."global_ranking" TO "service_role";
GRANT REFERENCES ON TABLE public."global_ranking" TO "service_role";
GRANT TRIGGER ON TABLE public."global_ranking" TO "service_role";
GRANT MAINTAIN ON TABLE public."global_ranking" TO "service_role";
GRANT INSERT ON TABLE public."exercises" TO "postgres";
GRANT SELECT ON TABLE public."exercises" TO "postgres";
GRANT UPDATE ON TABLE public."exercises" TO "postgres";
GRANT DELETE ON TABLE public."exercises" TO "postgres";
GRANT TRUNCATE ON TABLE public."exercises" TO "postgres";
GRANT REFERENCES ON TABLE public."exercises" TO "postgres";
GRANT TRIGGER ON TABLE public."exercises" TO "postgres";
GRANT MAINTAIN ON TABLE public."exercises" TO "postgres";
GRANT INSERT ON TABLE public."exercises" TO "anon";
GRANT SELECT ON TABLE public."exercises" TO "anon";
GRANT UPDATE ON TABLE public."exercises" TO "anon";
GRANT DELETE ON TABLE public."exercises" TO "anon";
GRANT TRUNCATE ON TABLE public."exercises" TO "anon";
GRANT REFERENCES ON TABLE public."exercises" TO "anon";
GRANT TRIGGER ON TABLE public."exercises" TO "anon";
GRANT MAINTAIN ON TABLE public."exercises" TO "anon";
GRANT INSERT ON TABLE public."exercises" TO "authenticated";
GRANT SELECT ON TABLE public."exercises" TO "authenticated";
GRANT UPDATE ON TABLE public."exercises" TO "authenticated";
GRANT DELETE ON TABLE public."exercises" TO "authenticated";
GRANT TRUNCATE ON TABLE public."exercises" TO "authenticated";
GRANT REFERENCES ON TABLE public."exercises" TO "authenticated";
GRANT TRIGGER ON TABLE public."exercises" TO "authenticated";
GRANT MAINTAIN ON TABLE public."exercises" TO "authenticated";
GRANT INSERT ON TABLE public."exercises" TO "service_role";
GRANT SELECT ON TABLE public."exercises" TO "service_role";
GRANT UPDATE ON TABLE public."exercises" TO "service_role";
GRANT DELETE ON TABLE public."exercises" TO "service_role";
GRANT TRUNCATE ON TABLE public."exercises" TO "service_role";
GRANT REFERENCES ON TABLE public."exercises" TO "service_role";
GRANT TRIGGER ON TABLE public."exercises" TO "service_role";
GRANT MAINTAIN ON TABLE public."exercises" TO "service_role";
GRANT INSERT ON TABLE public."skills" TO "postgres";
GRANT SELECT ON TABLE public."skills" TO "postgres";
GRANT UPDATE ON TABLE public."skills" TO "postgres";
GRANT DELETE ON TABLE public."skills" TO "postgres";
GRANT TRUNCATE ON TABLE public."skills" TO "postgres";
GRANT REFERENCES ON TABLE public."skills" TO "postgres";
GRANT TRIGGER ON TABLE public."skills" TO "postgres";
GRANT MAINTAIN ON TABLE public."skills" TO "postgres";
GRANT INSERT ON TABLE public."skills" TO "anon";
GRANT SELECT ON TABLE public."skills" TO "anon";
GRANT UPDATE ON TABLE public."skills" TO "anon";
GRANT DELETE ON TABLE public."skills" TO "anon";
GRANT TRUNCATE ON TABLE public."skills" TO "anon";
GRANT REFERENCES ON TABLE public."skills" TO "anon";
GRANT TRIGGER ON TABLE public."skills" TO "anon";
GRANT MAINTAIN ON TABLE public."skills" TO "anon";
GRANT INSERT ON TABLE public."skills" TO "authenticated";
GRANT SELECT ON TABLE public."skills" TO "authenticated";
GRANT UPDATE ON TABLE public."skills" TO "authenticated";
GRANT DELETE ON TABLE public."skills" TO "authenticated";
GRANT TRUNCATE ON TABLE public."skills" TO "authenticated";
GRANT REFERENCES ON TABLE public."skills" TO "authenticated";
GRANT TRIGGER ON TABLE public."skills" TO "authenticated";
GRANT MAINTAIN ON TABLE public."skills" TO "authenticated";
GRANT INSERT ON TABLE public."skills" TO "service_role";
GRANT SELECT ON TABLE public."skills" TO "service_role";
GRANT UPDATE ON TABLE public."skills" TO "service_role";
GRANT DELETE ON TABLE public."skills" TO "service_role";
GRANT TRUNCATE ON TABLE public."skills" TO "service_role";
GRANT REFERENCES ON TABLE public."skills" TO "service_role";
GRANT TRIGGER ON TABLE public."skills" TO "service_role";
GRANT MAINTAIN ON TABLE public."skills" TO "service_role";
GRANT INSERT ON TABLE public."user_achievements" TO "postgres";
GRANT SELECT ON TABLE public."user_achievements" TO "postgres";
GRANT UPDATE ON TABLE public."user_achievements" TO "postgres";
GRANT DELETE ON TABLE public."user_achievements" TO "postgres";
GRANT TRUNCATE ON TABLE public."user_achievements" TO "postgres";
GRANT REFERENCES ON TABLE public."user_achievements" TO "postgres";
GRANT TRIGGER ON TABLE public."user_achievements" TO "postgres";
GRANT MAINTAIN ON TABLE public."user_achievements" TO "postgres";
GRANT INSERT ON TABLE public."user_achievements" TO "anon";
GRANT SELECT ON TABLE public."user_achievements" TO "anon";
GRANT UPDATE ON TABLE public."user_achievements" TO "anon";
GRANT DELETE ON TABLE public."user_achievements" TO "anon";
GRANT TRUNCATE ON TABLE public."user_achievements" TO "anon";
GRANT REFERENCES ON TABLE public."user_achievements" TO "anon";
GRANT TRIGGER ON TABLE public."user_achievements" TO "anon";
GRANT MAINTAIN ON TABLE public."user_achievements" TO "anon";
GRANT INSERT ON TABLE public."user_achievements" TO "authenticated";
GRANT SELECT ON TABLE public."user_achievements" TO "authenticated";
GRANT UPDATE ON TABLE public."user_achievements" TO "authenticated";
GRANT DELETE ON TABLE public."user_achievements" TO "authenticated";
GRANT TRUNCATE ON TABLE public."user_achievements" TO "authenticated";
GRANT REFERENCES ON TABLE public."user_achievements" TO "authenticated";
GRANT TRIGGER ON TABLE public."user_achievements" TO "authenticated";
GRANT MAINTAIN ON TABLE public."user_achievements" TO "authenticated";
GRANT INSERT ON TABLE public."user_achievements" TO "service_role";
GRANT SELECT ON TABLE public."user_achievements" TO "service_role";
GRANT UPDATE ON TABLE public."user_achievements" TO "service_role";
GRANT DELETE ON TABLE public."user_achievements" TO "service_role";
GRANT TRUNCATE ON TABLE public."user_achievements" TO "service_role";
GRANT REFERENCES ON TABLE public."user_achievements" TO "service_role";
GRANT TRIGGER ON TABLE public."user_achievements" TO "service_role";
GRANT MAINTAIN ON TABLE public."user_achievements" TO "service_role";
GRANT INSERT ON TABLE public."user_attributes" TO "postgres";
GRANT SELECT ON TABLE public."user_attributes" TO "postgres";
GRANT UPDATE ON TABLE public."user_attributes" TO "postgres";
GRANT DELETE ON TABLE public."user_attributes" TO "postgres";
GRANT TRUNCATE ON TABLE public."user_attributes" TO "postgres";
GRANT REFERENCES ON TABLE public."user_attributes" TO "postgres";
GRANT TRIGGER ON TABLE public."user_attributes" TO "postgres";
GRANT MAINTAIN ON TABLE public."user_attributes" TO "postgres";
GRANT INSERT ON TABLE public."user_attributes" TO "anon";
GRANT SELECT ON TABLE public."user_attributes" TO "anon";
GRANT UPDATE ON TABLE public."user_attributes" TO "anon";
GRANT DELETE ON TABLE public."user_attributes" TO "anon";
GRANT TRUNCATE ON TABLE public."user_attributes" TO "anon";
GRANT REFERENCES ON TABLE public."user_attributes" TO "anon";
GRANT TRIGGER ON TABLE public."user_attributes" TO "anon";
GRANT MAINTAIN ON TABLE public."user_attributes" TO "anon";
GRANT INSERT ON TABLE public."user_attributes" TO "authenticated";
GRANT SELECT ON TABLE public."user_attributes" TO "authenticated";
GRANT UPDATE ON TABLE public."user_attributes" TO "authenticated";
GRANT DELETE ON TABLE public."user_attributes" TO "authenticated";
GRANT TRUNCATE ON TABLE public."user_attributes" TO "authenticated";
GRANT REFERENCES ON TABLE public."user_attributes" TO "authenticated";
GRANT TRIGGER ON TABLE public."user_attributes" TO "authenticated";
GRANT MAINTAIN ON TABLE public."user_attributes" TO "authenticated";
GRANT INSERT ON TABLE public."user_attributes" TO "service_role";
GRANT SELECT ON TABLE public."user_attributes" TO "service_role";
GRANT UPDATE ON TABLE public."user_attributes" TO "service_role";
GRANT DELETE ON TABLE public."user_attributes" TO "service_role";
GRANT TRUNCATE ON TABLE public."user_attributes" TO "service_role";
GRANT REFERENCES ON TABLE public."user_attributes" TO "service_role";
GRANT TRIGGER ON TABLE public."user_attributes" TO "service_role";
GRANT MAINTAIN ON TABLE public."user_attributes" TO "service_role";
GRANT INSERT ON TABLE public."workout_logs" TO "postgres";
GRANT SELECT ON TABLE public."workout_logs" TO "postgres";
GRANT UPDATE ON TABLE public."workout_logs" TO "postgres";
GRANT DELETE ON TABLE public."workout_logs" TO "postgres";
GRANT TRUNCATE ON TABLE public."workout_logs" TO "postgres";
GRANT REFERENCES ON TABLE public."workout_logs" TO "postgres";
GRANT TRIGGER ON TABLE public."workout_logs" TO "postgres";
GRANT MAINTAIN ON TABLE public."workout_logs" TO "postgres";
GRANT INSERT ON TABLE public."workout_logs" TO "anon";
GRANT SELECT ON TABLE public."workout_logs" TO "anon";
GRANT UPDATE ON TABLE public."workout_logs" TO "anon";
GRANT DELETE ON TABLE public."workout_logs" TO "anon";
GRANT TRUNCATE ON TABLE public."workout_logs" TO "anon";
GRANT REFERENCES ON TABLE public."workout_logs" TO "anon";
GRANT TRIGGER ON TABLE public."workout_logs" TO "anon";
GRANT MAINTAIN ON TABLE public."workout_logs" TO "anon";
GRANT INSERT ON TABLE public."workout_logs" TO "authenticated";
GRANT SELECT ON TABLE public."workout_logs" TO "authenticated";
GRANT UPDATE ON TABLE public."workout_logs" TO "authenticated";
GRANT DELETE ON TABLE public."workout_logs" TO "authenticated";
GRANT TRUNCATE ON TABLE public."workout_logs" TO "authenticated";
GRANT REFERENCES ON TABLE public."workout_logs" TO "authenticated";
GRANT TRIGGER ON TABLE public."workout_logs" TO "authenticated";
GRANT MAINTAIN ON TABLE public."workout_logs" TO "authenticated";
GRANT INSERT ON TABLE public."workout_logs" TO "service_role";
GRANT SELECT ON TABLE public."workout_logs" TO "service_role";
GRANT UPDATE ON TABLE public."workout_logs" TO "service_role";
GRANT DELETE ON TABLE public."workout_logs" TO "service_role";
GRANT TRUNCATE ON TABLE public."workout_logs" TO "service_role";
GRANT REFERENCES ON TABLE public."workout_logs" TO "service_role";
GRANT TRIGGER ON TABLE public."workout_logs" TO "service_role";
GRANT MAINTAIN ON TABLE public."workout_logs" TO "service_role";
GRANT INSERT ON TABLE public."agenda_categories" TO "postgres";
GRANT SELECT ON TABLE public."agenda_categories" TO "postgres";
GRANT UPDATE ON TABLE public."agenda_categories" TO "postgres";
GRANT DELETE ON TABLE public."agenda_categories" TO "postgres";
GRANT TRUNCATE ON TABLE public."agenda_categories" TO "postgres";
GRANT REFERENCES ON TABLE public."agenda_categories" TO "postgres";
GRANT TRIGGER ON TABLE public."agenda_categories" TO "postgres";
GRANT MAINTAIN ON TABLE public."agenda_categories" TO "postgres";
GRANT INSERT ON TABLE public."agenda_categories" TO "anon";
GRANT SELECT ON TABLE public."agenda_categories" TO "anon";
GRANT UPDATE ON TABLE public."agenda_categories" TO "anon";
GRANT DELETE ON TABLE public."agenda_categories" TO "anon";
GRANT TRUNCATE ON TABLE public."agenda_categories" TO "anon";
GRANT REFERENCES ON TABLE public."agenda_categories" TO "anon";
GRANT TRIGGER ON TABLE public."agenda_categories" TO "anon";
GRANT MAINTAIN ON TABLE public."agenda_categories" TO "anon";
GRANT INSERT ON TABLE public."agenda_categories" TO "authenticated";
GRANT SELECT ON TABLE public."agenda_categories" TO "authenticated";
GRANT UPDATE ON TABLE public."agenda_categories" TO "authenticated";
GRANT DELETE ON TABLE public."agenda_categories" TO "authenticated";
GRANT TRUNCATE ON TABLE public."agenda_categories" TO "authenticated";
GRANT REFERENCES ON TABLE public."agenda_categories" TO "authenticated";
GRANT TRIGGER ON TABLE public."agenda_categories" TO "authenticated";
GRANT MAINTAIN ON TABLE public."agenda_categories" TO "authenticated";
GRANT INSERT ON TABLE public."agenda_categories" TO "service_role";
GRANT SELECT ON TABLE public."agenda_categories" TO "service_role";
GRANT UPDATE ON TABLE public."agenda_categories" TO "service_role";
GRANT DELETE ON TABLE public."agenda_categories" TO "service_role";
GRANT TRUNCATE ON TABLE public."agenda_categories" TO "service_role";
GRANT REFERENCES ON TABLE public."agenda_categories" TO "service_role";
GRANT TRIGGER ON TABLE public."agenda_categories" TO "service_role";
GRANT MAINTAIN ON TABLE public."agenda_categories" TO "service_role";
GRANT INSERT ON TABLE public."agenda_events" TO "postgres";
GRANT SELECT ON TABLE public."agenda_events" TO "postgres";
GRANT UPDATE ON TABLE public."agenda_events" TO "postgres";
GRANT DELETE ON TABLE public."agenda_events" TO "postgres";
GRANT TRUNCATE ON TABLE public."agenda_events" TO "postgres";
GRANT REFERENCES ON TABLE public."agenda_events" TO "postgres";
GRANT TRIGGER ON TABLE public."agenda_events" TO "postgres";
GRANT MAINTAIN ON TABLE public."agenda_events" TO "postgres";
GRANT INSERT ON TABLE public."agenda_events" TO "anon";
GRANT SELECT ON TABLE public."agenda_events" TO "anon";
GRANT UPDATE ON TABLE public."agenda_events" TO "anon";
GRANT DELETE ON TABLE public."agenda_events" TO "anon";
GRANT TRUNCATE ON TABLE public."agenda_events" TO "anon";
GRANT REFERENCES ON TABLE public."agenda_events" TO "anon";
GRANT TRIGGER ON TABLE public."agenda_events" TO "anon";
GRANT MAINTAIN ON TABLE public."agenda_events" TO "anon";
GRANT INSERT ON TABLE public."agenda_events" TO "authenticated";
GRANT SELECT ON TABLE public."agenda_events" TO "authenticated";
GRANT UPDATE ON TABLE public."agenda_events" TO "authenticated";
GRANT DELETE ON TABLE public."agenda_events" TO "authenticated";
GRANT TRUNCATE ON TABLE public."agenda_events" TO "authenticated";
GRANT REFERENCES ON TABLE public."agenda_events" TO "authenticated";
GRANT TRIGGER ON TABLE public."agenda_events" TO "authenticated";
GRANT MAINTAIN ON TABLE public."agenda_events" TO "authenticated";
GRANT INSERT ON TABLE public."agenda_events" TO "service_role";
GRANT SELECT ON TABLE public."agenda_events" TO "service_role";
GRANT UPDATE ON TABLE public."agenda_events" TO "service_role";
GRANT DELETE ON TABLE public."agenda_events" TO "service_role";
GRANT TRUNCATE ON TABLE public."agenda_events" TO "service_role";
GRANT REFERENCES ON TABLE public."agenda_events" TO "service_role";
GRANT TRIGGER ON TABLE public."agenda_events" TO "service_role";
GRANT MAINTAIN ON TABLE public."agenda_events" TO "service_role";
GRANT INSERT ON TABLE public."user_day_muscles" TO "postgres";
GRANT SELECT ON TABLE public."user_day_muscles" TO "postgres";
GRANT UPDATE ON TABLE public."user_day_muscles" TO "postgres";
GRANT DELETE ON TABLE public."user_day_muscles" TO "postgres";
GRANT TRUNCATE ON TABLE public."user_day_muscles" TO "postgres";
GRANT REFERENCES ON TABLE public."user_day_muscles" TO "postgres";
GRANT TRIGGER ON TABLE public."user_day_muscles" TO "postgres";
GRANT MAINTAIN ON TABLE public."user_day_muscles" TO "postgres";
GRANT INSERT ON TABLE public."user_day_muscles" TO "anon";
GRANT SELECT ON TABLE public."user_day_muscles" TO "anon";
GRANT UPDATE ON TABLE public."user_day_muscles" TO "anon";
GRANT DELETE ON TABLE public."user_day_muscles" TO "anon";
GRANT TRUNCATE ON TABLE public."user_day_muscles" TO "anon";
GRANT REFERENCES ON TABLE public."user_day_muscles" TO "anon";
GRANT TRIGGER ON TABLE public."user_day_muscles" TO "anon";
GRANT MAINTAIN ON TABLE public."user_day_muscles" TO "anon";
GRANT INSERT ON TABLE public."user_day_muscles" TO "authenticated";
GRANT SELECT ON TABLE public."user_day_muscles" TO "authenticated";
GRANT UPDATE ON TABLE public."user_day_muscles" TO "authenticated";
GRANT DELETE ON TABLE public."user_day_muscles" TO "authenticated";
GRANT TRUNCATE ON TABLE public."user_day_muscles" TO "authenticated";
GRANT REFERENCES ON TABLE public."user_day_muscles" TO "authenticated";
GRANT TRIGGER ON TABLE public."user_day_muscles" TO "authenticated";
GRANT MAINTAIN ON TABLE public."user_day_muscles" TO "authenticated";
GRANT INSERT ON TABLE public."user_day_muscles" TO "service_role";
GRANT SELECT ON TABLE public."user_day_muscles" TO "service_role";
GRANT UPDATE ON TABLE public."user_day_muscles" TO "service_role";
GRANT DELETE ON TABLE public."user_day_muscles" TO "service_role";
GRANT TRUNCATE ON TABLE public."user_day_muscles" TO "service_role";
GRANT REFERENCES ON TABLE public."user_day_muscles" TO "service_role";
GRANT TRIGGER ON TABLE public."user_day_muscles" TO "service_role";
GRANT MAINTAIN ON TABLE public."user_day_muscles" TO "service_role";
GRANT INSERT ON TABLE public."shop_items" TO "postgres";
GRANT SELECT ON TABLE public."shop_items" TO "postgres";
GRANT UPDATE ON TABLE public."shop_items" TO "postgres";
GRANT DELETE ON TABLE public."shop_items" TO "postgres";
GRANT TRUNCATE ON TABLE public."shop_items" TO "postgres";
GRANT REFERENCES ON TABLE public."shop_items" TO "postgres";
GRANT TRIGGER ON TABLE public."shop_items" TO "postgres";
GRANT MAINTAIN ON TABLE public."shop_items" TO "postgres";
GRANT INSERT ON TABLE public."shop_items" TO "anon";
GRANT SELECT ON TABLE public."shop_items" TO "anon";
GRANT UPDATE ON TABLE public."shop_items" TO "anon";
GRANT DELETE ON TABLE public."shop_items" TO "anon";
GRANT TRUNCATE ON TABLE public."shop_items" TO "anon";
GRANT REFERENCES ON TABLE public."shop_items" TO "anon";
GRANT TRIGGER ON TABLE public."shop_items" TO "anon";
GRANT MAINTAIN ON TABLE public."shop_items" TO "anon";
GRANT INSERT ON TABLE public."shop_items" TO "authenticated";
GRANT SELECT ON TABLE public."shop_items" TO "authenticated";
GRANT UPDATE ON TABLE public."shop_items" TO "authenticated";
GRANT DELETE ON TABLE public."shop_items" TO "authenticated";
GRANT TRUNCATE ON TABLE public."shop_items" TO "authenticated";
GRANT REFERENCES ON TABLE public."shop_items" TO "authenticated";
GRANT TRIGGER ON TABLE public."shop_items" TO "authenticated";
GRANT MAINTAIN ON TABLE public."shop_items" TO "authenticated";
GRANT INSERT ON TABLE public."shop_items" TO "service_role";
GRANT SELECT ON TABLE public."shop_items" TO "service_role";
GRANT UPDATE ON TABLE public."shop_items" TO "service_role";
GRANT DELETE ON TABLE public."shop_items" TO "service_role";
GRANT TRUNCATE ON TABLE public."shop_items" TO "service_role";
GRANT REFERENCES ON TABLE public."shop_items" TO "service_role";
GRANT TRIGGER ON TABLE public."shop_items" TO "service_role";
GRANT MAINTAIN ON TABLE public."shop_items" TO "service_role";
GRANT INSERT ON TABLE public."user_redemptions" TO "postgres";
GRANT SELECT ON TABLE public."user_redemptions" TO "postgres";
GRANT UPDATE ON TABLE public."user_redemptions" TO "postgres";
GRANT DELETE ON TABLE public."user_redemptions" TO "postgres";
GRANT TRUNCATE ON TABLE public."user_redemptions" TO "postgres";
GRANT REFERENCES ON TABLE public."user_redemptions" TO "postgres";
GRANT TRIGGER ON TABLE public."user_redemptions" TO "postgres";
GRANT MAINTAIN ON TABLE public."user_redemptions" TO "postgres";
GRANT INSERT ON TABLE public."user_redemptions" TO "anon";
GRANT SELECT ON TABLE public."user_redemptions" TO "anon";
GRANT UPDATE ON TABLE public."user_redemptions" TO "anon";
GRANT DELETE ON TABLE public."user_redemptions" TO "anon";
GRANT TRUNCATE ON TABLE public."user_redemptions" TO "anon";
GRANT REFERENCES ON TABLE public."user_redemptions" TO "anon";
GRANT TRIGGER ON TABLE public."user_redemptions" TO "anon";
GRANT MAINTAIN ON TABLE public."user_redemptions" TO "anon";
GRANT INSERT ON TABLE public."user_redemptions" TO "authenticated";
GRANT SELECT ON TABLE public."user_redemptions" TO "authenticated";
GRANT UPDATE ON TABLE public."user_redemptions" TO "authenticated";
GRANT DELETE ON TABLE public."user_redemptions" TO "authenticated";
GRANT TRUNCATE ON TABLE public."user_redemptions" TO "authenticated";
GRANT REFERENCES ON TABLE public."user_redemptions" TO "authenticated";
GRANT TRIGGER ON TABLE public."user_redemptions" TO "authenticated";
GRANT MAINTAIN ON TABLE public."user_redemptions" TO "authenticated";
GRANT INSERT ON TABLE public."user_redemptions" TO "service_role";
GRANT SELECT ON TABLE public."user_redemptions" TO "service_role";
GRANT UPDATE ON TABLE public."user_redemptions" TO "service_role";
GRANT DELETE ON TABLE public."user_redemptions" TO "service_role";
GRANT TRUNCATE ON TABLE public."user_redemptions" TO "service_role";
GRANT REFERENCES ON TABLE public."user_redemptions" TO "service_role";
GRANT TRIGGER ON TABLE public."user_redemptions" TO "service_role";
GRANT MAINTAIN ON TABLE public."user_redemptions" TO "service_role";
GRANT INSERT ON TABLE public."custom_bosses" TO "postgres";
GRANT SELECT ON TABLE public."custom_bosses" TO "postgres";
GRANT UPDATE ON TABLE public."custom_bosses" TO "postgres";
GRANT DELETE ON TABLE public."custom_bosses" TO "postgres";
GRANT TRUNCATE ON TABLE public."custom_bosses" TO "postgres";
GRANT REFERENCES ON TABLE public."custom_bosses" TO "postgres";
GRANT TRIGGER ON TABLE public."custom_bosses" TO "postgres";
GRANT MAINTAIN ON TABLE public."custom_bosses" TO "postgres";
GRANT INSERT ON TABLE public."custom_bosses" TO "anon";
GRANT SELECT ON TABLE public."custom_bosses" TO "anon";
GRANT UPDATE ON TABLE public."custom_bosses" TO "anon";
GRANT DELETE ON TABLE public."custom_bosses" TO "anon";
GRANT TRUNCATE ON TABLE public."custom_bosses" TO "anon";
GRANT REFERENCES ON TABLE public."custom_bosses" TO "anon";
GRANT TRIGGER ON TABLE public."custom_bosses" TO "anon";
GRANT MAINTAIN ON TABLE public."custom_bosses" TO "anon";
GRANT INSERT ON TABLE public."custom_bosses" TO "authenticated";
GRANT SELECT ON TABLE public."custom_bosses" TO "authenticated";
GRANT UPDATE ON TABLE public."custom_bosses" TO "authenticated";
GRANT DELETE ON TABLE public."custom_bosses" TO "authenticated";
GRANT TRUNCATE ON TABLE public."custom_bosses" TO "authenticated";
GRANT REFERENCES ON TABLE public."custom_bosses" TO "authenticated";
GRANT TRIGGER ON TABLE public."custom_bosses" TO "authenticated";
GRANT MAINTAIN ON TABLE public."custom_bosses" TO "authenticated";
GRANT INSERT ON TABLE public."custom_bosses" TO "service_role";
GRANT SELECT ON TABLE public."custom_bosses" TO "service_role";
GRANT UPDATE ON TABLE public."custom_bosses" TO "service_role";
GRANT DELETE ON TABLE public."custom_bosses" TO "service_role";
GRANT TRUNCATE ON TABLE public."custom_bosses" TO "service_role";
GRANT REFERENCES ON TABLE public."custom_bosses" TO "service_role";
GRANT TRIGGER ON TABLE public."custom_bosses" TO "service_role";
GRANT MAINTAIN ON TABLE public."custom_bosses" TO "service_role";
GRANT INSERT ON TABLE public."cakto_subscriptions" TO "postgres";
GRANT SELECT ON TABLE public."cakto_subscriptions" TO "postgres";
GRANT UPDATE ON TABLE public."cakto_subscriptions" TO "postgres";
GRANT DELETE ON TABLE public."cakto_subscriptions" TO "postgres";
GRANT TRUNCATE ON TABLE public."cakto_subscriptions" TO "postgres";
GRANT REFERENCES ON TABLE public."cakto_subscriptions" TO "postgres";
GRANT TRIGGER ON TABLE public."cakto_subscriptions" TO "postgres";
GRANT MAINTAIN ON TABLE public."cakto_subscriptions" TO "postgres";
GRANT INSERT ON TABLE public."cakto_subscriptions" TO "anon";
GRANT SELECT ON TABLE public."cakto_subscriptions" TO "anon";
GRANT UPDATE ON TABLE public."cakto_subscriptions" TO "anon";
GRANT DELETE ON TABLE public."cakto_subscriptions" TO "anon";
GRANT TRUNCATE ON TABLE public."cakto_subscriptions" TO "anon";
GRANT REFERENCES ON TABLE public."cakto_subscriptions" TO "anon";
GRANT TRIGGER ON TABLE public."cakto_subscriptions" TO "anon";
GRANT MAINTAIN ON TABLE public."cakto_subscriptions" TO "anon";
GRANT INSERT ON TABLE public."cakto_subscriptions" TO "authenticated";
GRANT SELECT ON TABLE public."cakto_subscriptions" TO "authenticated";
GRANT UPDATE ON TABLE public."cakto_subscriptions" TO "authenticated";
GRANT DELETE ON TABLE public."cakto_subscriptions" TO "authenticated";
GRANT TRUNCATE ON TABLE public."cakto_subscriptions" TO "authenticated";
GRANT REFERENCES ON TABLE public."cakto_subscriptions" TO "authenticated";
GRANT TRIGGER ON TABLE public."cakto_subscriptions" TO "authenticated";
GRANT MAINTAIN ON TABLE public."cakto_subscriptions" TO "authenticated";
GRANT INSERT ON TABLE public."cakto_subscriptions" TO "service_role";
GRANT SELECT ON TABLE public."cakto_subscriptions" TO "service_role";
GRANT UPDATE ON TABLE public."cakto_subscriptions" TO "service_role";
GRANT DELETE ON TABLE public."cakto_subscriptions" TO "service_role";
GRANT TRUNCATE ON TABLE public."cakto_subscriptions" TO "service_role";
GRANT REFERENCES ON TABLE public."cakto_subscriptions" TO "service_role";
GRANT TRIGGER ON TABLE public."cakto_subscriptions" TO "service_role";
GRANT MAINTAIN ON TABLE public."cakto_subscriptions" TO "service_role";
GRANT INSERT ON TABLE public."cakto_products" TO "postgres";
GRANT SELECT ON TABLE public."cakto_products" TO "postgres";
GRANT UPDATE ON TABLE public."cakto_products" TO "postgres";
GRANT DELETE ON TABLE public."cakto_products" TO "postgres";
GRANT TRUNCATE ON TABLE public."cakto_products" TO "postgres";
GRANT REFERENCES ON TABLE public."cakto_products" TO "postgres";
GRANT TRIGGER ON TABLE public."cakto_products" TO "postgres";
GRANT MAINTAIN ON TABLE public."cakto_products" TO "postgres";
GRANT INSERT ON TABLE public."cakto_products" TO "anon";
GRANT SELECT ON TABLE public."cakto_products" TO "anon";
GRANT UPDATE ON TABLE public."cakto_products" TO "anon";
GRANT DELETE ON TABLE public."cakto_products" TO "anon";
GRANT TRUNCATE ON TABLE public."cakto_products" TO "anon";
GRANT REFERENCES ON TABLE public."cakto_products" TO "anon";
GRANT TRIGGER ON TABLE public."cakto_products" TO "anon";
GRANT MAINTAIN ON TABLE public."cakto_products" TO "anon";
GRANT INSERT ON TABLE public."cakto_products" TO "authenticated";
GRANT SELECT ON TABLE public."cakto_products" TO "authenticated";
GRANT UPDATE ON TABLE public."cakto_products" TO "authenticated";
GRANT DELETE ON TABLE public."cakto_products" TO "authenticated";
GRANT TRUNCATE ON TABLE public."cakto_products" TO "authenticated";
GRANT REFERENCES ON TABLE public."cakto_products" TO "authenticated";
GRANT TRIGGER ON TABLE public."cakto_products" TO "authenticated";
GRANT MAINTAIN ON TABLE public."cakto_products" TO "authenticated";
GRANT INSERT ON TABLE public."cakto_products" TO "service_role";
GRANT SELECT ON TABLE public."cakto_products" TO "service_role";
GRANT UPDATE ON TABLE public."cakto_products" TO "service_role";
GRANT DELETE ON TABLE public."cakto_products" TO "service_role";
GRANT TRUNCATE ON TABLE public."cakto_products" TO "service_role";
GRANT REFERENCES ON TABLE public."cakto_products" TO "service_role";
GRANT TRIGGER ON TABLE public."cakto_products" TO "service_role";
GRANT MAINTAIN ON TABLE public."cakto_products" TO "service_role";
GRANT INSERT ON TABLE public."cakto_webhook_events" TO "postgres";
GRANT SELECT ON TABLE public."cakto_webhook_events" TO "postgres";
GRANT UPDATE ON TABLE public."cakto_webhook_events" TO "postgres";
GRANT DELETE ON TABLE public."cakto_webhook_events" TO "postgres";
GRANT TRUNCATE ON TABLE public."cakto_webhook_events" TO "postgres";
GRANT REFERENCES ON TABLE public."cakto_webhook_events" TO "postgres";
GRANT TRIGGER ON TABLE public."cakto_webhook_events" TO "postgres";
GRANT MAINTAIN ON TABLE public."cakto_webhook_events" TO "postgres";
GRANT INSERT ON TABLE public."cakto_webhook_events" TO "anon";
GRANT SELECT ON TABLE public."cakto_webhook_events" TO "anon";
GRANT UPDATE ON TABLE public."cakto_webhook_events" TO "anon";
GRANT DELETE ON TABLE public."cakto_webhook_events" TO "anon";
GRANT TRUNCATE ON TABLE public."cakto_webhook_events" TO "anon";
GRANT REFERENCES ON TABLE public."cakto_webhook_events" TO "anon";
GRANT TRIGGER ON TABLE public."cakto_webhook_events" TO "anon";
GRANT MAINTAIN ON TABLE public."cakto_webhook_events" TO "anon";
GRANT INSERT ON TABLE public."cakto_webhook_events" TO "authenticated";
GRANT SELECT ON TABLE public."cakto_webhook_events" TO "authenticated";
GRANT UPDATE ON TABLE public."cakto_webhook_events" TO "authenticated";
GRANT DELETE ON TABLE public."cakto_webhook_events" TO "authenticated";
GRANT TRUNCATE ON TABLE public."cakto_webhook_events" TO "authenticated";
GRANT REFERENCES ON TABLE public."cakto_webhook_events" TO "authenticated";
GRANT TRIGGER ON TABLE public."cakto_webhook_events" TO "authenticated";
GRANT MAINTAIN ON TABLE public."cakto_webhook_events" TO "authenticated";
GRANT INSERT ON TABLE public."cakto_webhook_events" TO "service_role";
GRANT SELECT ON TABLE public."cakto_webhook_events" TO "service_role";
GRANT UPDATE ON TABLE public."cakto_webhook_events" TO "service_role";
GRANT DELETE ON TABLE public."cakto_webhook_events" TO "service_role";
GRANT TRUNCATE ON TABLE public."cakto_webhook_events" TO "service_role";
GRANT REFERENCES ON TABLE public."cakto_webhook_events" TO "service_role";
GRANT TRIGGER ON TABLE public."cakto_webhook_events" TO "service_role";
GRANT MAINTAIN ON TABLE public."cakto_webhook_events" TO "service_role";
GRANT INSERT ON TABLE public."google_calendar_connections" TO "postgres";
GRANT SELECT ON TABLE public."google_calendar_connections" TO "postgres";
GRANT UPDATE ON TABLE public."google_calendar_connections" TO "postgres";
GRANT DELETE ON TABLE public."google_calendar_connections" TO "postgres";
GRANT TRUNCATE ON TABLE public."google_calendar_connections" TO "postgres";
GRANT REFERENCES ON TABLE public."google_calendar_connections" TO "postgres";
GRANT TRIGGER ON TABLE public."google_calendar_connections" TO "postgres";
GRANT MAINTAIN ON TABLE public."google_calendar_connections" TO "postgres";
GRANT INSERT ON TABLE public."google_calendar_connections" TO "service_role";
GRANT SELECT ON TABLE public."google_calendar_connections" TO "service_role";
GRANT UPDATE ON TABLE public."google_calendar_connections" TO "service_role";
GRANT DELETE ON TABLE public."google_calendar_connections" TO "service_role";
GRANT TRUNCATE ON TABLE public."google_calendar_connections" TO "service_role";
GRANT REFERENCES ON TABLE public."google_calendar_connections" TO "service_role";
GRANT TRIGGER ON TABLE public."google_calendar_connections" TO "service_role";
GRANT MAINTAIN ON TABLE public."google_calendar_connections" TO "service_role";
GRANT INSERT ON TABLE public."google_calendar_oauth_states" TO "postgres";
GRANT SELECT ON TABLE public."google_calendar_oauth_states" TO "postgres";
GRANT UPDATE ON TABLE public."google_calendar_oauth_states" TO "postgres";
GRANT DELETE ON TABLE public."google_calendar_oauth_states" TO "postgres";
GRANT TRUNCATE ON TABLE public."google_calendar_oauth_states" TO "postgres";
GRANT REFERENCES ON TABLE public."google_calendar_oauth_states" TO "postgres";
GRANT TRIGGER ON TABLE public."google_calendar_oauth_states" TO "postgres";
GRANT MAINTAIN ON TABLE public."google_calendar_oauth_states" TO "postgres";
GRANT INSERT ON TABLE public."google_calendar_oauth_states" TO "service_role";
GRANT SELECT ON TABLE public."google_calendar_oauth_states" TO "service_role";
GRANT UPDATE ON TABLE public."google_calendar_oauth_states" TO "service_role";
GRANT DELETE ON TABLE public."google_calendar_oauth_states" TO "service_role";
GRANT TRUNCATE ON TABLE public."google_calendar_oauth_states" TO "service_role";
GRANT REFERENCES ON TABLE public."google_calendar_oauth_states" TO "service_role";
GRANT TRIGGER ON TABLE public."google_calendar_oauth_states" TO "service_role";
GRANT MAINTAIN ON TABLE public."google_calendar_oauth_states" TO "service_role";
GRANT INSERT ON TABLE public."xp_events" TO "postgres";
GRANT SELECT ON TABLE public."xp_events" TO "postgres";
GRANT UPDATE ON TABLE public."xp_events" TO "postgres";
GRANT DELETE ON TABLE public."xp_events" TO "postgres";
GRANT TRUNCATE ON TABLE public."xp_events" TO "postgres";
GRANT REFERENCES ON TABLE public."xp_events" TO "postgres";
GRANT TRIGGER ON TABLE public."xp_events" TO "postgres";
GRANT MAINTAIN ON TABLE public."xp_events" TO "postgres";
GRANT INSERT ON TABLE public."xp_events" TO "service_role";
GRANT SELECT ON TABLE public."xp_events" TO "service_role";
GRANT UPDATE ON TABLE public."xp_events" TO "service_role";
GRANT DELETE ON TABLE public."xp_events" TO "service_role";
GRANT TRUNCATE ON TABLE public."xp_events" TO "service_role";
GRANT REFERENCES ON TABLE public."xp_events" TO "service_role";
GRANT TRIGGER ON TABLE public."xp_events" TO "service_role";
GRANT MAINTAIN ON TABLE public."xp_events" TO "service_role";
GRANT SELECT ON TABLE public."xp_events" TO "authenticated";
GRANT INSERT ON TABLE public."achievement_xp_rules" TO "postgres";
GRANT SELECT ON TABLE public."achievement_xp_rules" TO "postgres";
GRANT UPDATE ON TABLE public."achievement_xp_rules" TO "postgres";
GRANT DELETE ON TABLE public."achievement_xp_rules" TO "postgres";
GRANT TRUNCATE ON TABLE public."achievement_xp_rules" TO "postgres";
GRANT REFERENCES ON TABLE public."achievement_xp_rules" TO "postgres";
GRANT TRIGGER ON TABLE public."achievement_xp_rules" TO "postgres";
GRANT MAINTAIN ON TABLE public."achievement_xp_rules" TO "postgres";
GRANT INSERT ON TABLE public."achievement_xp_rules" TO "service_role";
GRANT SELECT ON TABLE public."achievement_xp_rules" TO "service_role";
GRANT UPDATE ON TABLE public."achievement_xp_rules" TO "service_role";
GRANT DELETE ON TABLE public."achievement_xp_rules" TO "service_role";
GRANT TRUNCATE ON TABLE public."achievement_xp_rules" TO "service_role";
GRANT REFERENCES ON TABLE public."achievement_xp_rules" TO "service_role";
GRANT TRIGGER ON TABLE public."achievement_xp_rules" TO "service_role";
GRANT MAINTAIN ON TABLE public."achievement_xp_rules" TO "service_role";
REVOKE ALL ON FUNCTION public.credit_achievement_xp() FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.credit_mission_xp() FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.credit_workout_xp() FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.delete_user_account() FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.protect_completed_workout() FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.protect_recorded_boss_days() FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.protect_xp_balances() FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.record_xp_event(uuid,text,text,text,bigint,jsonb) FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.settle_boss_xp() FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON FUNCTION public.xp_control_status() FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.protect_recorded_boss_days() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.protect_recorded_boss_days() TO "postgres";
GRANT EXECUTE ON FUNCTION public.protect_recorded_boss_days() TO "anon";
GRANT EXECUTE ON FUNCTION public.protect_recorded_boss_days() TO "authenticated";
GRANT EXECUTE ON FUNCTION public.protect_recorded_boss_days() TO "service_role";
GRANT EXECUTE ON FUNCTION public.record_xp_event(uuid,text,text,text,bigint,jsonb) TO "postgres";
GRANT EXECUTE ON FUNCTION public.record_xp_event(uuid,text,text,text,bigint,jsonb) TO "service_role";
GRANT EXECUTE ON FUNCTION public.protect_xp_balances() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.protect_xp_balances() TO "postgres";
GRANT EXECUTE ON FUNCTION public.protect_xp_balances() TO "anon";
GRANT EXECUTE ON FUNCTION public.protect_xp_balances() TO "authenticated";
GRANT EXECUTE ON FUNCTION public.protect_xp_balances() TO "service_role";
GRANT EXECUTE ON FUNCTION public.credit_mission_xp() TO "postgres";
GRANT EXECUTE ON FUNCTION public.credit_mission_xp() TO "service_role";
GRANT EXECUTE ON FUNCTION public.credit_achievement_xp() TO "postgres";
GRANT EXECUTE ON FUNCTION public.credit_achievement_xp() TO "service_role";
GRANT EXECUTE ON FUNCTION public.credit_workout_xp() TO "postgres";
GRANT EXECUTE ON FUNCTION public.credit_workout_xp() TO "service_role";
GRANT EXECUTE ON FUNCTION public.settle_boss_xp() TO "postgres";
GRANT EXECUTE ON FUNCTION public.settle_boss_xp() TO "service_role";
GRANT EXECUTE ON FUNCTION public.delete_user_account() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.delete_user_account() TO "postgres";
GRANT EXECUTE ON FUNCTION public.delete_user_account() TO "anon";
GRANT EXECUTE ON FUNCTION public.delete_user_account() TO "authenticated";
GRANT EXECUTE ON FUNCTION public.delete_user_account() TO "service_role";
GRANT EXECUTE ON FUNCTION public.protect_completed_workout() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.protect_completed_workout() TO "postgres";
GRANT EXECUTE ON FUNCTION public.protect_completed_workout() TO "anon";
GRANT EXECUTE ON FUNCTION public.protect_completed_workout() TO "authenticated";
GRANT EXECUTE ON FUNCTION public.protect_completed_workout() TO "service_role";
GRANT EXECUTE ON FUNCTION public.xp_control_status() TO "postgres";
GRANT EXECUTE ON FUNCTION public.xp_control_status() TO "authenticated";
GRANT EXECUTE ON FUNCTION public.xp_control_status() TO "service_role";
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO PUBLIC;
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO "postgres";
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO "anon";
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO "authenticated";
GRANT EXECUTE ON FUNCTION public.handle_new_user() TO "service_role";
INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('avatars','avatars',true,NULL,NULL);
INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types) VALUES ('boss-portraits','boss-portraits',true,NULL,NULL);

-- ACLs capturadas; execução local pode exigir o administrador da stack.
REVOKE ALL ON SCHEMA "public" FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON SCHEMA "storage" FROM PUBLIC, anon, authenticated, service_role;
GRANT USAGE ON SCHEMA "storage" TO "supabase_admin";
GRANT CREATE ON SCHEMA "storage" TO "supabase_admin";
GRANT USAGE ON SCHEMA "storage" TO "postgres" WITH GRANT OPTION;
GRANT USAGE ON SCHEMA "storage" TO "anon";
GRANT USAGE ON SCHEMA "storage" TO "authenticated";
GRANT USAGE ON SCHEMA "storage" TO "service_role";
GRANT USAGE ON SCHEMA "storage" TO "supabase_storage_admin" WITH GRANT OPTION;
GRANT CREATE ON SCHEMA "storage" TO "supabase_storage_admin" WITH GRANT OPTION;
GRANT USAGE ON SCHEMA "storage" TO "dashboard_user";
GRANT CREATE ON SCHEMA "storage" TO "dashboard_user";
GRANT USAGE ON SCHEMA "public" TO "pg_database_owner";
GRANT CREATE ON SCHEMA "public" TO "pg_database_owner";
GRANT USAGE ON SCHEMA "public" TO PUBLIC;
GRANT USAGE ON SCHEMA "public" TO "postgres";
GRANT USAGE ON SCHEMA "public" TO "anon";
GRANT USAGE ON SCHEMA "public" TO "authenticated";
GRANT USAGE ON SCHEMA "public" TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM PUBLIC, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM PUBLIC, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM PUBLIC, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM PUBLIC, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" REVOKE ALL ON TABLES FROM PUBLIC, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" REVOKE ALL ON FUNCTIONS FROM PUBLIC, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" REVOKE ALL ON SEQUENCES FROM PUBLIC, anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT INSERT ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT UPDATE ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT DELETE ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT INSERT ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT UPDATE ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT DELETE ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT INSERT ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT UPDATE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT DELETE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT INSERT ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT UPDATE ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT DELETE ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT SELECT ON SEQUENCES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT UPDATE ON SEQUENCES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT USAGE ON SEQUENCES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT INSERT ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT SELECT ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT UPDATE ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT DELETE ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT INSERT ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT SELECT ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT UPDATE ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT DELETE ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT INSERT ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT SELECT ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT UPDATE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT DELETE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT INSERT ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT SELECT ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT UPDATE ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT DELETE ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT TRUNCATE ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT REFERENCES ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT TRIGGER ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT MAINTAIN ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "supabase_admin" IN SCHEMA "public" GRANT EXECUTE ON FUNCTIONS TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT INSERT ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT SELECT ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT UPDATE ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT DELETE ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT TRUNCATE ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT REFERENCES ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT TRIGGER ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT MAINTAIN ON TABLES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT INSERT ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT SELECT ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT UPDATE ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT DELETE ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT TRUNCATE ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT REFERENCES ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT TRIGGER ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT MAINTAIN ON TABLES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT INSERT ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT SELECT ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT UPDATE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT DELETE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT TRUNCATE ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT REFERENCES ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT TRIGGER ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT MAINTAIN ON TABLES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT INSERT ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT SELECT ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT UPDATE ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT DELETE ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT TRUNCATE ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT REFERENCES ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT TRIGGER ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT MAINTAIN ON TABLES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT EXECUTE ON FUNCTIONS TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT EXECUTE ON FUNCTIONS TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT EXECUTE ON FUNCTIONS TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT EXECUTE ON FUNCTIONS TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT SELECT ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT UPDATE ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT USAGE ON SEQUENCES TO "postgres";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT SELECT ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT UPDATE ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT USAGE ON SEQUENCES TO "anon";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT SELECT ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT UPDATE ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT USAGE ON SEQUENCES TO "authenticated";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT SELECT ON SEQUENCES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT UPDATE ON SEQUENCES TO "service_role";
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "storage" GRANT USAGE ON SEQUENCES TO "service_role";
COMMIT;
