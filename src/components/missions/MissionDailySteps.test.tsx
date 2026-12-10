import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Mission } from '@/types/game';
import { MissionDailySteps } from './MissionDailySteps';

const marks = vi.hoisted(() => new Set<string>());
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'user' } }) }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  rpc: (name: string, { p_day, p_checked }: { p_day: string; p_checked?: boolean }) => {
    if (name === 'set_mission_daily_step_check') {
      if (p_checked) marks.add(p_day);
      else marks.delete(p_day);
      return Promise.resolve({ error: null });
    }
    return { abortSignal: async () => ({
      data: [{ id: 'step', label: 'Revisar palavras', checked: marks.has(p_day) }], error: null,
    }) };
  },
} }));

const mission: Mission = {
  id: 'mission', name: 'Estudar', description: '', type: 'main', attribute: 'mental',
  status: 'active', progress: 0, difficulty: 3, xpReward: 20, dailyAction: 'Estudar inglês',
  weekDays: ['dom', 'seg'], deadline: '2026-12-20',
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 6, 12));
  marks.clear();
});
afterEach(() => { cleanup(); vi.useRealTimers(); });

function open(value: Mission, onComplete = vi.fn(async () => true)) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0 } } });
  return render(<MissionDailySteps mission={value} pendingCompletion={false} onComplete={onComplete} />, {
    wrapper: ({ children }: { children: ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>,
  });
}

it('keeps confirmed marks after reopening and starts the next scheduled day unchecked', async () => {
  const complete = vi.fn(async () => true);
  const first = open(mission, complete);
  const checkbox = await screen.findByRole('checkbox', { name: 'Revisar palavras' });
  expect(screen.getByText('Etapas concluídas (0 de 1)')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Revisar palavras'));
  await waitFor(() => expect(checkbox).toBeChecked());
  expect(screen.getByText('Etapas concluídas (1 de 1)')).toBeInTheDocument();
  expect(complete).not.toHaveBeenCalled();
  first.unmount();

  const reopened = open(mission, complete);
  expect(await screen.findByRole('checkbox')).toBeChecked();
  fireEvent.click(screen.getByRole('checkbox'));
  await waitFor(() => expect(screen.getByRole('checkbox')).not.toBeChecked());
  fireEvent.click(screen.getByRole('checkbox'));
  await waitFor(() => expect(screen.getByRole('checkbox')).toBeChecked());
  reopened.unmount();

  vi.setSystemTime(new Date(2026, 11, 7, 12));
  open(mission, complete);
  expect(await screen.findByRole('checkbox')).not.toBeChecked();
  fireEvent.click(screen.getByRole('button', { name: 'Concluir ação diária' }));
  expect(complete).toHaveBeenCalledOnce();
});

it('shows steps in read-only mode after the action has been completed', async () => {
  marks.add('2026-12-06');
  open({ ...mission, completedDates: ['2026-12-06'] });
  const checkbox = await screen.findByRole('checkbox');
  expect(checkbox).toBeChecked();
  expect(checkbox).toBeDisabled();
  expect(screen.queryByRole('button', { name: 'Concluir ação diária' })).not.toBeInTheDocument();
});
