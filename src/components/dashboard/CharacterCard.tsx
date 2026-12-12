import { UserRound } from 'lucide-react';
import { LevelBadge } from '@/components/game/LevelBadge';
import { StatTile } from '@/components/game/StatTile';
import { XpBar } from '@/components/game/XpBar';
import { PageState } from '@/components/layout/PageState';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useStreakReward } from '@/hooks/useStreakReward';
import type { User } from '@/types/game';

interface CharacterCardProps {
  user: User;
}

function getLevelRank(level: number) {
  if (level >= 80) return 'SSS';
  if (level >= 60) return 'SS';
  if (level >= 45) return 'S';
  if (level >= 35) return 'A';
  if (level >= 25) return 'B';
  if (level >= 15) return 'C';
  if (level >= 8) return 'D';
  return 'E';
}

const formatNumber = new Intl.NumberFormat('pt-BR');

export function CharacterCard({ user }: CharacterCardProps) {
  const { state, ready, error, refresh } = useStreakReward();
  const streak = <StatTile label="Sequência de dias" value={state.streak_days} compact />;
  const energy = `${formatNumber.format(user.energy)} / ${formatNumber.format(user.maxEnergy)}`;

  return (
    <div className="space-y-3">
      <Card className="space-y-4">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Avatar className="size-20">
            <AvatarImage src={user.avatar} alt={`Foto de ${user.name}`} />
            <AvatarFallback><UserRound aria-hidden="true" /></AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1 space-y-2 break-words">
            <h2 className="text-lg font-bold">{user.name}</h2>
            {user.title && <p className="text-sm text-muted-foreground">{user.title}</p>}
            <div className="flex flex-wrap items-center gap-2">
              <LevelBadge level={user.level} />
              <span className="text-sm font-semibold">Patente {getLevelRank(user.level)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold tabular-nums">{formatNumber.format(user.earnedTotalXP)} XP acumulado</p>
          <XpBar currentXp={user.currentXP} targetXp={user.xpToNextLevel} level={user.level} />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span className="text-muted-foreground">Energia</span>
            <span className="font-semibold tabular-nums">{energy}</span>
          </div>
          <Progress aria-label="Energia" getValueLabel={() => energy} value={user.energy} max={user.maxEnergy} />
        </div>
      </Card>

      {error ? (
        <PageState state="error" title="Não foi possível atualizar a sequência de dias" onRetry={() => void refresh()}>
          {ready && streak}
        </PageState>
      ) : ready ? (
        <PageState state="content">{streak}</PageState>
      ) : (
        <PageState state="loading" label="Carregando sequência de dias" />
      )}
    </div>
  );
}
