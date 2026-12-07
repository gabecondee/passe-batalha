begin;

create table public.mission_daily_steps (
  id uuid primary key default gen_random_uuid(),
  mission_id uuid not null references public.missions(id) on delete cascade,
  position integer not null check (position between 1 and 20),
  label text not null check (char_length(btrim(label)) between 1 and 120),
  unique (mission_id, position)
);

create table public.mission_daily_step_checks (
  step_id uuid not null references public.mission_daily_steps(id) on delete cascade,
  check_date date not null,
  primary key (step_id, check_date)
);

alter table public.mission_daily_steps enable row level security;
alter table public.mission_daily_step_checks enable row level security;
revoke all on public.mission_daily_steps, public.mission_daily_step_checks from public, anon, authenticated;
grant select, insert on public.mission_daily_steps to authenticated;
grant select, insert, delete on public.mission_daily_step_checks to authenticated;

create policy "Owners can read mission steps" on public.mission_daily_steps
  for select to authenticated using (exists (
    select 1 from public.missions m where m.id = mission_id and m.user_id = (select auth.uid())
  ));

create policy "Owners can add steps to active missions" on public.mission_daily_steps
  for insert to authenticated with check (exists (
    select 1 from public.missions m where m.id = mission_id and m.user_id = (select auth.uid())
      and m.status in ('active', 'in_progress') and nullif(btrim(m.daily_action), '') is not null
  ));

create policy "Owners can read mission step checks" on public.mission_daily_step_checks
  for select to authenticated using (exists (
    select 1 from public.mission_daily_steps s join public.missions m on m.id = s.mission_id
    where s.id = step_id and m.user_id = (select auth.uid())
  ));

create policy "Owners can change checks on unfinished mission days" on public.mission_daily_step_checks
  for all to authenticated using (exists (
    select 1 from public.mission_daily_steps s join public.missions m on m.id = s.mission_id
    where s.id = step_id and m.user_id = (select auth.uid()) and m.status in ('active', 'in_progress')
      and not (coalesce(m.completed_dates, '[]'::jsonb) ? check_date::text)
      and case when jsonb_typeof(m.week_days) = 'array' and m.week_days <> '[]'::jsonb then
        m.week_days ? (array['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'])[extract(dow from check_date)::integer + 1]
        else true end
  ));

create function public.create_mission_with_daily_steps(p_mission jsonb, p_steps text[])
returns setof public.missions
language plpgsql
security invoker
set search_path = ''
as $$
declare
  requested public.missions;
  saved public.missions;
begin
  requested := jsonb_populate_record(null::public.missions, p_mission);
  if (select auth.uid()) is null or requested.user_id is distinct from (select auth.uid()) then
    raise exception 'Invalid mission owner' using errcode = '42501';
  end if;
  if coalesce(cardinality(p_steps), 0) not between 1 and 20
    or nullif(btrim(requested.daily_action), '') is null then
    raise exception 'Invalid mission steps' using errcode = '22023';
  end if;

  insert into public.missions (
    id, user_id, name, description, type, attribute, difficulty, xp_reward,
    daily_action, daily_time, week_days, deadline, status, progress, completed_dates, created_at
  ) values (
    requested.id, requested.user_id, requested.name, requested.description, requested.type,
    requested.attribute, requested.difficulty, requested.xp_reward, requested.daily_action,
    requested.daily_time, requested.week_days, requested.deadline, 'active', 0, '[]'::jsonb, requested.created_at
  ) on conflict (id) do nothing returning * into saved;

  if found then
    insert into public.mission_daily_steps (mission_id, position, label)
    select saved.id, step.position::integer, btrim(step.label)
    from unnest(p_steps) with ordinality as step(label, position);
  else
    select * into strict saved from public.missions where id = requested.id and user_id = requested.user_id;
  end if;

  return next saved;
end;
$$;

revoke all on function public.create_mission_with_daily_steps(jsonb, text[]) from public, anon, authenticated;
grant execute on function public.create_mission_with_daily_steps(jsonb, text[]) to authenticated;

commit;
