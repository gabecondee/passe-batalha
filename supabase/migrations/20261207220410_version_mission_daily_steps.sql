begin;

create table public.mission_daily_step_versions (
  id bigint generated always as identity primary key,
  mission_id uuid not null references public.missions(id) on delete cascade,
  starts_on date not null,
  steps jsonb not null check (jsonb_typeof(steps) = 'array'),
  checks jsonb not null default '{}' check (jsonb_typeof(checks) = 'object')
);
create index on public.mission_daily_step_versions (mission_id, id desc);
alter table public.mission_daily_step_versions enable row level security;
revoke all on public.mission_daily_step_versions from public, anon, authenticated;
grant select on public.mission_daily_step_versions to authenticated;
create policy "Owners can access mission checklist versions" on public.mission_daily_step_versions
  for select to authenticated using (exists (
    select 1 from public.missions m where m.id = mission_id and m.user_id = (select auth.uid())
  ));

create function public.read_mission_daily_steps(p_mission_id uuid, p_day date default null)
returns table(id uuid, label text, checked boolean)
language sql stable security invoker set search_path = ''
as $$
  with version as (
    select v.steps, v.checks from public.mission_daily_step_versions v
    where v.mission_id = p_mission_id and (p_day is null or v.starts_on <= p_day)
    order by v.id desc limit 1
  )
  select item.id, item.label, item.checked from (
    select s.id, s.label, c.step_id is not null as checked, s.position
    from public.mission_daily_steps s
    left join public.mission_daily_step_checks c on c.step_id = s.id and c.check_date = p_day
    where s.mission_id = p_mission_id and not exists (select 1 from version)
    union all
    select (s.step->>'id')::uuid, s.step->>'label',
      coalesce((v.checks -> p_day::text) ? (s.step->>'id'), false), s.position
    from version v cross join lateral jsonb_array_elements(v.steps) with ordinality s(step, position)
  ) item order by item.position;
$$;

create function public.edit_mission_daily_steps(
  p_mission_id uuid, p_original text[], p_labels text[], p_timezone text, p_expected jsonb, p_patch jsonb
)
returns table(effective_on date)
language plpgsql security definer set search_path = ''
as $$
declare
  mission public.missions;
  requested public.missions;
  labels text[];
  today date := (now() at time zone p_timezone)::date;
  first_day date;
begin
  select * into mission from public.missions
    where id = p_mission_id and user_id = (select auth.uid()) for update;
  if not found or today is null or coalesce(mission.status, '') not in ('active', 'in_progress')
    or (mission.deadline at time zone p_timezone)::date < today then
    raise exception 'A missão não está ativa ou não está disponível.';
  end if;
  if p_labels is null or cardinality(p_labels) > 20 or exists (
    select 1 from unnest(p_labels) label where coalesce(char_length(btrim(label)), 0) not between 1 and 120
  ) then raise exception 'Revise os textos das etapas.'; end if;

  labels := array(select s.label from public.read_mission_daily_steps(p_mission_id) s);
  if (labels is distinct from p_labels and labels is distinct from p_original)
    or not (to_jsonb(mission) @> p_expected) then
    raise exception 'A missão mudou em outra sessão. Reabra a edição.';
  end if;

  requested := jsonb_populate_record(mission, p_patch);
  if cardinality(p_labels) > 0 and nullif(btrim(requested.daily_action), '') is null then
    raise exception 'Informe a ação diária para adicionar etapas.';
  end if;
  if p_patch <> '{}'::jsonb then
    update public.missions set name = requested.name, description = requested.description,
      daily_action = requested.daily_action, daily_time = requested.daily_time where id = p_mission_id;
  end if;

  if labels is distinct from p_labels then
    select min(today + n) into first_day from generate_series(1, 7) n
      where coalesce(mission.week_days, '[]'::jsonb) = '[]'::jsonb
        or mission.week_days ? (array['dom','seg','ter','qua','qui','sex','sab'])[extract(dow from today + n)::integer + 1];
    if first_day is null or first_day > (mission.deadline at time zone p_timezone)::date then
      raise exception 'Não há outro dia programado dentro do prazo desta missão.';
    end if;
    insert into public.mission_daily_step_versions(mission_id, starts_on, steps)
      select p_mission_id, first_day, coalesce(jsonb_agg(jsonb_build_object('id', gen_random_uuid(), 'label', label) order by position), '[]')
      from unnest(p_labels) with ordinality s(label, position);
  else
    select v.starts_on into first_day from public.mission_daily_step_versions v
      where v.mission_id = p_mission_id order by v.id desc limit 1;
  end if;
  return query select first_day;
end;
$$;

create function public.set_mission_daily_step_check(p_mission_id uuid, p_step_id uuid, p_day date, p_checked boolean)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  mission public.missions;
  version bigint;
  day_key text := p_day::text;
begin
  select * into mission from public.missions where id = p_mission_id and user_id = (select auth.uid()) for update;
  if not found or p_day is null or p_checked is null or coalesce(mission.status, '') not in ('active', 'in_progress')
    or coalesce(mission.completed_dates, '[]'::jsonb) ? day_key
    or (coalesce(mission.week_days, '[]'::jsonb) <> '[]'::jsonb and
      not (mission.week_days ? (array['dom','seg','ter','qua','qui','sex','sab'])[extract(dow from p_day)::integer + 1]))
    or not exists (select 1 from public.read_mission_daily_steps(p_mission_id, p_day) s where s.id = p_step_id) then
    raise exception 'A lista ou a ação diária mudou. Atualize as etapas antes de tentar novamente.';
  end if;
  select id into version from public.mission_daily_step_versions
    where mission_id = p_mission_id and starts_on <= p_day order by id desc limit 1;

  if version is not null then
    update public.mission_daily_step_versions
      set checks = jsonb_set(checks, array[day_key], case when p_checked then
        coalesce(checks -> day_key, '{}'::jsonb) || jsonb_build_object(p_step_id::text, true)
        else coalesce(checks -> day_key, '{}'::jsonb) - p_step_id::text end)
      where id = version;
  elsif p_checked then
    insert into public.mission_daily_step_checks(step_id, check_date) values (p_step_id, p_day) on conflict do nothing;
  else
    delete from public.mission_daily_step_checks where step_id = p_step_id and check_date = p_day;
  end if;
end;
$$;

revoke all on function public.read_mission_daily_steps(uuid, date),
  public.edit_mission_daily_steps(uuid, text[], text[], text, jsonb, jsonb),
  public.set_mission_daily_step_check(uuid, uuid, date, boolean) from public, anon, authenticated;
grant execute on function public.read_mission_daily_steps(uuid, date),
  public.edit_mission_daily_steps(uuid, text[], text[], text, jsonb, jsonb),
  public.set_mission_daily_step_check(uuid, uuid, date, boolean) to authenticated;

commit;
