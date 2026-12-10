import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Mission } from '@/types/game';
import { DailyMissionOrder } from './DailyMissionOrder';

const mocks = vi.hoisted(() => ({ read: vi.fn(), save: vi.fn() }));
vi.mock('./DailyMissionRow', () => ({ DailyMissionRow: ({ mission }: { mission: Mission }) => <div>{mission.name}</div> }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { from: () => ({
  select: () => ({ eq: (_column: string, user: string) => ({ abortSignal: () => ({ maybeSingle: () => mocks.read(user) }) }) }),
  upsert: (value: unknown) => mocks.save(value),
}) } }));

const missions: Mission[] = ['A', 'B', 'C'].map(name => ({
  id: name, name, description: '', type: 'main', attribute: 'mental', status: 'active', progress: 0, difficulty: 3, xpReward: 20,
}));

beforeEach(() => { mocks.read.mockReset().mockResolvedValue({ data: null, error: null }); mocks.save.mockReset().mockResolvedValue({ error: null }); });
afterEach(cleanup);

function show(userId = 'user', items = missions) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={client}><DailyMissionOrder key={userId} userId={userId} missions={items} pending={false} reordering
    onComplete={async () => true} expandedMissionId={null} onToggle={() => {}} /></QueryClientProvider>);
}

function names() {
  return within(screen.getByRole('list', { name: 'Ordenar missões diárias' })).getAllByRole('listitem').map(item => item.textContent);
}

it('loads an account order and saves a reordered list to the database', async () => {
  mocks.read.mockResolvedValue({ data: { mission_ids: ['A', 'C', 'B'] }, error: null });
  show();
  await waitFor(() => expect(names()).toEqual(['A', 'C', 'B']));
  fireEvent.click(screen.getByRole('button', { name: 'Subir missão B' }));
  await waitFor(() => expect(mocks.save).toHaveBeenCalledWith({ user_id: 'user', mission_ids: ['A', 'B', 'C'] }));
  expect(mocks.read).toHaveBeenCalledWith('user');
});

it('keeps the positions of missions absent today', async () => {
  mocks.read.mockResolvedValue({ data: { mission_ids: ['A', 'B', 'C'] }, error: null });
  show('user', [missions[0], missions[2]]);
  await waitFor(() => expect(screen.getByRole('button', { name: 'Subir missão C' })).toBeEnabled());
  fireEvent.click(screen.getByRole('button', { name: 'Subir missão C' }));
  await waitFor(() => expect(mocks.save).toHaveBeenCalledWith({ user_id: 'user', mission_ids: ['C', 'B', 'A'] }));
});

it('does not allow reordering if loading fails and allows retry', async () => {
  mocks.read.mockResolvedValueOnce({ data: null, error: new Error('offline') }).mockResolvedValue({ data: null, error: null });
  show();
  expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar');
  expect(screen.getByRole('button', { name: 'Subir missão C' })).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
  await waitFor(() => expect(screen.getByRole('button', { name: 'Subir missão C' })).toBeEnabled());
});

it('restores the confirmed order after a failed save', async () => {
  mocks.save.mockResolvedValue({ error: new Error('offline') });
  show();
  await waitFor(() => expect(screen.getByRole('button', { name: 'Subir missão C' })).toBeEnabled());
  fireEvent.click(screen.getByRole('button', { name: 'Subir missão C' }));
  await waitFor(() => expect(mocks.save).toHaveBeenCalled());
  await waitFor(() => expect(names()).toEqual(['A', 'B', 'C']));
});
