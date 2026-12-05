import type { ReactNode } from 'react';
import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { afterEach, expect, it, vi } from 'vitest';
import { useEnergyHistory } from './useEnergyHistory';

const mocks = vi.hoisted(() => ({ read: vi.fn() }));

vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'user-one' } }) }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    from: () => {
      const query = {
        select: () => query,
        eq: () => query,
        lte: () => query,
        order: () => query,
        limit: () => query,
        abortSignal: () => query,
        gte: (column: string, value: string) => mocks.read('gte', column, value),
        gt: (column: string, value: string) => mocks.read('gt', column, value),
      };
      return query;
    },
  },
}));

afterEach(() => {
  cleanup();
  mocks.read.mockReset();
});

it('loads all records even when the API caps a batch below the requested size', async () => {
  const records = [
    { checkin_date: '2026-01-02', energy_level: 0 },
    { checkin_date: '2026-04-02', energy_level: 5 },
    { checkin_date: '2026-10-10', energy_level: 10 },
  ];
  mocks.read
    .mockResolvedValueOnce({ data: records.slice(0, 2), count: 3, error: null })
    .mockResolvedValueOnce({ data: records.slice(2), count: 1, error: null });
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
  const { result } = renderHook(() => useEnergyHistory({ start: '2026-01-01', end: '2026-12-05' }), {
    wrapper: ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>,
  });

  await waitFor(() => expect(result.current.data).toEqual(records));
  expect(mocks.read.mock.calls).toEqual([
    ['gte', 'checkin_date', '2026-01-01'],
    ['gt', 'checkin_date', '2026-04-02'],
  ]);
});
