import { Skull } from 'lucide-react';
import { BossHealthBar } from '@/components/game/BossHealthBar';
import { DifficultyPips } from '@/components/game/DifficultyPips';
import { Card } from '@/components/ui/card';
import { localImageUrl } from '@/lib/localImages';
import { difficultyLabels, type Boss } from '@/types/boss';

const difficultyLevels = { common: 1, uncommon: 2, rare: 3, epic: 4, legendary: 5 };
const formatNumber = new Intl.NumberFormat('pt-BR');

interface BossOverviewProps {
  boss: Boss;
  displayName: string;
  health: number;
  penaltyXp: number;
  duration: number;
  maxFails: number;
  wins: number;
  losses: number;
}

export function BossOverview({ boss, displayName, health, penaltyXp, duration, maxFails, wins, losses }: BossOverviewProps) {
  return (
    <div className="space-y-4">
      <BossHealthBar value={health} />
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <div className="aspect-square w-full max-w-64 shrink-0 overflow-hidden rounded-2xl border border-border bg-card sm:w-40">
          {boss.portrait ? (
            <img
              src={localImageUrl(boss.portrait)}
              alt={`Retrato de ${displayName}`}
              className="size-full object-cover"
              onError={event => {
                const fallback = localImageUrl('/images/bosses/boss-morthzul.jpg');
                if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback;
              }}
            />
          ) : (
            <div className="grid size-full place-items-center">
              <Skull aria-hidden="true" className="size-12 text-muted-foreground" />
            </div>
          )}
        </div>
        <div className="min-w-0 max-w-full space-y-3 text-center sm:text-left">
          <p className="break-words text-sm">Vício: {boss.vice}</p>
          <DifficultyPips level={difficultyLevels[boss.difficulty]} label={difficultyLabels[boss.difficulty]} />
        </div>
      </div>
      <Card>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div><dt className="text-sm text-muted-foreground">Recompensa</dt><dd className="font-bold tabular-nums">+{formatNumber.format(boss.xpReward)} XP</dd></div>
          <div><dt className="text-sm text-muted-foreground">Penalidade</dt><dd className="font-bold tabular-nums">−{formatNumber.format(penaltyXp)} XP</dd></div>
          <div><dt className="text-sm text-muted-foreground">Falhas permitidas</dt><dd className="font-bold tabular-nums">{formatNumber.format(maxFails)}</dd></div>
          <div><dt className="text-sm text-muted-foreground">Duração</dt><dd className="font-bold tabular-nums">{formatNumber.format(duration)} dias</dd></div>
          <div><dt className="text-sm text-muted-foreground">Vitórias</dt><dd className="font-bold tabular-nums">{formatNumber.format(wins)}</dd></div>
          <div><dt className="text-sm text-muted-foreground">Derrotas</dt><dd className="font-bold tabular-nums">{formatNumber.format(losses)}</dd></div>
        </dl>
      </Card>
    </div>
  );
}
