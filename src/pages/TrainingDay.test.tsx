import type { ReactNode } from 'react';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Exercise } from '@/lib/workoutStorage';
import TrainingDay from './TrainingDay';

const mocks = vi.hoisted(() => ({
  exercises: [] as Exercise[],
  dayMuscles: {},
  isLoading: false,
  activeWorkout: vi.fn(),
  start: vi.fn(),
  log: vi.fn(),
  add: vi.fn(),
  updateActive: vi.fn(),
}));

vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));
vi.mock('@/hooks/useDesktop', () => ({ useDesktop: () => true }));
vi.mock('@/hooks/useTrainingExerciseOrder', () => ({
  applyExerciseOrder: (exercises: Exercise[]) => exercises,
  useTrainingExerciseOrder: () => ({ scope: 'S1', ids: [], ready: false, save: vi.fn() }),
}));
vi.mock('@/lib/workoutStorage', () => ({
  MUSCLES: [{ id: 'chest', name: 'Peito' }],
  useTraining: () => ({
    exercises: mocks.exercises,
    dayMuscles: mocks.dayMuscles,
    isLoading: mocks.isLoading,
    getTodaysWorkout: mocks.activeWorkout,
    startWorkout: mocks.start,
    logWorkout: mocks.log,
    addExercise: mocks.add,
    updateActiveWorkout: mocks.updateActive,
  }),
}));

function renderDay() {
  return render(
    <MemoryRouter initialEntries={['/training/S1']} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes><Route path="/training/:day" element={<TrainingDay />} /></Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.resetAllMocks();
  mocks.exercises = [];
  mocks.isLoading = false;
  mocks.activeWorkout.mockResolvedValue(null);
  mocks.start.mockResolvedValue('workout-id');
  mocks.log.mockResolvedValue(undefined);
});
afterEach(cleanup);

describe('Detalhe do dia de treino', () => {
  it('mostra a criação como ação principal no dia vazio e preserva teclado e valores do formulário', async () => {
    renderDay();
    const trigger = await screen.findByRole('button', { name: 'Adicionar exercício' });
    fireEvent.click(trigger);
    expect(await screen.findByRole('dialog', { name: 'Novo exercício' })).toBeInTheDocument();
    fireEvent.change(screen.getByRole('textbox', { name: 'Nome do exercício' }), { target: { value: ' Remada ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Aumentar Peso inicial (kg)' }));
    fireEvent.click(screen.getByRole('button', { name: 'Salvar exercício' }));
    expect(mocks.add).toHaveBeenCalledWith('S1', { name: 'Remada', weight: 22.5, reps: 10, sets: 3 });
    await waitFor(() => expect(trigger).toHaveFocus());
  });

  it('permite tentar novamente quando a restauração inicial rejeita', async () => {
    mocks.activeWorkout.mockRejectedValueOnce(new Error('Falha na consulta'));
    renderDay();
    expect(screen.getByRole('status')).toHaveTextContent('Carregando treino do dia');
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar o treino do dia');
    fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
    expect(await screen.findByRole('button', { name: 'Adicionar exercício' })).toBeInTheDocument();
  });

  it('conclui a sessão ao marcar a última série e apresenta o resultado', async () => {
    mocks.exercises = [{ id: 'exercise-1', name: 'Remada', day_of_week: 'S1', sets: [{ reps: 10, weight: 20, done: false }] }];
    renderDay();
    fireEvent.click(await screen.findByRole('button', { name: 'Iniciar treino' }));
    expect(await screen.findByRole('button', { name: 'Encerrar treino' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Remada/ }));
    const mark = screen.getByRole('button', { name: 'Marcar série' });
    expect(mark).toBeEnabled();
    fireEvent.click(mark);
    expect(await screen.findByRole('dialog', { name: 'Treino concluído' })).toBeInTheDocument();
    expect(mocks.log).toHaveBeenCalledWith('success', 'S1', expect.objectContaining({
      summary: { exercises_done: 1, exercises_total: 1, sets_done: 1, sets_total: 1 },
    }), 'workout-id');
  });
});
