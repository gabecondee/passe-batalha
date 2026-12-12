// Isolated PostgreSQL only. node scripts/diagnostics/test-daily-nutrition.mjs <pglite/dist/index.js>
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
const { PGlite } = await import(pathToFileURL(process.argv[2]).href);
const db = new PGlite();
const user = '00000000-0000-0000-0000-000000000001';
const other = '00000000-0000-0000-0000-000000000002';
const first = '00000000-0000-0000-0000-000000000003';
const second = '00000000-0000-0000-0000-000000000004';
const call = async (action = 'read', meal = null, slot = null, checked = true) =>
  (await db.query('select public.update_nutrition_day($1,$2,$3,$4) as result', [action, meal, slot, checked])).rows[0].result;
try {
  await db.exec(`create role anon; create role authenticated; create schema auth;
    create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid $$;
    grant usage on schema auth to authenticated;
    create table profiles(id uuid primary key, xp_physical bigint default 0);
    create table meals(id uuid primary key, user_id uuid, name text, meal_time text);
    create table foods(meal_id uuid, user_id uuid, kcal numeric, carbs numeric, protein numeric, fat numeric);
    create table xp_events(id uuid default gen_random_uuid(),user_id uuid,area text,source_type text,source_id text,
      requested_amount bigint,amount bigint,balance_after bigint,metadata jsonb,unique(user_id,area,source_type,source_id));`);
  const ledger = await readFile(new URL('../../supabase/migrations/20261015_atomic_xp_ledger.sql', import.meta.url), 'utf8');
  await db.exec(ledger.slice(ledger.indexOf('CREATE FUNCTION public.record_xp_event('), ledger.indexOf('-- An opening entry')));
  await db.exec(await readFile(new URL('../../supabase/migrations/20261209220432_daily_nutrition_tracking.sql', import.meta.url), 'utf8'));
  await db.exec(await readFile(new URL('../../supabase/migrations/20261210230706_cumulative_water_selection.sql', import.meta.url), 'utf8'));
  await db.query('insert into auth.users values ($1),($2);', [user, other]);
  await db.query('insert into profiles(id) values ($1),($2)', [user, other]);
  await db.query("insert into meals values ($1,$3,'Breakfast','08:00'),($2,$3,'Lunch','12:00')", [first, second, user]);
  await db.query('insert into foods values ($1,$2,500,50,30,20)', [first, user]);
  await db.exec('set role authenticated');
  await db.query("select set_config('request.jwt.claim.sub',$1,false)", [user]);
  let result = await call(); assert.equal(result.day.meals.length, 2); assert.equal(result.awarded, false);
  result = await call('meal', first); assert.equal(result.awarded, false);
  result = await call('meal', second); assert.equal(result.awarded, true);
  assert.equal((await call('meal', second)).awarded, false);
  await call('meal', first, null, false);
  assert.equal((await call('meal', first)).awarded, false);
  await call('water', null, 0); await call('water', null, 0);
  assert.deepEqual((await call()).day.water, [0]);
  await call('water', null, 0, false); assert.deepEqual((await call()).day.water, []);
  await call('water_range', null, 3);
  assert.deepEqual((await call()).day.water, [0,1,2,3]);
  await call('water_range', null, 3); // Retry must not add volume.
  assert.deepEqual((await call()).day.water, [0,1,2,3]);
  await call('water_range', null, 2, false);
  assert.deepEqual((await call()).day.water, [0,1]);
  await call('water_range', null, 0, false);
  assert.deepEqual((await call()).day.water, []);
  await assert.rejects(call('water_range', null, 200));
  await assert.rejects(call('water', null, -1));
  await assert.rejects(call('meal', other));
  await assert.rejects(db.query("update nutrition_days set water='{1}'"), { code: '42501' });
  await db.query("select set_config('request.jwt.claim.sub',$1,false)", [other]);
  assert.equal((await db.query('select * from nutrition_days')).rows.length, 0);
  assert.equal((await call()).day.meals.length, 0);
  await db.exec('reset role');
  assert.equal((await db.query('select xp_physical from profiles where id=$1',[user])).rows[0].xp_physical, 10);
  await db.exec('update foods set kcal=9999');
  await db.exec('set role authenticated');
  await db.query("select set_config('request.jwt.claim.sub',$1,false)", [user]);
  assert.equal((await call()).day.meals.find(m => m.id === first).kcal, 500);
  await db.exec('reset role; set role anon'); await assert.rejects(call(), { code: '42501' });
  console.log('PASS: daily snapshots, full-day reward, retries, uncheck/recheck, water correction, invalid inputs, RLS and anon');
} finally { await db.close(); }
