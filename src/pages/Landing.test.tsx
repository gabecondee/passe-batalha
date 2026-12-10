import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import Landing from './Landing';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

const auth = vi.hoisted(() => ({ user: null as { id: string } | null, isLoading: true, subscription: 'active' }));
vi.mock('@/contexts/AuthContext', () => ({ useAuth: () => auth }));
vi.mock('@/hooks/useSubscriptionStatus', () => ({ useSubscriptionStatus: () => auth.subscription }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth: { signOut: vi.fn() } } }));
const page = () => <MemoryRouter initialEntries={['/']}><Routes>
  <Route path="/" element={<Landing />} />
  <Route path="/app" element={<ProtectedRoute><div>Aplicativo</div></ProtectedRoute>} />
  <Route path="/assinatura-inativa" element={<div>Assinatura inativa</div>} />
  <Route path="/login" element={<div>Login</div>} />
</Routes></MemoryRouter>;
beforeEach(() => { auth.user = null; auth.isLoading = true; auth.subscription = 'active'; });
afterEach(cleanup);

describe('entrada inicial', () => {
  it('aguarda a sessão antes de encaminhar um usuário autenticado', () => {
    const { rerender } = render(page());
    expect(screen.getByRole('status', { name: 'Verificando sessão' })).toBeInTheDocument();
    expect(screen.queryByText('Aplicativo')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Transforme sua rotina/i })).not.toBeInTheDocument();
    auth.user = { id: 'user-1' }; auth.isLoading = false;
    rerender(page());
    expect(screen.getByText('Aplicativo')).toBeInTheDocument();
  });

  it('mostra a página pública para quem não tem sessão', () => {
    auth.isLoading = false;
    render(page());
    expect(screen.getByRole('heading', { name: /Transforme sua rotina/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /Entrar/i })[0]).toHaveAttribute('href', '/login');
  });

  it('mantém a verificação de assinatura no acesso automático', () => {
    auth.user = { id: 'user-1' }; auth.isLoading = false; auth.subscription = 'inactive';
    render(page());
    expect(screen.getByText('Assinatura inativa')).toBeInTheDocument();
    expect(screen.queryByText('Aplicativo')).not.toBeInTheDocument();
  });
});
