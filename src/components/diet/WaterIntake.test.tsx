import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { WaterIntake } from './WaterIntake';

vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'water-user' } }) }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    from: () => ({
      start: '',
      select() { return this; },
      eq() { return this; },
      gte(_column: string, start: string) { this.start = start; return this; },
      lt() { return this; },
      abortSignal() {
        const data = [
          { day: '2026-12-09', water: [0, 1, 2] },
          { day: '2026-11-20', water: [] },
        ].filter(row => row.day >= this.start);
        return Promise.resolve({ data, error: null });
      },
    }),
  },
}));
afterEach(cleanup);

it('opens the blue history card and shows daily and monthly totals without changing cup controls', async () => {
  const queryClient = new QueryClient();
  const onCheck = vi.fn();
  render(
    <QueryClientProvider client={queryClient}>
      <WaterIntake day={{ day: '2026-12-10', water: [0], completed: [], meals: [] }} pending={false} onCheck={onCheck} />
    </QueryClientProvider>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'Copo 3, 500 ml' }));
  fireEvent.click(screen.getByRole('button', { name: 'Copo 1, 500 ml' }));
  expect(onCheck.mock.calls).toEqual([[2, true], [0, false]]);

  const card = screen.getByRole('region', { name: 'Ingestão de água dos últimos 7 dias' });
  expect(within(card).getByText('0,5 L hoje')).toBeInTheDocument();
  expect(await within(card).findByText('1 L')).toBeInTheDocument();
  expect(within(card).queryByRole('list')).not.toBeInTheDocument();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  fireEvent.click(within(card).getByRole('button', { name: /Ver histórico/ }));
  const dialog = screen.getByRole('dialog');
  fireEvent.click(await within(dialog).findByRole('button', { name: /9 de dezembro.*1,5 L/ }));
  expect(within(dialog).getByText(/9 de dezembro.* · 1,5 L/)).toBeInTheDocument();
  expect(within(dialog).getByRole('button', { name: /8 de dezembro.*sem registro/ })).toBeInTheDocument();

  fireEvent.click(within(dialog).getByRole('button', { name: '30 dias' }));
  expect(await within(dialog).findByText('0,67 L')).toBeInTheDocument();

  fireEvent.click(within(dialog).getByRole('button', { name: 'Último ano' }));
  expect(await within(dialog).findByRole('button', { name: '12/2026, 1 L' })).toBeInTheDocument();
  expect(within(dialog).getByText('0,67 L')).toBeInTheDocument();
});
