import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useAgenda } from './useAgenda';

const mocks = vi.hoisted(() => ({
  confirm: vi.fn(), user: { id: 'agenda-user' }, success: false,
}));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: mocks.user }) }));
vi.mock('@/contexts/GameContext', () => ({ useGame: () => ({ missions: [] }) }));
vi.mock('@/lib/workoutStorage', () => ({ useTraining: () => ({ plan: null }) }));
vi.mock('@/hooks/useGoogleCalendar', () => ({ useGoogleCalendar: () => ({ googleEvents: [] }) }));
vi.mock('@/services/workoutCompletion', () => ({ confirmWorkout: mocks.confirm }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  from: (table: string) => {
    const query = {
      select() { return this; }, eq() { return this; }, in() { return this; }, order() { return this; },
      then(resolve: (value: unknown) => unknown) {
        return Promise.resolve({ data: table === 'workout_logs' && mocks.success
          ? [{ id: 'saved', date: '2026-12-03', status: 'success', details: { day: 'S1' } }] : [], error: null }).then(resolve);
      },
    };
    return query;
  },
} }));

beforeEach(() => { vi.clearAllMocks(); mocks.success = false; mocks.confirm.mockResolvedValue(undefined); });
afterEach(cleanup);

describe('Agenda workout completion', () => {
  it('persists the parsed workout instead of accessing a shadowed ID before initialization', async () => {
    const { result } = renderHook(() => useAgenda());
    await act(async () => { await result.current.toggleComplete('training-S1-2026-12-03'); });
    expect(mocks.confirm).toHaveBeenCalledWith(expect.objectContaining({ userId: 'agenda-user', date: '2026-12-03', status: 'success', details: expect.objectContaining({ day: 'S1' }) }));
  });

  it('does not submit a second operation while the first is pending', async () => {
    let release: () => void = () => { throw new Error('Operation not started'); };
    mocks.confirm.mockImplementationOnce(() => new Promise<void>(resolve => { release = resolve; }));
    const { result } = renderHook(() => useAgenda());
    await act(async () => {
      const pending = result.current.toggleComplete('training-S1-2026-12-03');
      await result.current.toggleComplete('training-S1-2026-12-03');
      release();
      await pending;
    });
    expect(mocks.confirm).toHaveBeenCalledTimes(1);
  });

  it('reuses the operation ID after a failed request', async () => {
    mocks.confirm.mockRejectedValueOnce(new Error('Offline'));
    const { result } = renderHook(() => useAgenda());
    await act(async () => { await result.current.toggleComplete('training-S1-2026-12-03'); });
    await act(async () => { await result.current.toggleComplete('training-S1-2026-12-03'); });
    expect(mocks.confirm).toHaveBeenCalledTimes(2);
    expect(mocks.confirm.mock.calls[0][0].id).toBe(mocks.confirm.mock.calls[1][0].id);
  });

  it('keeps an already successful workout unchanged', async () => {
    mocks.success = true;
    const { result } = renderHook(() => useAgenda());
    await act(async () => {});
    await act(async () => { await result.current.toggleComplete('training-S1-2026-12-03'); });
    expect(mocks.confirm).not.toHaveBeenCalled();
  });
});
