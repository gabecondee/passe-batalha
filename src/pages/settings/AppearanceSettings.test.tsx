import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'next-themes';
import type { PropsWithChildren } from 'react';
import { MemoryRouter } from 'react-router-dom';
import AppearanceSettings from './AppearanceSettings';

vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: PropsWithChildren) => children,
}));

afterEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove('light', 'dark');
  document.documentElement.style.removeProperty('color-scheme');
});

function renderAppearance() {
  return render(
    <MemoryRouter>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <AppearanceSettings />
      </ThemeProvider>
    </MemoryRouter>,
  );
}

it('ignora o tema legado e aplica e persiste as três preferências', async () => {
  localStorage.setItem('app_theme', 'arcane');
  const view = renderAppearance();

  expect(screen.getByRole('button', { name: 'Automático', pressed: true })).toBeInTheDocument();
  await waitFor(() => expect(document.documentElement).toHaveClass('light'));

  for (const [label, saved, resolved] of [
    ['Escuro', 'dark', 'dark'],
    ['Claro', 'light', 'light'],
    ['Automático', 'system', 'light'],
    ['Escuro', 'dark', 'dark'],
  ]) {
    fireEvent.click(screen.getByRole('button', { name: label }));
    expect(screen.getByRole('button', { name: label, pressed: true })).toBeInTheDocument();
    expect(localStorage.getItem('theme')).toBe(saved);
    expect(document.documentElement).toHaveClass(resolved);
  }

  view.unmount();
  renderAppearance();
  expect(screen.getByRole('button', { name: 'Escuro', pressed: true })).toBeInTheDocument();
});
