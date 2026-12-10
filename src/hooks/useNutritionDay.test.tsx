import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { useNutritionDay } from './useNutritionDay';
const mocks = vi.hoisted(() => ({ rpc: vi.fn(), emit: vi.fn(), toast: vi.fn(), user: { id: 'first' } }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: mocks.user }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { rpc: mocks.rpc } }));
vi.mock('@/lib/eventBus', () => ({ emit: mocks.emit, useBusEvent: vi.fn() }));
vi.mock('sonner', () => ({ toast: { error: mocks.toast } }));
const day = { day: '2026-12-09', meals: [{ id: 'meal', name: 'Almoço', time: '12:00', kcal: 500, carbs: 50, protein: 30, fat: 20 }], completed: [], water: [] };
beforeEach(() => { vi.clearAllMocks(); mocks.user = { id: 'first' }; mocks.rpc.mockResolvedValue({ data: { day, awarded: false }, error: null }); });
it('only shows the reward and refreshes XP after a confirmed full-day award', async () => {
  const { result } = renderHook(() => useNutritionDay());
  await waitFor(() => expect(result.current.day).toEqual(day));
  mocks.rpc.mockResolvedValue({ data: { day: { ...day, completed: ['meal'] }, awarded: true }, error: null });
  await act(() => result.current.checkMeal('meal', true));
  expect(result.current.reward).toBe(true);
  expect(result.current.day?.completed).toEqual(['meal']);
  expect(mocks.emit).toHaveBeenCalledWith({ type: 'xp:refresh' });
});
it('keeps confirmed consumption and does not award XP after a failed save', async () => {
  const { result } = renderHook(() => useNutritionDay());
  await waitFor(() => expect(result.current.day).toEqual(day));
  mocks.rpc.mockResolvedValue({ data: null, error: new Error('offline') });
  await act(() => result.current.checkMeal('meal', true));
  expect(result.current.day?.completed).toEqual([]);
  expect(result.current.reward).toBe(false);
  expect(mocks.emit).not.toHaveBeenCalled();
  expect(result.current.error).not.toBe('');
});
it('saves the cumulative water selection through one server operation', async () => {
  const { result } = renderHook(() => useNutritionDay());
  await waitFor(() => expect(result.current.day).toEqual(day));
  mocks.rpc.mockResolvedValue({ data: { day: { ...day, water: [0, 1, 2, 3] }, awarded: false }, error: null });
  await act(() => result.current.checkWater(3, true));
  expect(mocks.rpc).toHaveBeenLastCalledWith('update_nutrition_day', {
    p_action: 'water_range', p_meal: undefined, p_slot: 3, p_checked: true,
  });
  expect(result.current.day?.water).toEqual([0, 1, 2, 3]);
  expect(result.current.reward).toBe(false);
});
it('does not expose the previous account snapshot while the next account loads', async () => {
  const { result, rerender } = renderHook(() => useNutritionDay());
  await waitFor(() => expect(result.current.day).toEqual(day));
  mocks.rpc.mockReturnValue(new Promise(() => {}));
  mocks.user = { id: 'second' }; rerender();
  expect(result.current.day).toBeUndefined();
});
