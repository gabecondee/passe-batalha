import { useMemo, useRef, useState } from 'react';
import { Calendar, ChevronRight, Dumbbell, Plus, Ruler, Trash2, User, Weight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { TrainingPlanDialog, type TrainingPlan, type WeekDayKey } from '@/components/training/TrainingPlanDialog';
import { WorkoutHistoryDialog } from '@/components/training/WorkoutHistoryDialog';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useGame } from '@/contexts/GameContext';
import { useTraining, MUSCLES } from '@/lib/workoutStorage';

const DAY_LABELS: Record<WeekDayKey, string> = {
  D: 'Domingo',
  S1: 'Segunda',
  T: 'Terça',
  Q1: 'Quarta',
  Q2: 'Quinta',
  S2: 'Sexta',
  S3: 'Sábado',
};

const DAY_ORDER: WeekDayKey[] = ['S1', 'T', 'Q1', 'Q2', 'S2', 'S3', 'D'];

export default function Training() {
  const primaryAction = useRef<HTMLButtonElement>(null);
  const deletingPlan = useRef(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const { user } = useGame();
  const { plan, exercises, dayMuscles, isLoading, savePlan, deletePlan } = useTraining();

  const userAge = useMemo(() => {
    if (!user.birthDate) return null;
    const cleanDate = user.birthDate.slice(0, 10);
    const today = new Date();
    const birth = new Date(cleanDate + 'T00:00:00');
    if (isNaN(birth.getTime())) return null;
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
    return age >= 0 ? age : null;
  }, [user.birthDate]);

  async function handleSave(nextPlan: TrainingPlan) {
    await savePlan(nextPlan);
    toast.success('Plano salvo');
  }

  async function handleDeletePlan() {
    deletingPlan.current = true;
    await deletePlan();
    setConfirmDeleteOpen(false);
    toast.success('Plano excluído');
  }

  const sortedDays = plan?.days.slice().sort((a, b) => DAY_ORDER.indexOf(a) - DAY_ORDER.indexOf(b)) ?? [];
  const dayCount = plan?.days.length ?? 0;
  const planAction = plan ? 'Editar plano de treino' : 'Criar plano de treino';

  function musclesForDay(day: WeekDayKey) {
    const selected = dayMuscles[day];
    if (selected?.length) {
      return selected.map(id => MUSCLES.find(muscle => muscle.id === id)?.name).filter(Boolean).join(', ');
    }
    const count = exercises.filter(exercise => exercise.day_of_week === day).length;
    if (count === 0) return 'Sem exercícios';
    return `${count} ${count === 1 ? 'exercício' : 'exercícios'}`;
  }

  const name = (user.name || 'Não informado')
    .toLowerCase()
    .split(/\s+/)
    .map(word => word ? word[0].toUpperCase() + word.slice(1) : word)
    .join(' ');
  const age = userAge ?? plan?.age;
  const height = user.height || plan?.height;
  const weight = user.weight || plan?.weight;

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6 pb-16 md:pb-0">
        <PageHeader
          title="Treino"
          backTo="/inventory"
          actions={
            <>
              <WorkoutHistoryDialog />
              <TrainingPlanDialog
                initial={plan}
                onSave={handleSave}
                trigger={
                  <Button
                    ref={primaryAction}
                    type="button"
                    size="lg"
                    aria-disabled={isLoading || undefined}
                    onClick={event => { if (isLoading) event.preventDefault(); }}
                    className="mb-safe-area fixed inset-x-4 bottom-20 z-40 md:static md:mb-0 md:h-11"
                  >
                    {!plan && <Plus aria-hidden="true" />} {planAction}
                  </Button>
                }
              />
            </>
          }
        />

        <PageSection title="Perfil de treino">
          <Card className="flex flex-wrap items-start gap-3">
            <Avatar>
              {user.avatar && !user.avatar.includes('placeholder.svg') && <AvatarImage src={user.avatar} alt="" />}
              <AvatarFallback><User aria-hidden="true" className="size-6" /></AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 space-y-2">
              <p className="break-words font-bold">{name}</p>
              <dl className="flex flex-wrap gap-x-4 gap-y-2 text-sm tabular-nums">
                <div className="flex items-center gap-1">
                  <Calendar aria-hidden="true" className="size-4 text-muted-foreground" />
                  <dt className="sr-only">Idade</dt>
                  <dd>{age != null ? `${age} anos` : 'Idade não informada'}</dd>
                </div>
                <div className="flex items-center gap-1">
                  <Ruler aria-hidden="true" className="size-4 text-muted-foreground" />
                  <dt className="sr-only">Altura</dt>
                  <dd>{height ? `${(height / 100).toFixed(2).replace('.', ',')} m` : 'Altura não informada'}</dd>
                </div>
                <div className="flex items-center gap-1">
                  <Weight aria-hidden="true" className="size-4 text-muted-foreground" />
                  <dt className="sr-only">Peso</dt>
                  <dd>{weight ? `${weight.toLocaleString('pt-BR')} kg` : 'Peso não informado'}</dd>
                </div>
              </dl>
            </div>
          </Card>
        </PageSection>

        <PageSection
          title="Plano atual"
          description={dayCount > 0 ? `${dayCount} ${dayCount === 1 ? 'dia' : 'dias'} por semana` : undefined}
          actions={dayCount > 0 && !isLoading && (
            <AlertDialog open={confirmDeleteOpen} onOpenChange={setConfirmDeleteOpen}>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="ghost" size="icon" aria-label="Excluir plano de treino">
                  <Trash2 aria-hidden="true" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent
                className="w-11/12 max-w-sm rounded-2xl bg-card shadow-overlay motion-reduce:animate-none"
                onCloseAutoFocus={event => {
                  if (!deletingPlan.current) return;
                  event.preventDefault();
                  deletingPlan.current = false;
                  primaryAction.current?.focus();
                }}
              >
                <AlertDialogHeader>
                  <AlertDialogTitle>Excluir plano de treino?</AlertDialogTitle>
                  <AlertDialogDescription>
                    O plano, os exercícios cadastrados e os grupos musculares configurados serão excluídos.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="mt-0">Cancelar</AlertDialogCancel>
                  <AlertDialogAction
                    className={buttonVariants({ variant: 'destructive' })}
                    onClick={handleDeletePlan}
                  >
                    Excluir
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        >
          {isLoading ? (
            <PageState
              state="loading"
              label="Carregando plano de treino"
              skeleton={<Skeleton className="h-16 w-full rounded-2xl" />}
            />
          ) : dayCount === 0 ? (
            <PageState
              state="empty"
              title="Nenhum plano de treino"
              description="Crie um plano para organizar seus dias de treino."
              illustration={<Dumbbell className="size-6 text-muted-foreground" />}
            />
          ) : (
            <PageState state="content">
              <ul aria-label="Dias de treino" className="space-y-3">
                {sortedDays.map(day => (
                  <li key={day}>
                    <Card asChild variant="interactive">
                      <Link to={`/training/${day}`} className="flex items-center gap-3">
                        <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-muted">
                          <Dumbbell aria-hidden="true" className="size-5 text-muted-foreground" />
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="font-bold">{DAY_LABELS[day]}</p>
                          <p className="break-words text-sm text-muted-foreground">{musclesForDay(day)}</p>
                        </div>
                        <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
                      </Link>
                    </Card>
                  </li>
                ))}
              </ul>
            </PageState>
          )}
        </PageSection>
      </div>
    </MainLayout>
  );
}
