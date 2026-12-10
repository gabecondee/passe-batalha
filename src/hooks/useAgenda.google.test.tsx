import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { webcrypto } from 'node:crypto';
import { useAgenda } from './useAgenda';
import type { AgendaEvent } from '@/types/agenda';

const mocks = vi.hoisted(() => ({ user: { id: 'user-1' }, rows: [] as Record<string, unknown>[], fail: false, writes: 0, google: [] as AgendaEvent[] }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: mocks.user }) }));
vi.mock('@/contexts/GameContext', () => ({ useGame: () => ({}) }));
vi.mock('@/lib/workoutStorage', () => ({ useTraining: () => ({ plan: null }) }));
vi.mock('@/hooks/useGoogleCalendar', () => ({ useGoogleCalendar: () => ({ googleEvents: mocks.google }) }));
vi.mock('sonner', () => ({ toast: { error: vi.fn() } }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: (table: string) => {
  let update: Record<string, unknown> | undefined;
  let id: unknown;
  const query = {
    select() { return this; }, in() { return this; }, order() { return this; },
    eq(key: string, value: unknown) { if (key === 'id') id = value; return this; },
    update(value: Record<string, unknown>) { update = value; return this; },
    upsert(value: Record<string, unknown>) {
      mocks.writes++;
      if (!mocks.fail) mocks.rows = [...mocks.rows.filter(row => row.id !== value.id), { ...value, created_at: '2026-01-01' }];
      return Promise.resolve({ error: mocks.fail ? new Error('offline') : null });
    },
    then(resolve: (value: unknown) => unknown) {
      if (update) {
        mocks.writes++;
        if (!mocks.fail) mocks.rows = mocks.rows.map(row => row.id === id ? { ...row, ...update } : row);
      }
      return Promise.resolve({ data: table === 'agenda_events' ? mocks.rows : [], error: update && mocks.fail ? new Error('offline') : null }).then(resolve);
    },
  };
  return query;
} } }));

beforeEach(() => {
  vi.stubGlobal('crypto', webcrypto);
  mocks.rows = []; mocks.fail = false; mocks.writes = 0;
  mocks.google = [{ id: 'google-event-1', googleCalendarId: 'event-1', name: 'Consulta', category: 'health', date: '2026-12-10', recurrence: 'none', source: 'google', completed: false, createdAt: '' }];
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('Google event completion', () => {
  it('saves, restores and unchecks the event while displaying current Google details', async () => {
    const first = renderHook(() => useAgenda());
    await act(async () => { await first.result.current.toggleComplete('google-event-1'); });
    expect(mocks.rows).toHaveLength(1);
    expect(first.result.current.events[0].completed).toBe(true);
    first.unmount();
    mocks.google = [{ ...mocks.google[0], name: 'Consulta atualizada' }];
    const second = renderHook(() => useAgenda());
    await waitFor(() => expect(second.result.current.events).toHaveLength(1));
    await waitFor(() => expect(second.result.current.events[0].completed).toBe(true));
    expect(second.result.current.events[0].name).toBe('Consulta atualizada');
    await act(async () => { await second.result.current.toggleComplete(second.result.current.events[0].id); });
    expect(second.result.current.events[0].completed).toBe(false);
    expect(mocks.rows[0].status).toBe('pending');
  });

  it('does not mark an event if saving fails', async () => {
    mocks.fail = true;
    const { result } = renderHook(() => useAgenda());
    await act(async () => { await result.current.toggleComplete('google-event-1'); });
    expect(result.current.events[0].completed).toBe(false);
    expect(mocks.rows).toHaveLength(0);
  });

  it('uses the same record for repeated initial saves from separate instances', async () => {
    const first = renderHook(() => useAgenda());
    const second = renderHook(() => useAgenda());
    await act(async () => { await Promise.all([first.result.current.toggleComplete('google-event-1'), second.result.current.toggleComplete('google-event-1')]); });
    expect(mocks.rows).toHaveLength(1);
    expect(mocks.writes).toBe(2);
  });
});
