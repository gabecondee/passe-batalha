import type { ReactNode } from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import AccountSettings from './AccountSettings';

const mocks = vi.hoisted(() => ({ user: { id: 'account-one' }, read: vi.fn(), signOut: vi.fn(), navigate: vi.fn(), success: vi.fn(), error: vi.fn() }));
vi.mock('react-router-dom', async importOriginal => ({
  ...await importOriginal<typeof import('react-router-dom')>(),
  useNavigate: () => mocks.navigate,
}));
vi.mock('@/components/layout/MainLayout', () => ({ MainLayout: ({ children }: { children: ReactNode }) => <div>{children}</div> }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => ({ user: mocks.user }) }));
vi.mock('@/hooks/useSubscriptionStatus', () => ({ useSubscriptionStatus: () => 'active' }));
vi.mock('sonner', () => ({ toast: { success: mocks.success, error: mocks.error } }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: {
  auth: { signOut: mocks.signOut },
  from: () => ({ select() { return this; }, eq() { return this; }, maybeSingle: () => mocks.read() }),
} }));
beforeEach(() => {
  vi.clearAllMocks(); mocks.user = { id: 'account-one' };
  mocks.read.mockResolvedValue({ data: null, error: null });
  mocks.signOut.mockResolvedValue({ error: null });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function accountPage() {
  return <MemoryRouter><AccountSettings /></MemoryRouter>;
}

describe('account session handling', () => {
  it('shows a recoverable error when the subscription details query rejects', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.read.mockRejectedValueOnce(new Error('Offline'));
    mocks.read.mockResolvedValueOnce({ data: { created_at: '2026-12-01T12:00:00Z', current_period_end: '2026-12-30T12:00:00Z' }, error: null });
    render(accountPage());
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar os dados da assinatura');
    expect(console.error).toHaveBeenCalledWith('Erro ao carregar dados da assinatura:', expect.any(Error));
    fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }));
    expect(await screen.findByText(new Date('2026-12-30T12:00:00Z').toLocaleDateString('pt-BR'))).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(mocks.read).toHaveBeenCalledTimes(2);
  });

  it('shows loading before treating an empty details response as unavailable', async () => {
    render(accountPage());
    const subscription = within(screen.getByRole('region', { name: 'Assinatura' }));
    expect(subscription.getByRole('status')).toHaveTextContent('Carregando dados da assinatura');
    expect(await subscription.findByText('Detalhes da assinatura indisponíveis')).toBeInTheDocument();
    expect(subscription.queryByRole('status')).not.toBeInTheDocument();
  });

  it('does not announce logout or navigate when Supabase reports failure', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.signOut.mockResolvedValue({ error: new Error('Offline') });
    render(accountPage());
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /Sair da conta/i })); });
    expect(mocks.error).toHaveBeenCalled();
    expect(mocks.success).not.toHaveBeenCalled();
    expect(mocks.navigate).not.toHaveBeenCalled();
  });

  it('navigates only after confirmed logout', async () => {
    render(accountPage());
    expect(screen.getByRole('link', { name: 'Voltar' })).toHaveAttribute('href', '/settings');
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /Sair da conta/i })); });
    expect(mocks.success).toHaveBeenCalledWith('Sessão encerrada');
    expect(mocks.navigate).toHaveBeenCalledWith('/', { replace: true });
  });

  it('ignores subscription details returned for a previous account', async () => {
    let resolveOld: (value: unknown) => void = () => { throw new Error('Query not started'); };
    mocks.read.mockReturnValueOnce(new Promise(resolve => { resolveOld = resolve; }));
    mocks.read.mockResolvedValue({ data: { created_at: '2026-12-01T12:00:00Z', current_period_end: '2026-12-30T12:00:00Z' }, error: null });
    const { rerender } = render(accountPage());
    mocks.user = { id: 'account-two' };
    rerender(accountPage());
    const newDate = new Date('2026-12-30T12:00:00Z').toLocaleDateString('pt-BR');
    await screen.findByText(newDate);
    await act(async () => { resolveOld({ data: { created_at: '2020-01-01', current_period_end: '2020-01-02' }, error: null }); });
    expect(screen.getByText(newDate)).toBeInTheDocument();
    expect(screen.queryByText(new Date('2020-01-02').toLocaleDateString('pt-BR'))).not.toBeInTheDocument();
  });
});
