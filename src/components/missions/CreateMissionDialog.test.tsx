import { useState } from 'react';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { CreateMissionDialog } from './CreateMissionDialog';
import { MissionSaveDialog } from './MissionSaveDialog';
import type { MissionOperation } from '@/services/missionPersistence';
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
  const trigger = screen.getByRole('button', { name: 'Editar' });
  fireEvent.click(trigger);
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
  await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
});

it('keeps the active-mission indicator when selecting Muito fácil', async () => {
  render(<CreateMissionDialog onCreate={vi.fn()} />);
  fireEvent.click(screen.getByRole('button', { name: 'Criar missão' }));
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
  fireEvent.click(screen.getByRole('button', { name: 'Criar missão' }));

  const optional = screen.getByText('Horário e etapas do dia');
  const details = optional.closest('details');
  expect(details).not.toHaveAttribute('open');
  expect(screen.getByLabelText('Horário (opcional)')).not.toBeVisible();
  expect(screen.getByRole('combobox', { name: 'Dificuldade' }).compareDocumentPosition(optional))
    .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  fireEvent.click(optional);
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
  expect(screen.getByRole('combobox', { name: 'Área' })).toHaveTextContent('Mental');
  fireEvent.click(screen.getByRole('button', { name: 'Criar missão' }));
  await waitFor(() => expect(create).toHaveBeenCalledWith({
    name: 'Estudar inglês', description: 'Estudar inglês', type: 'main', attribute: 'mental',
    difficulty: 3, dailyAction: 'Praticar por 30 minutos', dailyTime: '08:15', dailySteps: ['Revisar palavras'],
    weekDays: ['seg'], deadline: new Date(2026, 11, 20).toISOString(), xpReward: 40,
  }));
});

it('keeps confirmation and retry inside the edit dialog without discarding the draft', async () => {
  const mission: Mission = {
    id: 'mission', name: 'Estudar', description: '', type: 'main', attribute: 'mental',
    status: 'active', progress: 0, difficulty: 3, xpReward: 100,
  };
  let failAttempt: (() => void) | undefined;
  let resolveSave: ((confirmed: boolean) => void) | undefined;
  const retry = vi.fn(() => resolveSave?.(true));

  function TestForm() {
    const [state, setState] = useState<'idle' | 'saving' | 'error'>('idle');
    const operation: MissionOperation = {
      kind: 'edit', id: mission.id, original: mission,
      data: { objective: 'Novo objetivo', dailyAction: '', dailyTime: '' },
    };
    return (
      <>
        <CreateMissionDialog customTrigger={<button>Editar</button>} edit={{ mission, onSave: () => {
          setState('saving');
          failAttempt = () => setState('error');
          return new Promise<boolean>(resolve => {
            resolveSave = confirmed => {
              setState('idle');
              resolve(confirmed);
            };
          });
        } }} />
        <MissionSaveDialog state={{
          operation: state === 'idle' ? null : operation,
          saving: state === 'saving',
          error: state === 'error' ? 'Falha de rede' : null,
          retry,
          dismiss: () => resolveSave?.(false),
        }} />
      </>
    );
  }

  render(<TestForm />);
  const trigger = screen.getByRole('button', { name: 'Editar' });
  fireEvent.click(trigger);
  const dialog = screen.getByRole('dialog', { name: 'Editar missão' });
  const saveButton = within(dialog).getByRole('button', { name: 'Salvar alterações' });
  expect(within(dialog).getByLabelText('Ação diária (opcional)')).not.toBeRequired();
  fireEvent.change(within(dialog).getByLabelText('Objetivo'), { target: { value: 'Novo objetivo' } });
  await waitFor(() => expect(saveButton).toBeEnabled());
  fireEvent.click(saveButton);
  expect(await within(dialog).findByText('Confirmando a gravação…')).toBeVisible();
  expect(screen.getAllByRole('dialog')).toHaveLength(1);

  act(() => failAttempt?.());
  expect(await within(dialog).findByRole('alert')).toHaveTextContent('Não foi possível confirmar a gravação.');
  expect(within(dialog).getByLabelText('Objetivo')).toHaveValue('Novo objetivo');
  expect(screen.getAllByRole('dialog')).toHaveLength(1);
  fireEvent.click(within(dialog).getByRole('button', { name: 'Tentar novamente' }));
  expect(retry).toHaveBeenCalledOnce();
  await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'));
});
