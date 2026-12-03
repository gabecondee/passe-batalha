import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useMeals } from './useMeals';

const mocks = vi.hoisted(() => ({ user: { id: 'meal-user' }, read: vi.fn() }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: mocks.user }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: () => ({
  select() { return this; }, eq() { return this; }, order: () => mocks.read(),
}) } }));
beforeEach(() => { mocks.user = { id: 'meal-user' }; vi.clearAllMocks(); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('meal loading lifecycle', () => {
  it('finishes loading after a database error', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.read.mockResolvedValue({ data: null, error: new Error('Offline') });
    const { result } = renderHook(() => useMeals());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(console.error).toHaveBeenCalled();
    expect(result.current.meals).toEqual([]);
  });

  it('handles rejected requests as well as PostgREST error responses', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.read.mockRejectedValue(new Error('Network failure'));
    const { result } = renderHook(() => useMeals());
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(console.error).toHaveBeenCalled();
  });

  it('ignores an old account response after switching users', async () => {
    let resolveOld: (value: unknown) => void = () => { throw new Error('Request not started'); };
    mocks.read.mockReturnValueOnce(new Promise(resolve => { resolveOld = resolve; }));
    mocks.read.mockResolvedValue({ data: [], error: null });
    const { result, rerender } = renderHook(() => useMeals());
    mocks.user = { id: 'another-user' };
    rerender();
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    await act(async () => { resolveOld({ data: [{ id: 'old', name: 'Private meal', foods: [] }], error: null }); });
    expect(result.current.meals).toEqual([]);
  });
});
