import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Mission } from '@/types/game';
import { DailyMissionRow } from './DailyMissionRow';

const mocks = vi.hoisted(() => ({ read: vi.fn(), write: vi.fn() }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'user' } }) }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: { rpc: (name: string, args: unknown) =>
    name === 'read_mission_daily_steps' ? { abortSignal: () => mocks.read(args) } : mocks.write(args) },
}));

const mission: Mission = {
  id: 'study', name: 'Estudar', description: '', type: 'main', attribute: 'mental',
  status: 'active', progress: 0, difficulty: 3, xpReward: 120,
  dailyAction: 'Fazer a sessão de estudo', dailyTime: '19:00',
};

afterEach(cleanup);
beforeEach(() => {
  mocks.read.mockReset().mockResolvedValue({ data: [], error: null });
  mocks.write.mockReset().mockResolvedValue({ error: null });
});

function showRow(value: Mission, pending = false) {
  const complete = vi.fn(async () => true);
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  function Row() {
    const [expanded, setExpanded] = useState(false);
    return <DailyMissionRow mission={value} pending={pending} onComplete={complete}
      expanded={expanded} onToggle={() => setExpanded(previous => !previous)} />;
  }
  render(
    <QueryClientProvider client={queryClient}>
      <Row />
    </QueryClientProvider>,
  );
  return complete;
}

it('shows the mission, daily action, optional time and XP and completes a mission without steps', async () => {
  const complete = showRow(mission);
  expect(screen.getByText(mission.name)).toBeVisible();
  expect(screen.getByText('Fazer a sessão de estudo')).toBeVisible();
  expect(screen.getByText('19:00')).toBeVisible();
  expect(screen.getByText('+20 XP')).toBeVisible();

  const quickComplete = await screen.findByRole('button', { name: 'Concluir ação diária: Estudar' });
  expect(quickComplete).toHaveTextContent('Concluir');
  fireEvent.click(quickComplete);
  expect(complete).toHaveBeenCalledExactlyOnceWith(mission.id);
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

it('keeps the row compact without a time or a distinct daily action and disables completion during a save', async () => {
  const complete = showRow({ ...mission, dailyAction: ' ESTUDAR ', dailyTime: undefined }, true);
  expect(screen.getAllByText(/^estudar$/i)).toHaveLength(1);
  expect(screen.queryByText('Horário:')).not.toBeInTheDocument();
  expect(await screen.findByRole('button', { name: 'Concluir ação diária: Estudar' })).toBeDisabled();

  expect(complete).not.toHaveBeenCalled();
});

it('expands steps on the Home row and completes only after the last check is confirmed', async () => {
  const review = { id: 'review', label: 'Revisar palavras', checked: false };
  const read = { id: 'read', label: 'Ler 10 páginas', checked: false };
  mocks.read.mockResolvedValueOnce({ data: [review, read], error: null })
    .mockResolvedValueOnce({ data: [{ ...review, checked: true }, read], error: null })
    .mockResolvedValue({ data: [{ ...review, checked: true }, { ...read, checked: true }], error: null });
  const complete = showRow(mission);

  const toggle = await screen.findByRole('button', { name: 'Etapas de Estudar: 0 de 2 concluídas' });
  expect(toggle).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('button', { name: /Concluir/ })).not.toBeInTheDocument();
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByText('Ao marcar todas as etapas, a ação de hoje será concluída.')).toBeVisible();
  expect(screen.queryByRole('button', { name: /Concluir/ })).not.toBeInTheDocument();
  const step = screen.getByRole('checkbox', { name: review.label });
  fireEvent.click(step);
  await waitFor(() => expect(mocks.write).toHaveBeenCalledWith(expect.objectContaining({
    p_mission_id: mission.id, p_step_id: review.id, p_checked: true,
  })));
  await waitFor(() => expect(step).toBeChecked());
  expect(toggle).toHaveAccessibleName('Etapas de Estudar: 1 de 2 concluídas');
  expect(screen.getByText('1/2')).toBeVisible();
  expect(screen.getByRole('checkbox', { name: read.label })).not.toBeChecked();
  expect(complete).not.toHaveBeenCalled();

  fireEvent.click(toggle);
  expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  fireEvent.click(toggle);
  expect(screen.getByRole('checkbox', { name: review.label })).toBeChecked();
  const lastStep = screen.getByRole('checkbox', { name: read.label });
  await waitFor(() => expect(lastStep).toBeEnabled());
  fireEvent.click(lastStep);
  await waitFor(() => expect(complete).toHaveBeenCalledExactlyOnceWith(mission.id));
});

it('does not finish when the last check fails to save', async () => {
  const last = { id: 'last', label: 'Revisar palavras', checked: false };
  mocks.read.mockResolvedValue({ data: [last], error: null });
  mocks.write.mockResolvedValue({ error: new Error('Falha ao salvar') });
  const complete = showRow(mission);
  fireEvent.click(await screen.findByRole('button', { name: 'Etapas de Estudar: 0 de 1 concluídas' }));
  fireEvent.click(screen.getByRole('checkbox', { name: last.label }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível salvar a etapa');
  expect(complete).not.toHaveBeenCalled();
});

it('lets the user finish an action that already has all steps checked', async () => {
  mocks.read.mockResolvedValue({ data: [{ id: 'last', label: 'Revisar palavras', checked: true }], error: null });
  const complete = showRow(mission);
  fireEvent.click(await screen.findByRole('button', { name: 'Etapas de Estudar: 1 de 1 concluídas' }));
  expect(complete).not.toHaveBeenCalled();
  fireEvent.click(await screen.findByRole('button', { name: 'Registrar ação de hoje' }));
  await waitFor(() => expect(complete).toHaveBeenCalledExactlyOnceWith(mission.id));
});

it('offers a retry when the checklist cannot be loaded and waits before offering quick completion', async () => {
  mocks.read.mockResolvedValueOnce({ data: null, error: new Error('Indisponível') });
  const complete = showRow(mission);
  const retry = await screen.findByRole('button', { name: 'Recarregar etapas de Estudar' });
  expect(screen.queryByRole('button', { name: /Concluir/ })).not.toBeInTheDocument();
  expect(complete).not.toHaveBeenCalled();
  fireEvent.click(retry);
  expect(await screen.findByRole('button', { name: 'Concluir ação diária: Estudar' })).toBeEnabled();
});
