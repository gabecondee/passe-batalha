begin;

create table public.user_energy_checkins (
  user_id uuid not null references public.profiles (id) on delete cascade,
  checkin_date date not null,
  energy_level smallint not null check (energy_level between 0 and 10),
  primary key (user_id, checkin_date)
);

alter table public.user_energy_checkins enable row level security;

revoke all on table public.user_energy_checkins from public, anon, authenticated;
grant select, insert on table public.user_energy_checkins to authenticated;
grant update (energy_level) on table public.user_energy_checkins to authenticated;

create policy "Users can read their own energy check-ins"
  on public.user_energy_checkins for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can insert their own energy check-ins"
  on public.user_energy_checkins for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can update their own energy check-ins"
  on public.user_energy_checkins for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create function public.record_energy_checkin(
  p_user_id uuid,
  p_checkin_date date,
  p_energy_level integer
)
returns integer
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if (select auth.uid()) is null or p_user_id is distinct from (select auth.uid()) then
    raise exception 'Invalid check-in owner' using errcode = '42501';
  end if;

  if p_checkin_date is null or p_energy_level is null or p_energy_level not between 0 and 10 then
    raise exception 'Invalid energy check-in' using errcode = '22023';
  end if;

  update public.profiles
  set energy = p_energy_level * 10
  where id = p_user_id;

  if not found then
    raise exception 'Profile unavailable for energy check-in' using errcode = 'P0002';
  end if;

  insert into public.user_energy_checkins (user_id, checkin_date, energy_level)
  values (p_user_id, p_checkin_date, p_energy_level)
  on conflict (user_id, checkin_date) do update
  set energy_level = excluded.energy_level;

  return p_energy_level * 10;
end;
$$;

revoke all on function public.record_energy_checkin(uuid, date, integer) from public, anon, authenticated;
grant execute on function public.record_energy_checkin(uuid, date, integer) to authenticated;

commit;
