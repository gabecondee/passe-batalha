import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Profile from '@/pages/Profile';
import type { useGame } from '@/contexts/GameContext';
import type { User } from '@/types/game';

const { readGame, readStreak, refreshMissions } = vi.hoisted(() => ({
  readGame: vi.fn(),
  readStreak: vi.fn(),
  refreshMissions: vi.fn(),
}));

vi.mock('@/contexts/GameContext', () => ({ useGame: readGame }));
vi.mock('@/hooks/useStreakReward', () => ({ useStreakReward: readStreak }));
vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
}));

const user: User = {
  id: 'ana',
  name: 'Ana',
  avatar: '',
  level: 8,
  totalXP: 2000,
  earnedTotalXP: 1250,
  xpToNextLevel: 500,
  currentXP: 250,
  energy: 7,
  maxEnergy: 10,
  rank: 0,
  title: 'Aprendiz',
};

type ProfileData = Pick<ReturnType<typeof useGame>,
  'user' | 'missions' | 'skills' | 'attributes' | 'missionsLoading' | 'missionsError' | 'refreshMissions'>;

const game: ProfileData = {
  user,
  missions: [],
  skills: [],
  attributes: [{ type: 'physical', name: 'Física', xp: 1250, level: 4, currentXP: 50, xpToNextLevel: 100, icon: '' }],
  missionsLoading: false,
  missionsError: null,
  refreshMissions,
};

function renderProfile() {
  return render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Profile /></MemoryRouter>);
}

beforeEach(() => {
  vi.clearAllMocks();
  readGame.mockReturnValue(game);
  readStreak.mockReturnValue({ state: { streak_days: 7 }, ready: true, error: '' });
});

it('distingue carregamento de uma contagem válida de zero', () => {
  readGame.mockReturnValueOnce({ ...game, missionsLoading: true });
  const { rerender } = renderProfile();
  expect(screen.getByRole('status')).toHaveTextContent('Carregando missões concluídas');
  expect(screen.queryByText('Missões concluídas')).not.toBeInTheDocument();

  rerender(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Profile /></MemoryRouter>);
  expect(screen.getByText('Missões concluídas').nextElementSibling).toHaveTextContent('0');
});

it('oferece nova tentativa quando a contagem de missões falha', () => {
  readGame.mockReturnValue({ ...game, missionsError: 'falha' });
  renderProfile();

  expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível atualizar as missões');
  expect(screen.queryByText('Missões concluídas')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
  expect(refreshMissions).toHaveBeenCalledOnce();
});

it('exibe a patente e a constância uma vez e preserva os detalhes dos atributos', () => {
  renderProfile();

  expect(screen.getByText('Patente D')).toBeInTheDocument();
  expect(screen.getByText('Sequência de dias').nextElementSibling).toHaveTextContent('7');
  expect(screen.getByText('1.250 XP de atributos')).toBeInTheDocument();
  expect(screen.getByRole('progressbar', { name: 'Progresso de Física' })).toHaveAttribute('aria-valuenow', '50');
});

it('encaminha a edição da foto para Editar perfil', () => {
  const { container } = renderProfile();

  expect(screen.getByRole('link', { name: 'Editar perfil' })).toHaveAttribute('href', '/settings/profile');
  expect(screen.queryByRole('button', { name: 'Alterar foto' })).not.toBeInTheDocument();
  expect(container.querySelector('input[type="file"]')).toBeNull();
});
