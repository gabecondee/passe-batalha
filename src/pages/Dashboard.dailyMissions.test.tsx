import { useEffect } from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Mission } from '@/types/game';
import Dashboard from './Dashboard';

const state = vi.hoisted(() => ({ missions: [] as Mission[] }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: { id: 'user' } }) }));
vi.mock('@/contexts/GameContext', () => ({ useGame: () => ({ user: { name: 'A', energy: 10, maxEnergy: 100, xpToNextLevel: 100, currentXP: 0, earnedTotalXP: 0, level: 1 }, missions: state.missions, attributes: [], completeMission: vi.fn(), completeDailyAction: vi.fn(), missionsLoading: false, missionsError: null, refreshMissions: vi.fn(), missionMutationPending: false }) }));
vi.mock('@/contexts/BossContext', () => ({ useBoss: () => ({ getActiveBattles: () => [], getTodayBossAction: vi.fn(), getProgress: vi.fn(), recordDayAction: vi.fn() }) }));
vi.mock('@/hooks/useStreakReward', () => ({ useStreakReward: () => ({ state: { streak_days: 0, total_fragments: 0 }, ready: true }) }));
vi.mock('@/hooks/useAgenda', () => ({ useAgenda: () => ({ eventsByDate: () => [], toggleComplete: vi.fn() }) }));
vi.mock('react-router-dom', () => ({ useNavigate: () => vi.fn() }));
vi.mock('@/components/layout/MainLayout', () => ({ MainLayout: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));
vi.mock('@/components/dashboard/EnergyCheckin', () => ({ EnergyCheckin: () => null }));
vi.mock('@/components/dashboard/EnergyHistoryCard', () => ({ EnergyHistoryCard: () => null }));
vi.mock('@/components/dashboard/SkillsRadar', () => ({ SkillsRadar: () => null }));
vi.mock('@/components/ui/LevelUpOverlay', () => ({ LevelUpOverlay: () => null }));
vi.mock('@/components/dashboard/DailyMissionOrder', () => ({ DailyMissionOrder: ({ missions, expandedMissionId, onToggle, onOrderReady }: {
  missions: Mission[]; expandedMissionId: string | null; onToggle: (id: string) => void; onOrderReady: (ready: boolean) => void;
}) => {
  useEffect(() => { onOrderReady(true); }, [onOrderReady]);
  return <div>{missions.map(m => <div key={m.id}><button type="button" onClick={() => onToggle(m.id)}>{m.name}</button>{expandedMissionId === m.id && <span>Checklist {m.name}</span>}</div>)}</div>;
} }));

const base: Mission = { id: 'a', name: 'Alpha', description: '', type: 'main', attribute: 'mental', status: 'active', progress: 0, difficulty: 3, xpReward: 20, dailyAction: 'Ação', dailyTime: '08:00' };
function openCard() { fireEvent.click(screen.getByRole('button', { name: /Missões Diárias/ })); }
function openFilters() { fireEvent.click(screen.getByRole('button', { name: /Filtrar/ })); }
beforeEach(() => { state.missions = [{ ...base }, { ...base, id: 'b', name: 'Beta', dailyTime: '13:00' }, { ...base, id: 'c', name: 'Gama', dailyTime: '19:00' }]; });
afterEach(() => { cleanup(); vi.useRealTimers(); });

it('shows filtered count, disables reorder, and closes an obscured checklist', () => {
  render(<Dashboard />); openCard();
  fireEvent.click(screen.getByRole('button', { name: 'Alpha' }));
  expect(screen.getByText('Checklist Alpha')).toBeInTheDocument();
  openFilters(); fireEvent.click(screen.getByRole('button', { name: 'Tarde' }));
  fireEvent.click(screen.getByRole('button', { name: 'Ver 1 missão' }));
  expect(screen.getByRole('button', { name: /Missões Diárias/ })).toHaveTextContent('1 de 3');
  expect(screen.getByRole('button', { name: 'Reordenar' })).toBeDisabled();
  expect(screen.queryByText('Checklist Alpha')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Remover filtro Tarde' }));
  expect(screen.queryByText('Checklist Alpha')).not.toBeInTheDocument();
});

it('distinguishes the three empty states', () => {
  state.missions = [];
  const view = render(<Dashboard />); openCard();
  expect(screen.getByText('Nenhuma missão para hoje')).toBeInTheDocument();
  cleanup();
  const today = new Date();
  const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  state.missions = [{ ...base, completedDates: [iso] }];
  render(<Dashboard />); openCard(); expect(screen.getByText('Tudo concluído hoje')).toBeInTheDocument();
  cleanup(); state.missions = [{ ...base }, { ...base, id: 'b', name: 'Beta' }, { ...base, id: 'c', name: 'Gama' }];
  render(<Dashboard />); openCard(); openFilters();
  fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Tarde' }));
  fireEvent.click(screen.getByRole('button', { name: 'Ver 0 missões' }));
  expect(screen.getByText('Nenhuma missão com esses filtros')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Limpar filtros' })).toBeInTheDocument();
  view.unmount();
});

it('resets filters when the local date changes', () => {
  vi.useFakeTimers(); vi.setSystemTime(new Date(2026, 11, 7, 12));
  render(<Dashboard />); openCard(); openFilters();
  fireEvent.click(screen.getByRole('button', { name: 'Manhã' }));
  fireEvent.click(screen.getByRole('button', { name: 'Ver 1 missão' }));
  expect(screen.getByRole('button', { name: /Missões Diárias/ })).toHaveTextContent('1 de 3');
  act(() => { vi.setSystemTime(new Date(2026, 11, 8, 0, 1)); fireEvent.focus(window); });
  expect(screen.getByRole('button', { name: /Missões Diárias/ })).not.toHaveTextContent('de 3');
  expect(screen.queryByRole('button', { name: 'Remover filtro Manhã' })).not.toBeInTheDocument();
});

it('enters and exits reorder mode without activating a mission', () => {
  render(<Dashboard />); openCard();
  fireEvent.click(screen.getByRole('button', { name: 'Reordenar' }));
  expect(screen.getByText('Arraste ou use as setas')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Concluir' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /Filtrar/ })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Concluir' }));
  expect(screen.getByRole('button', { name: /Filtrar/ })).toBeInTheDocument();
});
