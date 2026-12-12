import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import type { BattleDay, BossBattle } from '@/contexts/BossContext';
import BossDetail from '@/pages/BossDetail';
import type { Boss } from '@/types/boss';

const boss: Boss = {
  id: 'boss-nargul', name: 'Nargul', class: 'Guardião', vice: 'Procrastinação',
  difficulty: 'rare', attributeArea: 'Mental', defeated: false, xpReward: 600,
};
const customBoss = { ...boss, id: 'boss-custom-sentinela', name: 'Sentinela' };
const past: BattleDay = { day: 1, status: 'success', action: 'Rever a meta' };
const today: BattleDay = { day: 2, status: 'pending', action: 'Planejar o dia' };
const future: BattleDay = { day: 3, status: 'pending', action: 'Acompanhar o plano' };
let battle: BossBattle;
let todayAction: BattleDay | null;
const recordDayAction = vi.fn();
const startBattle = vi.fn();
const abandonBattle = vi.fn();
const deleteBoss = vi.fn();

vi.mock('@/contexts/BossContext', () => ({
  getBattleDayForDate: () => 2,
  getBattleDayDateKey: (_start: string, day: number) => `2026-12-0${day}`,
  getCalendarStartOffset: () => 1,
  useBoss: () => ({
    bosses: [boss, customBoss],
    getBattle: () => battle,
    getProgress: () => 25,
    getTodayBossAction: () => todayAction,
    recordDayAction,
    startBattle,
    abandonBattle,
    deleteBoss,
  }),
}));
vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));

function openDetail(id = boss.id) {
  return render(
    <MemoryRouter initialEntries={[`/bosses/${id}`]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes><Route path="/bosses/:id" element={<BossDetail />} /></Routes>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  const matchMedia = window.matchMedia;
  vi.spyOn(window, 'matchMedia').mockImplementation(query => ({
    ...matchMedia(query),
    matches: query === '(min-width: 768px)',
  }));
  battle = {
    bossId: boss.id, startedAt: '2026-12-01T12:00:00Z', durationDays: 3,
    status: 'active', currentDay: 2, wins: 0, losses: 0, days: [past, today, future],
  };
  todayAction = today;
  vi.clearAllMocks();
  recordDayAction.mockResolvedValue(true);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it('registra o dia elegível pelo atalho e anuncia a vida do chefão', async () => {
  openDetail();
  expect(screen.getByRole('progressbar', { name: 'Vida do chefão' })).toHaveAttribute('aria-valuenow', '75');
  fireEvent.click(screen.getByRole('button', { name: 'Registrar ação de hoje' }));
  const dialog = screen.getByRole('dialog', { name: 'Dia 2' });
  expect(within(dialog).getByText('Planejar o dia')).toBeVisible();
  fireEvent.click(within(dialog).getByRole('button', { name: 'Concluir ação' }));
  expect(recordDayAction).toHaveBeenCalledExactlyOnceWith(boss.id, 2, true);
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

it('consulta o histórico sem registrar e devolve o foco ao dia selecionado', async () => {
  openDetail();
  expect(screen.getByRole('button', { name: /Dia 3,.*pendente/ })).toBeDisabled();
  const recorded = screen.getByRole('button', { name: /Dia 1,.*concluída/ });
  fireEvent.click(recorded);
  const dialog = screen.getByRole('dialog', { name: 'Dia 1' });
  expect(within(dialog).getByText('Rever a meta')).toBeVisible();
  expect(within(dialog).queryByRole('button', { name: 'Registrar falha' })).not.toBeInTheDocument();
  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(recorded).toHaveFocus());
  expect(recordDayAction).not.toHaveBeenCalled();
});

it('preserva o diálogo se o registro falhar e permite tentar de novo', async () => {
  recordDayAction.mockResolvedValueOnce(false);
  openDetail();
  fireEvent.click(screen.getByRole('button', { name: 'Registrar ação de hoje' }));
  const dialog = screen.getByRole('dialog', { name: 'Dia 2' });
  const reportFailure = within(dialog).getByRole('button', { name: 'Registrar falha' });
  fireEvent.click(reportFailure);
  await waitFor(() => expect(reportFailure).toBeEnabled());
  expect(dialog).toBeVisible();
  fireEvent.click(reportFailure);
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(recordDayAction).toHaveBeenCalledTimes(2);
  expect(recordDayAction).toHaveBeenLastCalledWith(boss.id, 2, false);
});

it('oferece exclusão só para personalizado e solicita confirmação', () => {
  const preset = openDetail();
  expect(screen.queryByRole('button', { name: 'Excluir chefão' })).not.toBeInTheDocument();
  preset.unmount();

  openDetail(customBoss.id);
  fireEvent.click(screen.getByRole('button', { name: 'Excluir chefão' }));
  const confirmation = screen.getByRole('alertdialog', { name: 'Excluir chefão?' });
  fireEvent.click(within(confirmation).getByRole('button', { name: 'Cancelar' }));
  expect(deleteBoss).not.toHaveBeenCalled();
});

it('fecha a confirmação de início e chama a ação existente só ao confirmar', async () => {
  battle = { ...battle, status: 'idle', days: [] };
  todayAction = null;
  openDetail();
  fireEvent.click(screen.getByRole('button', { name: 'Entrar em batalha' }));
  const dialog = screen.getByRole('dialog', { name: 'Preparar-se para a batalha' });
  expect(startBattle).not.toHaveBeenCalled();
  fireEvent.click(within(dialog).getByRole('button', { name: 'Iniciar batalha' }));
  expect(startBattle).toHaveBeenCalledExactlyOnceWith(boss.id);
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

it.each([
  { status: 'idle', action: 'Entrar em batalha' },
  { status: 'lost', action: 'Tentar novamente' },
  { status: 'won', action: 'Lutar novamente' },
] as const)('coloca o Bestiário ao lado de "$action" no cabeçalho', ({ status, action }) => {
  battle = { ...battle, status };
  todayAction = null;
  openDetail();

  const detailHeader = screen.getByRole('heading', { level: 1, name: boss.name }).closest('header');
  if (!detailHeader) throw new Error('Cabeçalho do detalhe indisponível');
  const header = within(detailHeader);
  const bestiary = header.getByRole('button', { name: 'Consultar bestiário' });
  const start = header.getByRole('button', { name: action });
  expect(bestiary.nextElementSibling).toBe(start);
  expect(screen.getAllByRole('button', { name: 'Consultar bestiário' })).toHaveLength(1);

  fireEvent.click(bestiary);
  expect(within(screen.getByRole('dialog', { name: 'Nargul' })).getByText('Regras da batalha')).toBeVisible();
  expect(startBattle).not.toHaveBeenCalled();
});
