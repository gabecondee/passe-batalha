import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { applyExerciseOrder, useTrainingExerciseOrder } from '@/hooks/useTrainingExerciseOrder';
import { ExerciseOrder } from './ExerciseOrder';

const { read, upsert, toastError } = vi.hoisted(() => ({
  read: vi.fn(),
  upsert: vi.fn(),
  toastError: vi.fn(),
}));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'owner' } }) }));
vi.mock('sonner', () => ({ toast: { error: toastError } }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    from: () => ({
      select: () => ({ eq: () => ({ eq: () => ({ abortSignal: () => ({ maybeSingle: read }) }) }) }),
      upsert,
    }),
  },
}));

const exercises = [
  { id: 'a', name: 'Supino', sets: [] },
  { id: 'b', name: 'Remada', sets: [] },
  { id: 'c', name: 'Agachamento', sets: [] },
];

function Fixture() {
  const { ids, ready, save } = useTrainingExerciseOrder('S1');
  return <ExerciseOrder exercises={applyExerciseOrder(exercises, ids)}
    ready={ready} save={save} renderExercise={exercise => exercise.name} />;
}

function openWorkout() {
  const cache = new QueryClient();
  return render(<QueryClientProvider client={cache}><Fixture /></QueryClientProvider>);
}

function names() {
  return within(screen.getByRole('list', { name: 'Exercícios do treino' }))
    .getAllByRole('listitem').map(item => item.textContent);
}

beforeEach(() => vi.resetAllMocks());

it('saves a new order per day and restores it on reopening, appending new exercises', async () => {
  read.mockResolvedValueOnce({ data: null, error: null });
  upsert.mockResolvedValue({ error: null });
  const view = openWorkout();
  fireEvent.click(await screen.findByRole('button', { name: 'Reordenar' }));
  fireEvent.click(screen.getByRole('button', { name: 'Subir exercício Remada' }));
  await waitFor(() => expect(screen.getByRole('button', { name: 'Concluir' })).toBeEnabled());
  expect(upsert).toHaveBeenCalledWith({ user_id: 'owner', day_of_week: 'S1', exercise_ids: ['b', 'a', 'c'] },
    { onConflict: 'user_id,day_of_week' });
  view.unmount();

  read.mockResolvedValue({ data: { exercise_ids: ['b', 'deleted', 'a'] }, error: null });
  openWorkout();
  await waitFor(() => expect(names()).toEqual(['Remada', 'Supino', 'Agachamento']));
});

it('restores the previous order if saving fails', async () => {
  read.mockResolvedValue({ data: null, error: null });
  let rejectSave: () => void = () => { throw new Error('Save has not started'); };
  upsert.mockImplementation(() => new Promise((_resolve, reject) => {
    rejectSave = () => reject(new Error('Unavailable'));
  }));
  openWorkout();
  fireEvent.click(await screen.findByRole('button', { name: 'Reordenar' }));
  fireEvent.click(screen.getByRole('button', { name: 'Subir exercício Remada' }));
  expect(names()).toEqual(['Remada', 'Supino', 'Agachamento']);
  expect(screen.getByRole('button', { name: 'Concluir' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Descer exercício Remada' })).toBeDisabled();
  await waitFor(() => expect(upsert).toHaveBeenCalled());
  await act(async () => rejectSave());
  expect(toastError).toHaveBeenCalledOnce();
  expect(names()).toEqual(['Supino', 'Remada', 'Agachamento']);
  expect(screen.getByRole('button', { name: 'Descer exercício Remada' })).toBeEnabled();
});

it('keeps the exercise list usable when the migration is unavailable', async () => {
  read.mockResolvedValue({ data: null, error: { code: 'PGRST205' } });
  openWorkout();
  await waitFor(() => expect(read).toHaveBeenCalled());
  expect(names()).toEqual(['Supino', 'Remada', 'Agachamento']);
  expect(screen.queryByRole('button', { name: 'Reordenar' })).not.toBeInTheDocument();
  expect(upsert).not.toHaveBeenCalled();
});
