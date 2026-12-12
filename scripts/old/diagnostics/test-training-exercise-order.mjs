// node scripts/diagnostics/test-training-exercise-order.mjs <pglite/dist/index.js>
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

if (!process.argv[2]) throw new Error('Provide the local PGlite module path.');
const { PGlite } = await import(pathToFileURL(process.argv[2]).href);
const db = new PGlite();
const first = '00000000-0000-0000-0000-000000000001';
const second = '00000000-0000-0000-0000-000000000002';
const exercise = '00000000-0000-0000-0000-000000000003';
const readOrders = () => db.query('select day_of_week, exercise_ids from public.training_exercise_orders order by day_of_week');
const setUser = id => db.query("select set_config('request.jwt.claim.sub', $1, false)", [id]);
const save = (id, day, ids) => db.query(`
  insert into public.training_exercise_orders (user_id, day_of_week, exercise_ids)
  values ($1, $2, $3::uuid[])
  on conflict (user_id, day_of_week) do update set exercise_ids = excluded.exercise_ids
`, [id, day, ids]);

try {
  await db.exec(`
    create role anon; create role authenticated; create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth to authenticated;
    create table public.exercises (id uuid primary key default gen_random_uuid(), name text, created_at timestamptz default now());
    insert into public.exercises (name, created_at) values ('First', '2026-01-01'), ('Second', '2026-01-02');
  `);
  await db.query('insert into auth.users values ($1), ($2)', [first, second]);
  const legacyList = () => db.query('select * from public.exercises order by created_at');
  const legacyRows = (await legacyList()).rows;
  await db.exec(await readFile(new URL('../../supabase/migrations/20261209215320_training_exercise_order.sql', import.meta.url), 'utf8'));
  assert.deepEqual((await legacyList()).rows, legacyRows);
  await db.exec("insert into public.exercises (name) values ('Added by old client')");
  await db.exec('set role authenticated');
  await setUser(first);
  await save(first, 'S1', [exercise]);
  await save(first, 'T', [exercise]);
  await save(first, 'S1', []);
  assert.deepEqual((await readOrders()).rows, [
    { day_of_week: 'S1', exercise_ids: [] },
    { day_of_week: 'T', exercise_ids: [exercise] },
  ]);
  await assert.rejects(save(first, 'invalid', []), { code: '23514' });
  await assert.rejects(save(second, 'S1', []), { code: '42501' });
  await setUser(second);
  assert.deepEqual((await readOrders()).rows, []);
  assert.equal((await db.query("update public.training_exercise_orders set exercise_ids = '{}' returning user_id")).rows.length, 0);
  await db.exec('reset role; set role anon');
  await assert.rejects(readOrders(), { code: '42501' });
  await db.exec('reset role');
  await db.query('delete from auth.users where id = $1', [first]);
  assert.deepEqual((await readOrders()).rows, []);
  console.log('PASS: legacy list and insert, per-day upsert, weekday validation, RLS, account deletion');
} finally {
  await db.close();
}
