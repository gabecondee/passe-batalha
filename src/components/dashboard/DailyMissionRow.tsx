import { useId } from 'react';
import { ChevronDown, Clock } from 'lucide-react';
import { MissionDailyChecklist } from '@/components/missions/MissionDailySteps';
import { Button } from '@/components/ui/button';
import { useMissionDailySteps } from '@/hooks/useMissionDailySteps';
import { XP_PER_ACTION } from '@/lib/missionRewards';
import { cn } from '@/lib/utils';
import type { Mission } from '@/types/game';

export function DailyMissionRow({ mission, pending, onComplete, expanded, onToggle }: {
  mission: Mission;
  pending: boolean;
  onComplete: (id: string) => Promise<boolean>;
  expanded: boolean;
  onToggle: (id: string) => void;
}) {
  const panelId = useId();
  const checklist = useMissionDailySteps(mission, () => onComplete(mission.id), true);
  const { dailySteps, checkedCount, steps, complete, canCheck } = checklist;
  const hasSteps = dailySteps.length > 0;
  const action = mission.dailyAction?.trim();
  const showAction = action && action.toLocaleLowerCase('pt-BR') !== mission.name.trim().toLocaleLowerCase('pt-BR');

  return (
    <div className="rounded-lg border border-border/50 bg-muted/30 transition-colors hover:border-cyan-400/40">
      <div className="group relative flex items-center gap-1 pr-2">
        {hasSteps && (
          <button type="button" aria-controls={panelId} aria-expanded={expanded}
            aria-label={`Etapas de ${mission.name}: ${checkedCount} de ${dailySteps.length} concluídas`}
            onClick={() => onToggle(mission.id)}
            className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        )}
        <div className="flex min-h-11 min-w-0 flex-1 flex-col justify-center px-2.5 py-2">
          <div className="flex items-baseline gap-2">
            <p className={cn('min-w-0 truncate text-sm font-medium text-foreground', hasSteps && 'group-hover:underline')}>{mission.name}</p>
            <span className="shrink-0 font-display text-xs text-cyan-400/80">+{XP_PER_ACTION[mission.difficulty] ?? 0} XP</span>
          </div>
          {(showAction || mission.dailyTime) && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {showAction && <p className="min-w-0 truncate">{action}</p>}
              {mission.dailyTime && (
                <span className="inline-flex shrink-0 items-center gap-1 tabular-nums">
                  <Clock aria-hidden="true" className="size-3" />
                  <span className="sr-only">Horário:</span> {mission.dailyTime}
                </span>
              )}
            </div>
          )}
        </div>
        {hasSteps ? (
          <span aria-hidden="true"
            className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-md border border-cyan-400/40 px-2 text-sm text-cyan-400 group-hover:bg-cyan-400/10">
            Etapas <span className="tabular-nums">{checkedCount}/{dailySteps.length}</span>
            <ChevronDown className={cn('size-4 transition-transform', expanded && 'rotate-180')} />
          </span>
        ) : steps.isError ? (
          <Button type="button" variant="outline" size="sm" className="h-11 shrink-0"
            aria-label={`Recarregar etapas de ${mission.name}`} onClick={() => void steps.refetch()}>
            Tentar de novo
          </Button>
        ) : steps.isSuccess && !steps.isFetching ? (
          <Button type="button" variant="outline" size="sm" aria-label={`Concluir ação diária: ${mission.name}`}
            disabled={pending || !canCheck} onClick={complete}
            className="h-11 shrink-0 border-cyan-400/40 bg-transparent text-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400">
            Concluir
          </Button>
        ) : (
          <span role="status" className="shrink-0 px-2 text-xs text-muted-foreground">Carregando…</span>
        )}
      </div>
      {hasSteps && (
        <div id={panelId} hidden={!expanded} className="px-2.5 pb-2.5">
          {expanded && <MissionDailyChecklist checklist={checklist} pendingCompletion={pending} autoComplete />}
        </div>
      )}
    </div>
  );
}
