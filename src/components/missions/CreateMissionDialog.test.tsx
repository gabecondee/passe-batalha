import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { CreateMissionDialog } from './CreateMissionDialog';
import type { Mission } from '@/types/game';

vi.mock('@/contexts/GameContext', () => ({
  useGame: () => ({ missions: [], missionsLoading: false, missionsError: null, missionMutationPending: false }),
}));
vi.mock('@/services/missionPersistence', () => ({
  MISSION_STEP_LABEL_LIMIT: 120, MISSION_STEP_LIMIT: 20,
  loadEditableMissionSteps: async () => ['Revisar 10 palavras', 'Ver uma aula'],
}));
vi.mock('@/components/ui/calendar', () => ({
  Calendar: ({ onSelect }: { onSelect: (date: Date) => void }) => (
    <button type="button" onClick={() => onSelect(new Date(2026, 11, 20))}>20 de dezembro</button>
  ),
}));

if (!HTMLElement.prototype.scrollIntoView) {
  Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', { configurable: true, value: vi.fn() });
}

afterEach(() => { cleanup(); vi.useRealTimers(); });

it('prefills the edit form and saves a renamed, removed and added step', async () => {
  const mission: Mission = {
    id: 'mission', name: 'Estudar', description: 'Aprender inglês', type: 'main', attribute: 'mental',
    status: 'active', progress: 20, difficulty: 3, xpReward: 100, dailyAction: 'Revisar', dailyTime: '08:15',
  };
  const save = vi.fn(async () => true);
  render(<CreateMissionDialog edit={{ mission, onSave: save }} customTrigger={<button>Editar</button>} />);
  fireEvent.click(screen.getByRole('button', { name: 'Editar' }));
  expect(screen.getByRole('dialog', { name: 'Editar missão' })).toBeInTheDocument();
  expect(screen.getByLabelText('Objetivo')).toHaveValue('Aprender inglês');
  expect(screen.getByLabelText('Ação diária')).toHaveValue('Revisar');
  expect(screen.getByLabelText('Horário (opcional)')).toHaveValue('08:15');
  fireEvent.change(screen.getByLabelText('Ação diária'), { target: { value: 'Praticar' } });
  fireEvent.change(screen.getByLabelText('Horário (opcional)'), { target: { value: '' } });
  fireEvent.click(await screen.findByText('Etapas do dia'));
  expect(screen.getByRole('textbox', { name: 'Etapa 1' })).toHaveValue('Revisar 10 palavras');
  fireEvent.change(screen.getByRole('textbox', { name: 'Etapa 1' }), { target: { value: 'Revisar 15 palavras' } });
  fireEvent.click(screen.getByRole('button', { name: 'Remover etapa 2' }));
  fireEvent.click(screen.getByRole('button', { name: 'Adicionar etapa' }));
  fireEvent.change(screen.getByRole('textbox', { name: 'Etapa 2' }), { target: { value: 'Escrever frases' } });
  fireEvent.click(screen.getByRole('button', { name: 'Salvar alterações' }));
  await waitFor(() => expect(save).toHaveBeenCalledWith(mission, {
    objective: 'Aprender inglês', dailyAction: 'Praticar', dailyTime: '',
    steps: { original: ['Revisar 10 palavras', 'Ver uma aula'], labels: ['Revisar 15 palavras', 'Escrever frases'] },
  }));
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

it('keeps the active-mission indicator when selecting Muito fácil', async () => {
  render(<CreateMissionDialog onCreate={vi.fn()} />);
  fireEvent.click(screen.getByRole('button', { name: 'Criar Nova Missão' }));
  const difficulty = screen.getByRole('combobox', { name: 'Dificuldade' });
  const indicator = screen.getByText('Missões ativas: 0/4');
  fireEvent.keyDown(difficulty, { key: 'Enter' });
  fireEvent.click(await screen.findByRole('option', { name: 'Muito fácil' }));
  await waitFor(() => expect(indicator).toHaveTextContent('Missões ativas: 0 · sem limite'));
  expect(difficulty).toHaveTextContent('Muito fácil');
});

it('submits the compact form with the optional steps and time and a single XP preview', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 6, 12));
  const create = vi.fn(async () => true);
  render(<CreateMissionDialog onCreate={create} defaultAttribute="mental" />);
  fireEvent.click(screen.getByRole('button', { name: 'Criar Nova Missão' }));

  const details = screen.getByText('Etapas do dia').closest('details');
  expect(details).not.toHaveAttribute('open');
  fireEvent.click(screen.getByText('Etapas do dia'));
  expect(details).toHaveAttribute('open');
  fireEvent.click(screen.getByRole('button', { name: 'Adicionar etapa' }));
  fireEvent.change(screen.getByRole('textbox', { name: 'Etapa 1' }), { target: { value: 'Revisar palavras' } });
  fireEvent.change(screen.getByLabelText('Objetivo'), { target: { value: 'Estudar inglês' } });
  fireEvent.change(screen.getByLabelText('Ação diária'), { target: { value: 'Praticar por 30 minutos' } });
  fireEvent.change(screen.getByLabelText('Horário (opcional)'), { target: { value: '08:15' } });
  fireEvent.click(screen.getByRole('button', { name: 'Segunda-feira' }));
  fireEvent.click(screen.getByRole('button', { name: 'Prazo' }));
  fireEvent.click(await screen.findByText('20 de dezembro'));

  expect(screen.getAllByText('40 XP')).toHaveLength(1);
  fireEvent.click(screen.getByRole('button', { name: 'Criar Missão' }));
  await waitFor(() => expect(create).toHaveBeenCalledWith({
    name: 'Estudar inglês', description: 'Estudar inglês', type: 'main', attribute: 'mental',
    difficulty: 3, dailyAction: 'Praticar por 30 minutos', dailyTime: '08:15', dailySteps: ['Revisar palavras'],
    weekDays: ['seg'], deadline: new Date(2026, 11, 20).toISOString(), xpReward: 40,
  }));
});
