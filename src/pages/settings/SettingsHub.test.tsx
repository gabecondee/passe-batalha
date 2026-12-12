import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'next-themes';
import type { PropsWithChildren } from 'react';
import { MemoryRouter } from 'react-router-dom';
import SettingsHub from './SettingsHub';

vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: PropsWithChildren) => children,
}));

afterEach(() => {
  localStorage.removeItem('theme');
  document.documentElement.classList.remove('light', 'dark');
  document.documentElement.style.removeProperty('color-scheme');
});

function renderSettings() {
  return render(
    <MemoryRouter initialEntries={['/settings']}>
      <ThemeProvider attribute="class" defaultTheme="light">
        <SettingsHub />
      </ThemeProvider>
    </MemoryRouter>,
  );
}

it('alterna entre claro e escuro pelo ícone e salva a preferência', async () => {
  renderSettings();

  const turnDark = await screen.findByRole('button', { name: 'Ativar tema escuro' });
  fireEvent.click(turnDark);
  await waitFor(() => expect(document.documentElement).toHaveClass('dark'));
  expect(localStorage.getItem('theme')).toBe('dark');

  fireEvent.click(screen.getByRole('button', { name: 'Ativar tema claro' }));
  await waitFor(() => expect(document.documentElement).toHaveClass('light'));
  expect(localStorage.getItem('theme')).toBe('light');
});

it('mantém os destinos de configurações e dá acesso ao perfil separado', () => {
  renderSettings();

  expect(screen.getByRole('link', { name: 'Abrir perfil' })).toHaveAttribute('href', '/profile');
  expect(screen.getByRole('link', { name: /Integrações/ })).toHaveAttribute('href', '/settings/integrations');
  expect(screen.getByRole('link', { name: /Documentos legais/ })).toHaveAttribute('href', '/settings/legal');
  expect(screen.getByRole('link', { name: /Conta/ })).toHaveAttribute('href', '/settings/account');
  const support = screen.getByRole('link', { name: /Suporte/ });
  expect(support).toHaveAttribute('href', 'https://wa.me/43999817625');
  expect(support).toHaveAttribute('target', '_blank');
  expect(screen.queryByRole('link', { name: /Aparência|Comunidade|Editar perfil/ })).not.toBeInTheDocument();
});
