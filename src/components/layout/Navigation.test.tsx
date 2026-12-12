import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { MainLayout } from './MainLayout';
import { Sidebar } from './Sidebar';

const mocks = vi.hoisted(() => ({ signOut: vi.fn(), setTheme: vi.fn(), theme: 'light' }));

vi.mock('next-themes', () => ({ useTheme: () => ({ resolvedTheme: mocks.theme, setTheme: mocks.setTheme }) }));
vi.mock('@/hooks/useSignOut', () => ({ useSignOut: () => ({ signOut: mocks.signOut, signingOut: false }) }));
vi.mock('@/components/ui/LevelUpOverlay', () => ({ LevelUpOverlay: () => null }));
vi.mock('@/contexts/GameContext', () => ({
  useGame: () => ({ user: { avatar: '' }, levelUpData: { level: 1, show: false }, dismissLevelUp: vi.fn() }),
}));

beforeEach(() => {
  vi.clearAllMocks();
  mocks.theme = 'light';
  localStorage.clear();
});

it('revela os rótulos com o foco e recolhe ao pressionar Escape', () => {
  render(<MemoryRouter initialEntries={['/skills']}><Sidebar pinned={false} onTogglePinned={vi.fn()} /></MemoryRouter>);
  const sidebar = screen.getByRole('complementary', { name: 'Barra lateral' });
  const skills = within(sidebar).getByRole('link', { name: 'Habilidades' });
  expect(skills).toHaveAttribute('aria-current', 'page');
  expect(sidebar).toHaveAttribute('data-expanded', 'false');

  fireEvent.focus(skills);
  expect(sidebar).toHaveAttribute('data-expanded', 'true');
  expect(skills).toHaveTextContent('Habilidades');

  fireEvent.keyDown(skills, { key: 'Escape' });
  expect(sidebar).toHaveAttribute('data-expanded', 'false');
  expect(within(sidebar).getByRole('link', { name: 'Habilidades' })).toBe(skills);
});

it('reserva largura adicional apenas ao fixar a sidebar e lembra a preferência', () => {
  function renderLayout() {
    return render(<MemoryRouter><MainLayout>Conteúdo</MainLayout></MemoryRouter>);
  }
  const { unmount } = renderLayout();
  const main = screen.getByRole('main');
  expect(main).toHaveClass('md:ml-16');
  const pin = screen.getByRole('button', { name: 'Fixar barra lateral aberta' });
  fireEvent.focus(pin);
  expect(main).toHaveClass('md:ml-16');
  fireEvent.click(pin);
  expect(main).toHaveClass('md:ml-64');
  unmount();

  renderLayout();
  expect(screen.getByRole('main')).toHaveClass('md:ml-64');
  fireEvent.click(screen.getByRole('button', { name: 'Desafixar barra lateral' }));
  expect(screen.getByRole('main')).toHaveClass('md:ml-16');
});

it('destaca o perfil no desktop e disponibiliza tema e saída no rodapé', () => {
  mocks.theme = 'dark';
  render(<MemoryRouter initialEntries={['/profile']}><Sidebar pinned onTogglePinned={vi.fn()} /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'Meu perfil' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: 'Configurações' })).not.toHaveAttribute('aria-current');
  fireEvent.click(screen.getByRole('button', { name: 'Ativar tema claro' }));
  expect(mocks.setTheme).toHaveBeenCalledWith('light');
  fireEvent.click(screen.getByRole('button', { name: 'Sair da conta' }));
  expect(mocks.signOut).toHaveBeenCalledOnce();
});

it('mantém os destinos mobile em português e identifica a seção de uma rota filha', () => {
  render(<MemoryRouter initialEntries={['/missions/abc']}><BottomNav /></MemoryRouter>);
  const nav = within(screen.getByRole('navigation'));
  expect(nav.getAllByRole('link').map(link => link.textContent))
    .toEqual(['Início', 'Habilidades', 'Missões', 'Chefões', 'Inventário', 'Ranking', 'Ajustes']);
  expect(nav.getByRole('link', { name: 'Missões' })).toHaveAttribute('aria-current', 'true');
  expect(nav.getByRole('link', { name: 'Habilidades' })).toHaveAttribute('href', '/skills');
});
