begin;

create table public.mission_daily_orders (
  user_id uuid primary key references auth.users(id) on delete cascade,
  mission_ids uuid[] not null default '{}'
);

alter table public.mission_daily_orders enable row level security;
revoke all on public.mission_daily_orders from public, anon, authenticated;
grant select, insert, update on public.mission_daily_orders to authenticated;
create policy "Users read their mission order" on public.mission_daily_orders
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Users insert their mission order" on public.mission_daily_orders
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users update their mission order" on public.mission_daily_orders
  for update to authenticated using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

commit;
