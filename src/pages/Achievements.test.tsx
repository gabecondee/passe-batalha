import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { Medal } from 'lucide-react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';
import type { AchievementStatus } from '@/hooks/useAchievementsData';
import Achievements from '@/pages/Achievements';

const { readAchievements } = vi.hoisted(() => ({ readAchievements: vi.fn() }));

vi.mock('@/hooks/useAchievementsData', () => ({ useAchievementsData: readAchievements }));
vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));

const rare: AchievementStatus = {
  id: 'rare', name: 'Primeira vitória', area: 'Física', rarity: 'rara', icon: Medal,
  milestone: 'Vencer uma batalha', phrase: 'Cada vitória conta.', xp: 10,
  requirement: { type: 'bosses_defeated', value: 1 },
  unlocked: true, current: 1, target: 1, progress: 100, unlockedAt: '2026-12-10T12:00:00Z',
};

const uncommon: AchievementStatus = {
  ...rare, id: 'uncommon', name: 'Treino constante', rarity: 'incomum',
  unlocked: false, current: 0, progress: 0, unlockedAt: undefined,
};

function renderAchievements() {
  return render(<MemoryRouter><Achievements /></MemoryRouter>);
}

beforeEach(() => {
  const matchMedia = window.matchMedia;
  vi.spyOn(window, 'matchMedia').mockImplementation(query => ({ ...matchMedia(query), matches: true }));
  readAchievements.mockReturnValue({
    achievements: [uncommon, rare],
    summary: { total: 2, unlocked: 1, locked: 1, percent: 50 },
  });
});

afterEach(() => vi.restoreAllMocks());

it('mostra um resumo único e as conquistas desbloqueadas primeiro', () => {
  renderAchievements();

  const summary = screen.getByRole('progressbar', { name: 'Progresso geral de conquistas' });
  expect(summary).toHaveAttribute('aria-valuenow', '50');
  expect(summary).toHaveAttribute('aria-valuetext', '1 de 2 conquistas desbloqueadas');
  const entries = within(screen.getByRole('list')).getAllByRole('listitem');
  expect(entries[0]).toHaveTextContent('Primeira vitória');
  expect(entries[1]).toHaveTextContent('Treino constante');
  expect(entries[1]).toHaveTextContent('Bloqueada');
  expect(entries[1]).toHaveTextContent('Incomum');
  expect(within(entries[1]).queryByRole('button')).not.toBeInTheDocument();
});

it('seleciona uma raridade por vez e permite limpar um filtro sem resultados', () => {
  renderAchievements();

  const filters = within(screen.getByRole('group', { name: 'Filtrar por raridade' }));
  fireEvent.click(filters.getByRole('button', { name: 'Incomum' }));
  expect(filters.getByRole('button', { name: 'Incomum', pressed: true })).toBeInTheDocument();
  expect(filters.getByRole('button', { name: 'Todas', pressed: false })).toBeInTheDocument();
  expect(screen.queryByText('Primeira vitória')).not.toBeInTheDocument();
  fireEvent.click(filters.getByRole('button', { name: 'Incomum' }));
  expect(filters.getByRole('button', { name: 'Incomum', pressed: true })).toBeInTheDocument();
  fireEvent.click(filters.getByRole('button', { name: 'Mítica' }));
  expect(screen.getByText('Nenhuma conquista nesta raridade')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Ver todas as conquistas' }));
  expect(filters.getByRole('button', { name: 'Todas', pressed: true })).toBeInTheDocument();
  expect(screen.getByText('Primeira vitória')).toBeInTheDocument();
});

it('exibe o detalhe e devolve o foco à medalha ao fechar com Esc', async () => {
  renderAchievements();

  const medal = screen.getByRole('button', { name: /Primeira vitória/ });
  medal.focus();
  fireEvent.click(medal);
  const dialog = screen.getByRole('dialog', { name: 'Primeira vitória' });
  expect(within(dialog).getByText('Vencer uma batalha')).toBeInTheDocument();
  expect(within(dialog).getByText('Desbloqueada em 10 de dezembro de 2026')).toBeInTheDocument();
  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  await waitFor(() => expect(medal).toHaveFocus());
});
