import { useState, useEffect } from 'react';
import { LogOut } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import type { Tables } from '@/integrations/supabase/types';
import { useAuth } from '@/contexts/AuthContext';
import { useSubscriptionStatus } from '@/hooks/useSubscriptionStatus';
import { useSignOut } from '@/hooks/useSignOut';

type SubscriptionDetails = Pick<Tables<'cakto_subscriptions'>, 'created_at' | 'current_period_end'>;
type SubscriptionRead = {
  userId: string;
  attempt: number;
} & ({ state: 'loaded'; details: SubscriptionDetails | null } | { state: 'error' });

function formatDate(date: string | null) {
  return date ? new Date(date).toLocaleDateString('pt-BR') : '—';
}

export default function AccountSettings() {
  const { signOut, signingOut } = useSignOut();
  const { user } = useAuth();
  const userId = user?.id;
  const subStatus = useSubscriptionStatus(userId);
  const [subscriptionRead, setSubscriptionRead] = useState<SubscriptionRead | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (subStatus !== 'active' || !userId) return;
    let active = true;

    async function fetchSubDetails() {
      try {
        const { data, error } = await supabase
          .from('cakto_subscriptions')
          .select('*')
          .eq('user_id', userId)
          .eq('status', 'active')
          .maybeSingle();
        if (error) throw error;
        if (active) setSubscriptionRead({ userId, attempt, state: 'loaded', details: data });
      } catch (error) {
        if (active) {
          console.error('Erro ao carregar dados da assinatura:', error);
          setSubscriptionRead({ userId, attempt, state: 'error' });
        }
      }
    }
    fetchSubDetails();
    return () => { active = false; };
  }, [subStatus, userId, attempt]);

  const currentRead = subscriptionRead?.userId === userId && subscriptionRead?.attempt === attempt
    ? subscriptionRead
    : null;
  let subscription;

  if (subStatus === 'checking') {
    subscription = <PageState state="loading" label="Verificando assinatura" />;
  } else if (subStatus === 'error') {
    subscription = (
      <PageState
        state="error"
        title="Não foi possível verificar a assinatura"
        description="Recarregue a página para tentar novamente."
      />
    );
  } else if (subStatus === 'inactive') {
    subscription = <PageState state="empty" title="Nenhuma assinatura ativa" />;
  } else if (!currentRead) {
    subscription = <PageState state="loading" label="Carregando dados da assinatura" />;
  } else if (currentRead.state === 'error') {
    subscription = (
      <PageState
        state="error"
        title="Não foi possível carregar os dados da assinatura"
        onRetry={() => setAttempt(previous => previous + 1)}
      />
    );
  } else if (!currentRead.details) {
    subscription = <PageState state="empty" title="Detalhes da assinatura indisponíveis" />;
  } else {
    subscription = (
      <PageState state="content">
        <Card>
          <dl className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <dt className="text-sm text-muted-foreground">Data do registro</dt>
              <dd className="font-semibold tabular-nums">{formatDate(currentRead.details.created_at)}</dd>
            </div>
            <div className="space-y-1">
              <dt className="text-sm text-muted-foreground">Expiração</dt>
              <dd className="font-semibold tabular-nums">{formatDate(currentRead.details.current_period_end)}</dd>
            </div>
          </dl>
        </Card>
      </PageState>
    );
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader title="Conta" backTo="/settings" />

        <section aria-labelledby="account-subscription-title" className="space-y-3">
          <h2 id="account-subscription-title" className="text-lg font-bold">Assinatura</h2>
          {subscription}
        </section>

        <Card className="space-y-3">
          <h2 className="text-lg font-bold">Sessão atual</h2>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center justify-between gap-3">
              <p>Este dispositivo</p>
              <Badge variant="success">Ativa</Badge>
            </div>
            <Button type="button" variant="outline" className="w-full md:w-auto" loading={signingOut} onClick={signOut}>
              <LogOut aria-hidden="true" />
              Sair da conta
            </Button>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
