import { RankingAvatar } from '@/components/ranking/RankingAvatar';
import { StatTile } from '@/components/game/StatTile';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useGame } from '@/contexts/GameContext';
import { useGlobalRanking } from '@/hooks/useGlobalRanking';

export default function Ranking() {
  const { user } = useGame();
  const { ranking, userRank, isError, isPending, refetch } = useGlobalRanking();
  const currentRank = userRank ?? ranking.find(player => player.id === user.id)?.rank;
  const content = (
    <>
      <div className="grid grid-cols-3 gap-2 break-words md:gap-3">
        <StatTile label="Sua posição" value={currentRank ?? null} unavailableLabel="Sem posição" compact />
        <StatTile label="Seu XP total" value={user.earnedTotalXP || 0} compact />
        <StatTile label="Participantes" value={ranking.length} compact />
      </div>

      <PageSection title="Classificação" description="Por XP acumulado">
        <ol aria-label="Posições do ranking" className="space-y-2">
          {ranking.map(player => {
            const isCurrent = player.id === user.id;
            return (
              <Card asChild key={player.id} className={isCurrent ? 'bg-muted' : undefined}>
                <li className="flex min-w-0 flex-wrap items-center gap-3">
                  <span className="font-bold tabular-nums">
                    <span className="sr-only">Posição </span>{player.rank}
                  </span>
                  <RankingAvatar src={player.avatar} name={player.name} />
                  <div className="min-w-0 flex-1 basis-24">
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="min-w-0 break-words font-bold">{player.name}</span>
                      {isCurrent && <Badge>Você</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">Nível {player.level}</p>
                  </div>
                  <span className="ml-auto text-right text-sm font-bold tabular-nums">
                    {player.total_xp.toLocaleString('pt-BR')} XP
                  </span>
                </li>
              </Card>
            );
          })}
        </ol>
      </PageSection>
    </>
  );

  let state;
  if (isPending) {
    state = (
      <PageState state="loading" label="Carregando ranking" skeleton={
        <div className="space-y-2">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      } />
    );
  } else if (isError) {
    state = (
      <PageState
        state="error"
        title="Não foi possível atualizar o ranking"
        onRetry={() => void refetch()}
      >
        {ranking.length > 0 && content}
      </PageState>
    );
  } else if (ranking.length === 0) {
    state = (
      <PageState state="empty" title="Nenhum participante no ranking" />
    );
  } else {
    state = <PageState state="content">{content}</PageState>;
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6">
        <PageHeader title="Ranking" />
        {state}
      </div>
    </MainLayout>
  );
}
