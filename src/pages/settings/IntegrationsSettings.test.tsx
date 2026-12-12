import { fireEvent, render, screen } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { MemoryRouter } from 'react-router-dom';
import IntegrationsSettings from './IntegrationsSettings';

const agenda = vi.hoisted(() => ({
  googleConnected: false,
  googleLoading: false,
  googleSyncing: false,
  googleDisconnecting: false,
  googleError: '',
  connectGoogleCalendar: vi.fn(),
  disconnectGoogleCalendar: vi.fn(),
}));

vi.mock('@/components/layout/MainLayout', () => ({
  MainLayout: ({ children }: PropsWithChildren) => children,
}));
vi.mock('@/hooks/useAgenda', () => ({ useAgenda: () => agenda }));

beforeEach(() => {
  agenda.googleConnected = false;
  agenda.googleLoading = false;
  agenda.googleSyncing = false;
  agenda.googleDisconnecting = false;
  agenda.googleError = '';
  vi.clearAllMocks();
});

function renderIntegrations() {
  return render(<MemoryRouter><IntegrationsSettings /></MemoryRouter>);
}

it('não oferece conexão enquanto verifica o estado inicial', () => {
  agenda.googleLoading = true;
  renderIntegrations();

  expect(screen.getByRole('status')).toHaveTextContent('Verificando conexão com o Google Agenda');
  expect(screen.queryByRole('button', { name: 'Conectar' })).not.toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Google Agenda' })).not.toBeInTheDocument();
});

it.each([
  { connected: false, label: 'Conectar', busy: 'googleSyncing', handler: 'connectGoogleCalendar' },
  { connected: true, label: 'Desconectar', busy: 'googleDisconnecting', handler: 'disconnectGoogleCalendar' },
] as const)('mantém $label disponível após falha e bloqueia cliques durante a operação', ({ connected, label, busy, handler }) => {
  agenda.googleConnected = connected;
  agenda.googleError = 'Houve um problema. Tente novamente.';
  const { rerender } = renderIntegrations();

  expect(screen.getByRole('alert')).toHaveTextContent(agenda.googleError);
  const action = screen.getByRole('button', { name: label });
  fireEvent.click(action);
  expect(agenda[handler]).toHaveBeenCalledOnce();

  agenda.googleError = '';
  agenda[busy] = true;
  rerender(<MemoryRouter><IntegrationsSettings /></MemoryRouter>);

  expect(action).toBeDisabled();
  expect(action).toHaveAttribute('aria-busy', 'true');
});
