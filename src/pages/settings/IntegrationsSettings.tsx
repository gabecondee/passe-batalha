import { Calendar, CircleCheck } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useAgenda } from '@/hooks/useAgenda';

export default function IntegrationsSettings() {
  const {
    googleConnected,
    googleLoading,
    googleSyncing,
    googleDisconnecting,
    googleError,
    connectGoogleCalendar,
    disconnectGoogleCalendar,
  } = useAgenda();

  const connection = googleLoading ? (
    <PageState
      state="loading"
      label="Verificando conexão com o Google Agenda"
      skeleton={<Card><Skeleton className="h-12 w-full" /></Card>}
    />
  ) : (
    <PageState state="content">
      <Card>
        <CardHeader className="flex flex-wrap items-center gap-2 space-y-0">
          <Calendar aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
          <CardTitle>Google Agenda</CardTitle>
          <Badge variant={googleConnected ? 'success' : 'neutral'}>
            {googleConnected && <CircleCheck aria-hidden="true" className="size-4" />}
            {googleConnected ? 'Conectado' : 'Não conectado'}
          </Badge>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Sincronize seus compromissos e lembretes com o Google Agenda.
          </p>
        </CardContent>
        <CardFooter>
          {googleConnected ? (
            <Button
              type="button"
              variant="destructive"
              className="w-full md:w-auto"
              loading={googleDisconnecting}
              onClick={disconnectGoogleCalendar}
            >
              Desconectar
            </Button>
          ) : (
            <Button
              type="button"
              className="w-full md:w-auto"
              loading={googleSyncing}
              onClick={connectGoogleCalendar}
            >
              Conectar
            </Button>
          )}
        </CardFooter>
      </Card>
    </PageState>
  );

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader title="Integrações" backTo="/settings" />
        <div className="space-y-3">
          {googleError && (
            <PageState state="error" title="Problema com o Google Agenda" description={googleError} />
          )}
          {connection}
        </div>
      </div>
    </MainLayout>
  );
}
