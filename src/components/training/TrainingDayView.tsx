import { useRef, useState } from 'react';
import { CheckCircle2, Play, Plus, Square } from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Exercise, MuscleDef, MuscleId } from '@/lib/workoutStorage';
import { AddExerciseDialog, type ExerciseDraft } from './AddExerciseDialog';
import { MuscleSelectorDialog } from './MuscleSelectorDialog';
import { TrainingDaySetup } from './TrainingDaySetup';
import { TrainingSessionSection } from './TrainingSessionSection';
import { WorkoutResultDialog } from './WorkoutResultDialog';

export interface TrainingResult {
  variant: 'success' | 'early-end';
  exercisesDone: number;
  exercisesTotal: number;
  durationMin: number;
}

interface TrainingDayViewProps {
  dayLabel: string;
  loading: boolean;
  readError: boolean;
  onRetry: () => void;
  started: boolean;
  completedToday: boolean;
  progress: number;
  exercises: Exercise[];
  muscles: MuscleId[];
  selectedMuscles: MuscleDef[];
  orderScope: string;
  orderReady: boolean;
  saveOrder: (ids: string[]) => Promise<void>;
  result: TrainingResult | null;
  onCloseResult: () => void;
  handleStartToggle: () => void;
  handleSaveMuscles: (ids: MuscleId[]) => void;
  handleAddExercise: (draft: ExerciseDraft) => void;
  handleUpdateExercise: (exercise: Exercise) => void;
  handleDeleteExercise: (id: string) => void;
}

export function TrainingDayView({
  dayLabel, loading, readError, onRetry, started, completedToday, progress, exercises, muscles, selectedMuscles,
  orderScope, orderReady, saveOrder, result, onCloseResult, handleStartToggle,
  handleSaveMuscles, handleAddExercise, handleUpdateExercise, handleDeleteExercise,
}: TrainingDayViewProps) {
  const [muscleOpen, setMuscleOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const primaryAction = useRef<HTMLButtonElement>(null);
  const addExerciseAction = useRef<HTMLButtonElement>(null);
  const editMusclesAction = useRef<HTMLButtonElement>(null);
  const pageContent = useRef<HTMLDivElement>(null);

  const addIsPrimary = !started && !completedToday && exercises.length === 0;
  const ActionIcon = addIsPrimary ? Plus : started ? Square : Play;
  const actionLabel = addIsPrimary ? 'Adicionar exercício' : started ? 'Encerrar treino' : 'Iniciar treino';
  const action = completedToday ? (
    <Badge variant="success"><CheckCircle2 aria-hidden="true" /> Treino concluído hoje</Badge>
  ) : (
    <Button
      ref={primaryAction}
      type="button"
      size="lg"
      className="mb-safe-area fixed inset-x-4 bottom-20 z-40 md:static md:mb-0 md:h-11"
      onClick={addIsPrimary ? () => setAddOpen(true) : handleStartToggle}
    >
      <ActionIcon aria-hidden="true" />
      {actionLabel}
    </Button>
  );

  return (
    <MainLayout>
      <div ref={pageContent} tabIndex={-1} className="mx-auto max-w-3xl space-y-6 pb-20 md:pb-0">
        <PageHeader title={dayLabel} backTo="/training" actions={loading || readError ? undefined : action} />
        {readError ? (
          <PageState state="error" title="Não foi possível carregar o treino do dia" onRetry={onRetry} />
        ) : loading ? (
          <PageState state="loading" label="Carregando treino do dia" />
        ) : (
          <>
            <TrainingDaySetup muscles={selectedMuscles} onEdit={() => setMuscleOpen(true)} editButtonRef={editMusclesAction} />
            <TrainingSessionSection
              muscles={selectedMuscles}
              progress={progress}
              locked={!started}
              orderScope={orderScope}
              order={{ exercises, ready: orderReady, save: saveOrder }}
              showAddAction={!addIsPrimary}
              onAdd={() => setAddOpen(true)}
              addButtonRef={addExerciseAction}
              onChange={handleUpdateExercise}
              onDelete={handleDeleteExercise}
            />
          </>
        )}
      </div>

      <MuscleSelectorDialog
        open={muscleOpen} onOpenChange={setMuscleOpen} selected={muscles} onSave={handleSaveMuscles}
        onCloseAutoFocus={event => {
          event.preventDefault();
          (editMusclesAction.current ?? pageContent.current)?.focus();
        }}
      />
      <AddExerciseDialog
        open={addOpen} onOpenChange={setAddOpen} onSave={handleAddExercise}
        onCloseAutoFocus={event => {
          event.preventDefault();
          (addExerciseAction.current ?? primaryAction.current ?? pageContent.current)?.focus();
        }}
      />
      <WorkoutResultDialog
        open={!!result}
        variant={result?.variant ?? 'success'}
        exercisesDone={result?.exercisesDone ?? 0}
        exercisesTotal={result?.exercisesTotal ?? 0}
        durationMin={result?.durationMin ?? 0}
        onClose={onCloseResult}
        onCloseAutoFocus={event => {
          event.preventDefault();
          (primaryAction.current ?? pageContent.current)?.focus();
        }}
      />
    </MainLayout>
  );
}
