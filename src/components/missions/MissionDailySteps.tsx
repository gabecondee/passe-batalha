import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useMissionDailySteps } from '@/hooks/useMissionDailySteps';
import { cn } from '@/lib/utils';
import type { Mission } from '@/types/game';

export function MissionDailySteps({ mission, pendingCompletion, onComplete }: {
  mission: Mission;
  pendingCompletion: boolean;
  onComplete: () => Promise<boolean>;
}) {
  const checklist = useMissionDailySteps(mission, onComplete);
  const { dailySteps, checkedCount } = checklist;

  return (
    <section className="min-w-0 space-y-2.5 rounded-xl border border-border/60 bg-card/35 p-3 sm:p-4">
      <header className="space-y-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
          <h2 className="font-medium">Ação diária</h2>
          {dailySteps.length > 0 && (
            <span className="tabular-nums">
              <span aria-hidden="true">{checkedCount}/{dailySteps.length}</span>
              <span className="sr-only">Etapas concluídas ({checkedCount} de {dailySteps.length})</span>
            </span>
          )}
        </div>
        <p className="whitespace-pre-wrap break-words text-base font-medium">{mission.dailyAction}</p>
      </header>
      {checklist.hasUser && <MissionDailyChecklist checklist={checklist} pendingCompletion={pendingCompletion} />}
    </section>
  );
}

export function MissionDailyChecklist({ checklist, pendingCompletion, autoComplete = false }: {
  checklist: ReturnType<typeof useMissionDailySteps>;
  pendingCompletion: boolean;
  autoComplete?: boolean;
}) {
  const { dailySteps, steps, update, canCheck, completedToday, scheduledToday, complete } = checklist;
  const showRecovery = autoComplete && steps.isSuccess && !steps.isFetching
    && dailySteps.length > 0 && dailySteps.every(step => step.checked) && !update.isPending && !pendingCompletion;

  return (
    <div className="space-y-2.5">
      {steps.isPending && <p role="status" className="text-xs text-muted-foreground">Carregando etapas…</p>}
      {steps.isError && (
        <p role="alert" className="text-xs text-destructive">
          Não foi possível carregar as etapas. <button type="button" className="underline" onClick={() => void steps.refetch()}>Tentar novamente</button>
        </p>
      )}
      {dailySteps.length > 0 && (
        <section className={cn(!autoComplete && 'border-t border-border/60 pt-2')}>
          <h3 className="text-xs font-medium text-muted-foreground">Etapas do dia</h3>
          <ul className="mt-1">
            {dailySteps.map(step => (
              <li key={step.id}>
                <label className={cn('flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors',
                  step.checked && 'bg-primary/10',
                  canCheck && !pendingCompletion && !update.isPending && 'cursor-pointer hover:bg-primary/10')}>
                  <Checkbox className="size-5 rounded-full border-muted-foreground/70 bg-background data-[state=checked]:border-primary data-[state=checked]:disabled:opacity-100"
                    checked={step.checked} disabled={!canCheck || pendingCompletion || update.isPending}
                    onCheckedChange={checked => update.mutate({ stepId: step.id, checked: checked === true })} />
                  <span className={cn('min-w-0 break-words', step.checked && 'text-muted-foreground')}>{step.label}</span>
                </label>
              </li>
            ))}
          </ul>
        </section>
      )}
      {update.isError && <p role="alert" className="text-xs text-destructive">Não foi possível salvar a etapa. Tente novamente.</p>}
      {completedToday && <p className="text-xs text-muted-foreground">Ação diária concluída hoje.</p>}
      {!scheduledToday && <p className="text-xs text-muted-foreground">Hoje está fora da frequência desta missão.</p>}
      {canCheck && autoComplete && !showRecovery && (
        <p className="text-xs text-muted-foreground">Ao marcar todas as etapas, a ação de hoje será concluída.</p>
      )}
      {canCheck && (!autoComplete || showRecovery) && (
        <Button type="button" className="w-full sm:w-auto" disabled={pendingCompletion || update.isPending} onClick={complete}>
          {showRecovery ? 'Registrar ação de hoje' : 'Concluir ação diária'}
        </Button>
      )}
    </div>
  );
}
