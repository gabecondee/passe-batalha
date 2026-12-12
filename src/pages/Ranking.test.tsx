import { fireEvent, render, screen, within } from '@testing-library/react';
import Ranking from '@/pages/Ranking';
import type { useGlobalRanking } from '@/hooks/useGlobalRanking';

const { useRanking, refetch } = vi.hoisted(() => ({ useRanking: vi.fn(), refetch: vi.fn() }));

vi.mock('@/hooks/useGlobalRanking', () => ({ useGlobalRanking: useRanking }));
vi.mock('@/contexts/GameContext', () => ({
  useGame: () => ({ user: { id: 'ana', earnedTotalXP: 1250 } }),
}));
vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
}));

const ranking: ReturnType<typeof useGlobalRanking>['ranking'] = [
  { id: 'ana', name: 'Ana', avatar: null, created_at: null, total_xp: 1250, level: 4, streak: 0, rank: 1 },
];

beforeEach(() => {
  refetch.mockReset();
  useRanking.mockReturnValue({ ranking: [], isPending: false, isError: false, refetch });
});

it('separa o carregamento inicial do resultado vazio', () => {
  useRanking.mockReturnValueOnce({ ranking: [], isPending: true, isError: false, refetch });
  const { rerender } = render(<Ranking />);

  expect(screen.getByRole('status')).toHaveTextContent('Carregando ranking');
  expect(screen.queryByText('Nenhum participante no ranking')).not.toBeInTheDocument();

  rerender(<Ranking />);
  expect(screen.getByText('Nenhum participante no ranking')).toBeInTheDocument();
});

it('oferece nova tentativa quando a consulta falha sem dados', () => {
  useRanking.mockReturnValueOnce({ ranking: [], isPending: false, isError: true, refetch });
  render(<Ranking />);

  expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível atualizar o ranking');
  expect(screen.queryByText('Nenhum participante no ranking')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
  expect(refetch).toHaveBeenCalledOnce();
});

it('preserva a classificação e a posição pessoal quando uma atualização falha', () => {
  useRanking.mockReturnValueOnce({ ranking, isPending: false, isError: true, refetch });
  render(<Ranking />);

  expect(screen.getByRole('alert')).toBeInTheDocument();
  expect(screen.getByText('Sua posição').nextElementSibling).toHaveTextContent('1');
  const row = screen.getByRole('listitem');
  expect(within(row).getByText('Você')).toBeInTheDocument();
  expect(within(row).getByText('1.250 XP')).toBeInTheDocument();
  expect(screen.getByText('Por XP acumulado')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /Últimos/ })).not.toBeInTheDocument();
});
