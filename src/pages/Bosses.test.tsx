import { fireEvent, render, screen, within } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter } from 'react-router-dom';
import type { BossBattle } from '@/contexts/BossContext';
import Bosses from '@/pages/Bosses';
import type { Boss } from '@/types/boss';

const boss: Boss = {
  id: 'sentinela',
  name: 'Sentinela',
  class: 'Guardião',
  vice: 'Procrastinação',
  difficulty: 'rare',
  attributeArea: 'Mental',
  defeated: false,
  xpReward: 600,
};
const lockedBoss = { ...boss, id: 'guardiao', name: 'Guardião', requiredLevel: 8 };
const battle: BossBattle = {
  bossId: boss.id, status: 'lost', startedAt: '2025-01-01T12:00:00Z',
  days: [], wins: 1, losses: 5, durationDays: 30, currentDay: 3,
};
let battles: Record<string, BossBattle>;

vi.mock('@/contexts/GameContext', () => ({
  useGame: () => ({ user: { name: 'Bárbara', userClass: 'mage', level: 4 } }),
}));
vi.mock('@/contexts/BossContext', () => ({
  useBoss: () => ({
    bosses: [boss, lockedBoss],
    battles,
    getBattle: (id: string) => battles[id] ?? { status: 'idle', wins: 0, losses: 0 },
    getTodayBossAction: () => null,
  }),
}));
vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: ReactNode }) => <main>{children}</main>,
}));
vi.mock('@/components/bosses/BossQuizDialog', () => ({
  BossQuizDialog: ({ trigger }: { trigger: ReactNode }) => trigger,
}));

beforeEach(() => {
  battles = {
    sentinela: battle,
    guardiao: { ...battle, bossId: 'guardiao', wins: 0, losses: 1 },
    removido: { ...battle, bossId: 'removido' },
    vitoria: { ...battle, bossId: 'vitoria', status: 'won' },
  };
});

it('conta derrotas disponíveis e abre somente detalhes acessíveis', () => {
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Bosses /></MemoryRouter>);
  expect(screen.getByText('1 vitória · 6 derrotas no total')).toBeVisible();
  expect(within(screen.getByRole('banner')).getByRole('button', { name: 'Criar chefão' })).toBeVisible();

  fireEvent.mouseDown(screen.getByRole('tab', { name: 'Derrotas 3' }), { button: 0 });
  const list = within(screen.getByRole('list', { name: 'Batalhas perdidas' }));
  expect(list.getAllByRole('listitem')).toHaveLength(3);
  expect(list.getByRole('link', { name: /Sentinela/ })).toHaveAttribute('href', '/bosses/sentinela');
  expect(list.getAllByRole('link')).toHaveLength(1);
  expect(list.getByText('Guardião')).toBeVisible();
  expect(list.getByText('Chefão')).toBeVisible();
});

it('mostra um estado vazio quando o histórico não contém derrotas', () => {
  battles = { sentinela: { ...battle, status: 'won' } };
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><Bosses /></MemoryRouter>);

  fireEvent.mouseDown(screen.getByRole('tab', { name: 'Derrotas 0' }), { button: 0 });
  expect(screen.getByText('Nenhuma batalha perdida no histórico')).toBeVisible();
});
