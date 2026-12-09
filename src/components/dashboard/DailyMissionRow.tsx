import { useId } from 'react';
import { ChevronDown, Clock } from 'lucide-react';
import { MissionDailyChecklist } from '@/components/missions/MissionDailySteps';
import { Button } from '@/components/ui/button';
import { useMissionDailySteps } from '@/hooks/useMissionDailySteps';
import { XP_PER_ACTION } from '@/lib/missionRewards';
import { getAreaConfig } from '@/lib/areaConfig';
import { cn } from '@/lib/utils';
import type { Mission } from '@/types/game';

export function DailyMissionRow({ mission, pending, onComplete, expanded, onToggle, reordering = false }: {
  mission: Mission;
  pending: boolean;
  onComplete: (id: string) => Promise<boolean>;
  expanded: boolean;
  onToggle: (id: string) => void;
  reordering?: boolean;
}) {
  const panelId = useId();
  const checklist = useMissionDailySteps(mission, () => onComplete(mission.id), true);
  const { dailySteps, checkedCount, steps, complete, canCheck } = checklist;
  const hasSteps = dailySteps.length > 0;
  const action = mission.dailyAction?.trim();
  const showAction = action && action.toLocaleLowerCase('pt-BR') !== mission.name.trim().toLocaleLowerCase('pt-BR');
  const area = getAreaConfig(mission.attribute);
  const progress = dailySteps.length ? checkedCount / dailySteps.length : 0;

  return (
    <div className="min-w-0">
      <div className="group relative flex min-h-14 items-center gap-2 py-2">
        {hasSteps && !reordering && (
          <button type="button" aria-controls={panelId} aria-expanded={expanded}
            aria-label={`Etapas de ${mission.name}: ${checkedCount} de ${dailySteps.length} concluídas`}
            onClick={() => onToggle(mission.id)}
            className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        )}
        <span aria-hidden="true" className={cn('flex size-7 shrink-0 items-center justify-center rounded-lg', area.tileBg, area.color)}><area.icon className="size-4" /></span>
        <span className="sr-only">Área {area.label}</span>
        <div className="flex min-h-11 min-w-0 flex-1 flex-col justify-center">
          <div className="flex items-baseline gap-2">
            <p className={cn('min-w-0 truncate text-sm font-medium text-foreground', hasSteps && 'group-hover:underline')}>{mission.name}</p>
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
        <div className="flex min-h-11 shrink-0 flex-col items-center justify-center gap-0.5">
        {reordering ? null : hasSteps ? (
          <span aria-hidden="true" className="inline-flex min-h-7 items-center gap-1 text-xs text-cyan-400">
            <svg className="size-5 -rotate-90" viewBox="0 0 20 20"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" /><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray={`${progress * 50.265} 50.265`} /></svg>
            <span className="tabular-nums">{checkedCount}/{dailySteps.length}</span><ChevronDown className={cn('size-4 transition-transform', expanded && 'rotate-180')} />
          </span>
        ) : steps.isError ? (
          <Button type="button" variant="outline" size="sm" className="h-11 shrink-0"
            aria-label={`Recarregar etapas de ${mission.name}`} onClick={() => void steps.refetch()}>
            Tentar de novo
          </Button>
        ) : steps.isSuccess && !steps.isFetching ? (
          <Button type="button" variant="outline" size="sm" aria-label={`Concluir ação diária: ${mission.name}`}
            disabled={pending || !canCheck} onClick={complete}
            className="h-11 shrink-0 rounded-full border-cyan-400/40 bg-transparent text-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400">
            Concluir
          </Button>
        ) : (
          <span role="status" className="shrink-0 px-2 text-xs text-muted-foreground">Carregando…</span>
        )}
        <span className="text-[11px] text-cyan-400/80">+{XP_PER_ACTION[mission.difficulty] ?? 0} XP</span>
        </div>
      </div>
      {hasSteps && !reordering && (
        <div id={panelId} hidden={!expanded} className="pl-[50px] pb-2.5">
          {expanded && <MissionDailyChecklist checklist={checklist} pendingCompletion={pending} autoComplete />}
        </div>
      )}
    </div>
  );
}
