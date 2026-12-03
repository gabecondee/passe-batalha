import type { ReactNode } from 'react';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import AccountSettings from './AccountSettings';

const mocks = vi.hoisted(() => ({ user: { id: 'account-one' }, read: vi.fn(), signOut: vi.fn(), navigate: vi.fn(), success: vi.fn(), error: vi.fn() }));
vi.mock('react-router-dom', () => ({ useNavigate: () => mocks.navigate }));
vi.mock('@/components/layout/MainLayout', () => ({ MainLayout: ({ children }: { children: ReactNode }) => <div>{children}</div> }));
vi.mock('@/components/settings/SettingsHeader', () => ({ SettingsHeader: () => null }));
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

describe('account session handling', () => {
  it('handles rejected subscription queries without an unhandled promise', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.read.mockRejectedValue(new Error('Offline'));
    render(<AccountSettings />);
    await act(async () => {});
    expect(console.error).toHaveBeenCalledWith('Erro ao carregar dados da assinatura:', expect.any(Error));
  });

  it('does not announce logout or navigate when Supabase reports failure', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    mocks.signOut.mockResolvedValue({ error: new Error('Offline') });
    render(<AccountSettings />);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /Sair da conta/i })); });
    expect(mocks.error).toHaveBeenCalled();
    expect(mocks.success).not.toHaveBeenCalled();
    expect(mocks.navigate).not.toHaveBeenCalled();
  });

  it('navigates only after confirmed logout', async () => {
    render(<AccountSettings />);
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: /Sair da conta/i })); });
    expect(mocks.success).toHaveBeenCalledWith('Sessão encerrada');
    expect(mocks.navigate).toHaveBeenCalledWith('/', { replace: true });
  });

  it('ignores subscription details returned for a previous account', async () => {
    let resolveOld: (value: unknown) => void = () => { throw new Error('Query not started'); };
    mocks.read.mockReturnValueOnce(new Promise(resolve => { resolveOld = resolve; }));
    mocks.read.mockResolvedValue({ data: { created_at: '2026-12-01T12:00:00Z', current_period_end: '2026-12-30T12:00:00Z' }, error: null });
    const { rerender } = render(<AccountSettings />);
    mocks.user = { id: 'account-two' };
    rerender(<AccountSettings />);
    const newDate = new Date('2026-12-30T12:00:00Z').toLocaleDateString('pt-BR');
    await screen.findByText(newDate);
    await act(async () => { resolveOld({ data: { created_at: '2020-01-01', current_period_end: '2020-01-02' }, error: null }); });
    expect(screen.getByText(newDate)).toBeInTheDocument();
    expect(screen.queryByText(new Date('2020-01-02').toLocaleDateString('pt-BR'))).not.toBeInTheDocument();
  });
});
