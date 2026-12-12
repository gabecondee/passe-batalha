import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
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
      skeleton={(
        <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 max-w-sm" />
          </div>
          <Skeleton className="h-11 w-full md:w-28" />
        </Card>
      )}
    />
  ) : (
    <PageState state="content">
      <Card className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0 space-y-1">
          <h2 className="text-base font-bold">Google Agenda</h2>
          <p className="text-sm text-muted-foreground">
            {googleConnected
              ? 'Conta conectada para sincronizar compromissos e lembretes.'
              : 'Conecte sua conta para sincronizar compromissos e lembretes.'}
          </p>
        </div>
        {googleConnected ? (
          <Button
            type="button"
            variant="outline"
            className="shrink-0 self-start md:self-auto"
            loading={googleDisconnecting}
            onClick={disconnectGoogleCalendar}
          >
            Desconectar
          </Button>
        ) : (
          <Button
            type="button"
            className="w-full shrink-0 md:w-auto"
            loading={googleSyncing}
            onClick={connectGoogleCalendar}
          >
            Conectar
          </Button>
        )}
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
