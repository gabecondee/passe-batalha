import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Inventory from '@/pages/Inventory';

const { readEconomy, refresh } = vi.hoisted(() => ({ readEconomy: vi.fn(), refresh: vi.fn() }));

vi.mock('@/hooks/useStreakReward', () => ({ useStreakReward: readEconomy }));
vi.mock('@/hooks/useFinances', () => ({
  useFinances: () => ({ summary: { totalInvestments: 1500 } }),
}));
vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
}));

const balances = { streak_shields: 0, total_fragments: 24 };

function renderInventory() {
  return render(<MemoryRouter><Inventory /></MemoryRouter>);
}

beforeEach(() => vi.clearAllMocks());

it('mantém os seis atalhos e investimentos disponíveis enquanto os saldos de jogo carregam', () => {
  readEconomy.mockReturnValue({ state: balances, ready: false, error: '', refresh });
  renderInventory();

  expect(screen.getByRole('status')).toHaveTextContent('Carregando bloqueadores e fragmentos');
  expect(screen.queryByText('Bloqueadores', { exact: true })).not.toBeInTheDocument();
  expect(screen.getByText('Investimentos')).toBeInTheDocument();
  const shortcuts = within(screen.getByRole('navigation', { name: 'Atalhos do inventário' }));
  expect(shortcuts.getAllByRole('link')).toHaveLength(6);
  for (const [label, path] of [
    ['Finanças', '/resources'],
    ['Agenda', '/agenda'],
    ['Conquistas', '/achievements'],
    ['Treino', '/training'],
    ['Dieta', '/diet'],
    ['Diário de bordo', '/journal'],
  ]) {
    expect(shortcuts.getByRole('link', { name: label })).toHaveAttribute('href', path);
  }
});

it('permite tentar novamente após falha sem exibir saldos ainda indisponíveis', () => {
  readEconomy.mockReturnValue({ state: balances, ready: false, error: 'Falha na consulta', refresh });
  renderInventory();

  expect(screen.getByRole('alert')).toHaveTextContent('Não foi possível atualizar bloqueadores e fragmentos');
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
  expect(screen.queryByText('Bloqueadores', { exact: true })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
  expect(refresh).toHaveBeenCalledExactlyOnceWith();
});

it('mantém o saldo confirmado, inclusive zero, se uma atualização falhar', () => {
  readEconomy.mockReturnValue({ state: balances, ready: true, error: '', refresh });
  const page = renderInventory();

  expect(screen.getByText('0', { exact: true })).toBeInTheDocument();
  expect(screen.getByText('24', { exact: true })).toBeInTheDocument();
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();

  readEconomy.mockReturnValue({ state: balances, ready: true, error: 'Falha na consulta', refresh });
  page.rerender(<MemoryRouter><Inventory /></MemoryRouter>);

  expect(screen.getByRole('alert')).toBeInTheDocument();
  expect(screen.getByText('0', { exact: true })).toBeInTheDocument();
  expect(screen.getByText('24', { exact: true })).toBeInTheDocument();
});
