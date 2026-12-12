// Run against disposable PGlite: node scripts/diagnostics/test-mission-daily-order.mjs <pglite/dist/index.js>
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

if (!process.argv[2]) throw new Error('Provide the PGlite module path.');
const { PGlite } = await import(pathToFileURL(process.argv[2]).href);
const db = new PGlite();
const first = '00000000-0000-0000-0000-000000000001';
const second = '00000000-0000-0000-0000-000000000002';
const mission = '00000000-0000-0000-0000-000000000003';
try {
  await db.exec(`create role anon; create role authenticated; create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
    grant usage on schema auth to authenticated;
    grant execute on function auth.uid() to authenticated;`);
  await db.query('insert into auth.users values ($1), ($2)', [first, second]);
  await db.exec(await readFile(new URL('../../supabase/migrations/20261208221430_mission_daily_order.sql', import.meta.url), 'utf8'));
  await db.exec('set role authenticated');
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [first]);
  await db.query('insert into public.mission_daily_orders values ($1, array[$2]::uuid[])', [first, mission]);
  await db.query('insert into public.mission_daily_orders values ($1, array[]::uuid[]) on conflict (user_id) do update set mission_ids = excluded.mission_ids', [first]);
  assert.deepEqual((await db.query('select mission_ids from public.mission_daily_orders')).rows[0].mission_ids, []);
  await assert.rejects(db.query('insert into public.mission_daily_orders values ($1, array[]::uuid[])', [second]));
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [second]);
  assert.equal((await db.query('select * from public.mission_daily_orders')).rows.length, 0);
  assert.equal((await db.query('update public.mission_daily_orders set mission_ids = array[]::uuid[] returning user_id')).rows.length, 0);
  await db.exec('reset role; set role anon');
  await assert.rejects(db.query('select * from public.mission_daily_orders'));
  await db.exec('reset role');
  await db.query('delete from auth.users where id = $1', [first]);
  assert.equal((await db.query('select * from public.mission_daily_orders')).rows.length, 0);
  console.log('PASS: upsert, RLS isolation, anonymous denial and account deletion');
} finally {
  await db.close();
}
