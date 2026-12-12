import { useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Mission } from '@/types/game';
import MissionDetail from './MissionDetail';
import Missions from './Missions';

const mocks = vi.hoisted(() => ({
  game: vi.fn(),
  steps: vi.fn(),
  complete: vi.fn(),
  remove: vi.fn(),
}));

vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));
vi.mock('@/components/missions/CreateMissionDialog', () => ({
  CreateMissionDialog: ({ customTrigger }: { customTrigger: ReactNode }) => customTrigger,
}));
vi.mock('@/contexts/GameContext', () => ({ useGame: mocks.game }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'user' } }) }));
vi.mock('@/integrations/supabase/client', () => ({
  supabase: { rpc: () => ({ abortSignal: mocks.steps }) },
}));

const mission: Mission = {
  id: 'study', name: 'Aprender inglês', description: 'Melhorar a conversação', type: 'main',
  attribute: 'mental', xpReward: 120, progress: 0, status: 'active', difficulty: 3,
  dailyAction: 'Estudar por 30 minutos', dailyTime: '09:30', weekDays: ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'],
  createdAt: '2026-12-07', deadline: '2026-12-31',
};

function useMockGame() {
  const [missions, setMissions] = useState([mission]);
  return {
    missions,
    missionsLoading: false,
    missionMutationPending: false,
    deleteMission: async (id: string) => {
      mocks.remove(id);
      setMissions(items => items.filter(item => item.id !== id));
      return true;
    },
    completeDailyAction: async (id: string) => {
      mocks.complete(id);
      setMissions(items => items.map(item => item.id === id ? { ...item, completedDates: ['2026-12-07'] } : item));
      return true;
    },
  };
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(2026, 11, 7, 12));
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  mocks.complete.mockReset();
  mocks.remove.mockReset();
  mocks.steps.mockReset().mockResolvedValue({ data: [{ id: 'review', label: 'Revisar palavras', checked: false }], error: null });
  mocks.game.mockImplementation(useMockGame);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.useRealTimers(); });

function open(path: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={client}>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/missions" element={<Missions />} />
          <Route path="/missions/:id" element={<MissionDetail />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

it('opens a full page from the filtered list, completes the action and restores the area filter', async () => {
  const consoleError = vi.spyOn(console, 'error');
  open('/missions');
  fireEvent.click(screen.getByRole('button', { name: 'Mental' }));
  fireEvent.click(screen.getByRole('link', { name: 'Ver missão: Aprender inglês' }));
  expect(screen.getByRole('heading', { level: 1, name: mission.name })).toBeVisible();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByText(mission.dailyAction ?? '')).toBeVisible();
  expect(screen.getAllByRole('heading', { level: 2 }).map(heading => heading.textContent))
    .toEqual(['Detalhes da missão', 'Ação diária', 'Histórico da missão']);
  expect(screen.getByText('Seg, Ter, Qua, Qui, Sex, Sáb, Dom')).toBeVisible();
  expect(screen.getByText('07/12/2026 · Previsto')).toBeInTheDocument();
  const step = await screen.findByRole('checkbox', { name: 'Revisar palavras' });
  const actionTitleRow = screen.getByRole('heading', { name: 'Ação diária' }).parentElement;
  if (!actionTitleRow) throw new Error('Daily action header not rendered');
  expect(within(actionTitleRow).getByText('Etapas concluídas (0 de 1)')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Concluir ação diária' }));
  expect(mocks.complete).toHaveBeenCalledWith(mission.id);
  expect(await screen.findByText('Ação diária concluída hoje.')).toBeVisible();
  expect(screen.getByText('07/12/2026 · Cumprido')).toBeInTheDocument();
  expect(step).toBeDisabled();

  fireEvent.click(screen.getByRole('link', { name: 'Voltar para Missões' }));
  expect(screen.getByRole('heading', { name: 'Missões' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Mental', pressed: true })).toBeVisible();
  expect(consoleError.mock.calls.some(([message]) =>
    typeof message === 'string' && message.includes('Encountered two children with the same key'),
  )).toBe(false);
});

it('supports opening a mission directly and completing an action without checklist steps', async () => {
  mocks.steps.mockResolvedValue({ data: [], error: null });
  open('/missions/study');
  expect(screen.getByRole('heading', { level: 1, name: mission.name })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Concluir ação diária' }));
  expect(await screen.findByText('Ação diária concluída hoje.')).toBeVisible();
  expect(screen.queryByRole('heading', { name: 'Etapas do dia' })).not.toBeInTheDocument();
});

it('asks for confirmation before deleting a mission and keeps it when cancelled', async () => {
  open('/missions?area=mental');
  const remove = screen.getByRole('button', { name: `Excluir missão: ${mission.name}` });
  fireEvent.click(remove);
  const dialog = screen.getByRole('alertdialog', { name: 'Excluir missão?' });
  expect(dialog).toHaveAccessibleDescription(`A missão “${mission.name}” será excluída permanentemente.`);
  expect(mocks.remove).not.toHaveBeenCalled();

  const cancel = within(dialog).getByRole('button', { name: 'Cancelar' });
  expect(cancel).toHaveFocus();
  fireEvent.click(cancel);
  expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
  expect(mocks.remove).not.toHaveBeenCalled();

  fireEvent.click(remove);
  fireEvent.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Excluir' }));
  expect(mocks.remove).toHaveBeenCalledExactlyOnceWith(mission.id);
  expect(await screen.findByText('Você ainda não tem missões')).toBeVisible();
});

it('distinguishes loading from a mission that is unavailable', () => {
  mocks.game.mockReturnValue({ missions: [], missionsLoading: true });
  open('/missions/unknown');
  expect(screen.getByRole('status')).toHaveTextContent('Carregando missão');
  cleanup();
  mocks.game.mockReturnValue({ missions: [], missionsLoading: false });
  open('/missions/unknown');
  expect(screen.getByRole('heading', { name: 'Missão não encontrada' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Voltar para Missões' })).toHaveAttribute('href', '/missions');
});

it('keeps a filtered list separate from loading and refresh errors', () => {
  const refreshMissions = vi.fn();
  mocks.game.mockReturnValue({ missions: [], missionsLoading: true, refreshMissions });
  open('/missions?area=mental');
  expect(screen.getByRole('status')).toHaveTextContent('Carregando missões');
  expect(screen.queryByText('Nenhuma missão neste recorte')).not.toBeInTheDocument();

  cleanup();
  mocks.game.mockReturnValue({ missions: [mission], missionsLoading: false, missionsError: 'Erro', refreshMissions });
  open('/missions?area=mental');
  expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível carregar as missões');
  expect(screen.getByRole('tab', { name: 'Ativas 1', selected: true })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Ver missão: Aprender inglês' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
  expect(refreshMissions).toHaveBeenCalledOnce();

  fireEvent.mouseDown(screen.getByRole('tab', { name: 'Concluídas 0' }), { button: 0 });
  expect(screen.queryByRole('link', { name: 'Ver missão: Aprender inglês' })).not.toBeInTheDocument();
  expect(screen.queryByText('Nenhuma missão neste recorte')).not.toBeInTheDocument();
});

it('shows completed and missed dates in their months without marking days off or future dates as missed', () => {
  mocks.game.mockReturnValue({ missions: [{
    ...mission,
    createdAt: '2026-11-30',
    deadline: '2026-12-14',
    weekDays: ['seg', 'qui'],
    completedDates: ['2026-11-30'],
  }], missionsLoading: false });
  open('/missions/study');

  expect(screen.getByRole('table', { name: /histórico da missão dezembro de 2026/i })).toBeVisible();
  expect(screen.getByText('03/12/2026 · Não cumprido')).toBeInTheDocument();
  expect(screen.getByText('06/12/2026 · Sem ação prevista')).toBeInTheDocument();
  expect(screen.getByText('07/12/2026 · Previsto')).toBeInTheDocument();
  expect(screen.getByText('14/12/2026 · Previsto')).toBeInTheDocument();
  expect(screen.getByText('17/12/2026 · Sem ação prevista')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Próximo mês' })).toBeDisabled();
  expect(screen.getByText(/conclua pelo menos 70%/i)).toBeVisible();

  fireEvent.click(screen.getByRole('button', { name: 'Mês anterior' }));
  expect(screen.getByRole('table', { name: /histórico da missão novembro de 2026/i })).toBeVisible();
  expect(screen.getByText('30/11/2026 · Cumprido')).toBeInTheDocument();
  expect(screen.getByText('26/11/2026 · Sem ação prevista')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Mês anterior' })).toBeDisabled();
});
