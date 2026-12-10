begin;

create table public.training_exercise_orders (
  user_id uuid not null references auth.users(id) on delete cascade,
  day_of_week text not null check (day_of_week in ('D', 'S1', 'T', 'Q1', 'Q2', 'S2', 'S3')),
  exercise_ids uuid[] not null default '{}',
  primary key (user_id, day_of_week)
);

alter table public.training_exercise_orders enable row level security;
revoke all on public.training_exercise_orders from public, anon, authenticated;
grant select, insert, update on public.training_exercise_orders to authenticated;

create policy "Users read their exercise order" on public.training_exercise_orders
  for select to authenticated using (user_id = (select auth.uid()));
create policy "Users insert their exercise order" on public.training_exercise_orders
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "Users update their exercise order" on public.training_exercise_orders
  for update to authenticated using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

commit;
