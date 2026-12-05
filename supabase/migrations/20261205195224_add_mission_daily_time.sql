alter table public.missions
  add column daily_time time without time zone,
  add constraint missions_daily_time_valid
    check (daily_time < time '24:00' and extract(second from daily_time) = 0);
