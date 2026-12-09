import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { format, isValid } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { MainLayout } from '@/components/layout/MainLayout';
import { MissionDailySteps } from '@/components/missions/MissionDailySteps';
import { MissionHistoryCalendar } from '@/components/missions/MissionHistoryCalendar';
import { Button } from '@/components/ui/button';
import { useGame } from '@/contexts/GameContext';
import { parseMissionDate } from '@/lib/missionRewards';
import { getMissionState } from '@/lib/missionStatus';
import type { WeekDay } from '@/types/game';

const WEEK_DAYS: { value: WeekDay; label: string }[] = [
  { value: 'seg', label: 'Seg' },
  { value: 'ter', label: 'Ter' },
  { value: 'qua', label: 'Qua' },
  { value: 'qui', label: 'Qui' },
  { value: 'sex', label: 'Sex' },
  { value: 'sab', label: 'Sáb' },
  { value: 'dom', label: 'Dom' },
];

const DIFFICULTIES = ['Muito fácil', 'Fácil', 'Média', 'Difícil', 'Insana'];
const STATUS_LABELS = { active: 'Ativa', completed: 'Concluída', failed: 'Fracassada' };

export default function MissionDetail() {
  const { id } = useParams();
  const { missions, missionsLoading, missionsError, refreshMissions, completeDailyAction, missionMutationPending } = useGame();
  const mission = missions.find(item => item.id === id);
  const backTo = mission ? `/missions?area=${mission.attribute}` : '/missions';
  const deadline = mission?.deadline ? parseMissionDate(mission.deadline) : null;
  const scheduledDays = mission?.weekDays ?? [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  return (
    <MainLayout>
      <div className="mx-auto w-full max-w-4xl space-y-4 sm:space-y-5">
        <Button asChild variant="ghost" className="-ml-2">
          <Link to={backTo}><ChevronLeft aria-hidden="true" /> Voltar para Missões</Link>
        </Button>

        {missionsError && (
          <p role="alert" className="rounded-xl border border-destructive/30 p-4 text-sm">
            {missionsError}{' '}
            <button type="button" className="underline" onClick={() => void refreshMissions()}>Tentar novamente</button>
          </p>
        )}

        {mission ? (
          <>
            <header className="space-y-1.5">
              <div className="flex items-baseline gap-3">
                <h1 className="min-w-0 break-words font-display text-2xl font-semibold sm:text-3xl">{mission.name}</h1>
                <p className="shrink-0 text-xs font-medium text-muted-foreground">{STATUS_LABELS[getMissionState(mission)]}</p>
              </div>
              {mission.description && mission.description !== mission.name && (
                <p className="max-w-prose whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">
                  {mission.description}
                </p>
              )}
            </header>

            <section className="min-w-0 space-y-2 border-t border-border/60 pt-3">
              <h2 className="font-display text-sm font-medium">Detalhes da missão</h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm lg:grid-cols-4">
                <dl className="space-y-1">
                  <div>
                    <dt className="text-xs text-muted-foreground">Frequência</dt>
                    <dd>{scheduledDays.length
                      ? WEEK_DAYS.filter(day => scheduledDays.includes(day.value)).map(day => day.label).join(', ')
                      : 'Todos os dias'}</dd>
                  </div>
                  {mission.dailyTime && (
                    <div>
                      <dt className="text-xs text-muted-foreground">Horário</dt>
                      <dd className="tabular-nums">{mission.dailyTime}</dd>
                    </div>
                  )}
                </dl>
                <dl>
                  <dt className="text-xs text-muted-foreground">Prazo</dt>
                  <dd>{deadline && isValid(deadline) ? format(deadline, "d 'de' MMM 'de' yyyy", { locale: ptBR }) : 'Sem prazo'}</dd>
                </dl>
                <dl>
                  <dt className="text-xs text-muted-foreground">Dificuldade</dt>
                  <dd>{DIFFICULTIES[mission.difficulty - 1] ?? '—'}</dd>
                </dl>
                <dl>
                  <dt className="text-xs text-muted-foreground">XP previsto</dt>
                  <dd className="font-medium text-primary">+{mission.xpReward} XP</dd>
                </dl>
              </div>
              {mission.dailyAction && <p className="text-xs text-muted-foreground">O XP é creditado a cada ação diária confirmada.</p>}
            </section>
            {mission.dailyAction && (
              <div key={mission.id} className="grid items-start gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                <MissionDailySteps mission={mission} pendingCompletion={missionMutationPending}
                  onComplete={() => completeDailyAction(mission.id)} />
                <MissionHistoryCalendar mission={mission} />
              </div>
            )}
          </>
        ) : missionsLoading ? (
          <p role="status" className="text-sm text-muted-foreground">Carregando missão…</p>
        ) : !missionsError && (
          <h1 className="font-display text-xl">Missão não encontrada</h1>
        )}
      </div>
    </MainLayout>
  );
}
