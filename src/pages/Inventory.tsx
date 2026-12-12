import { Link } from 'react-router-dom';
import { Apple, Banknote, BookOpen, Calendar, Dumbbell, Gem, Medal, Shield, Wallet } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useFinances } from '@/hooks/useFinances';
import { useStreakReward } from '@/hooks/useStreakReward';
import { localImageUrl } from '@/lib/localImages';
import { formatCompactNumber } from '@/lib/utils';

const shortcuts = [
  { label: 'Finanças', icon: Banknote, route: '/resources' },
  { label: 'Agenda', icon: Calendar, route: '/agenda' },
  { label: 'Conquistas', icon: Medal, route: '/achievements' },
  { label: 'Treino', icon: Dumbbell, route: '/training' },
  { label: 'Dieta', icon: Apple, route: '/diet' },
  { label: 'Diário de bordo', icon: BookOpen, route: '/journal' },
];

export default function Inventory() {
  const { summary } = useFinances();
  const { state, ready, error, refresh } = useStreakReward();

  const economyBalances = (
    <div className="grid grid-cols-2 gap-3">
      {[
        { label: 'Bloqueadores', value: state.streak_shields, icon: Shield },
        { label: 'Fragmentos', value: state.total_fragments, icon: Gem },
      ].map(({ label, value, icon: Icon }) => (
        <Card key={label} className="min-w-0 p-2 md:p-2">
          <dl className="space-y-1">
            <dt className="break-words text-xs font-semibold text-muted-foreground">{label}</dt>
            <dd className="flex flex-wrap items-center gap-1 text-base font-bold tabular-nums">
              <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 break-words">{formatCompactNumber(value)}</span>
            </dd>
          </dl>
        </Card>
      ))}
    </div>
  );

  return (
    <MainLayout>
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 md:px-6">
        <PageHeader title="Inventário" description="Consulte seus recursos." />

        <img
          src={localImageUrl('/mochila.png')}
          alt=""
          className="mx-auto size-56 max-w-full object-contain md:size-72"
        />

        <section aria-label="Recursos" className="grid grid-cols-3 items-start gap-3">
          <div className="col-span-2 min-w-0">
            {error ? (
              <PageState
                state="error"
                title="Não foi possível atualizar bloqueadores e fragmentos"
                onRetry={() => void refresh()}
              >
                {ready && economyBalances}
              </PageState>
            ) : ready ? (
              <PageState state="content">{economyBalances}</PageState>
            ) : (
              <PageState
                state="loading"
                label="Carregando bloqueadores e fragmentos"
                skeleton={
                  <div className="grid grid-cols-2 gap-3">
                    <Skeleton className="h-16 rounded-2xl" />
                    <Skeleton className="h-16 rounded-2xl" />
                  </div>
                }
              />
            )}
          </div>
          <Card className="min-w-0 p-2 md:p-2">
            <dl className="space-y-1">
              <dt className="break-words text-xs font-semibold text-muted-foreground">Investimentos</dt>
              <dd className="flex flex-wrap items-center gap-1 text-base font-bold tabular-nums">
                <Wallet aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0 break-words">{formatCompactNumber(summary.totalInvestments)}</span>
              </dd>
            </dl>
          </Card>
        </section>

        <Separator />

        <nav aria-label="Atalhos do inventário" className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {shortcuts.map(({ label, icon: Icon, route }) => (
            <Card
              key={route}
              variant="interactive"
              asChild
              className="flex min-h-11 min-w-0 flex-col items-center justify-center gap-2 text-center"
            >
              <Link to={route}>
                <Icon aria-hidden="true" className="size-6 text-muted-foreground" />
                <span className="text-sm font-bold">{label}</span>
              </Link>
            </Card>
          ))}
        </nav>
      </div>
    </MainLayout>
  );
}
