import { Dumbbell, Plus } from 'lucide-react';
import { type ComponentProps, type Ref } from 'react';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { type Exercise, type MuscleDef } from '@/lib/workoutStorage';
import { ExerciseCard } from './ExerciseCard';
import { ExerciseOrder } from './ExerciseOrder';

interface TrainingSessionSectionProps {
  muscles: MuscleDef[];
  progress: number;
  locked: boolean;
  orderScope: string;
  order: Pick<ComponentProps<typeof ExerciseOrder>, 'exercises' | 'ready' | 'save'>;
  showAddAction: boolean;
  onAdd: () => void;
  addButtonRef: Ref<HTMLButtonElement>;
  onChange: (exercise: Exercise) => void;
  onDelete: (id: string) => void;
}

export function TrainingSessionSection({
  muscles, progress, locked, orderScope, order, showAddAction, onAdd, addButtonRef, onChange, onDelete,
}: TrainingSessionSectionProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="font-semibold">Progresso</span>
          <span className="tabular-nums text-muted-foreground">{progress}%</span>
        </div>
        <Progress value={progress} aria-label="Progresso do treino" />
      </div>
      <PageSection
        title="Exercícios"
        actions={showAddAction ? (
          <Button ref={addButtonRef} type="button" variant="outline" onClick={onAdd}>
            <Plus aria-hidden="true" /> Adicionar exercício
          </Button>
        ) : undefined}
      >
        {order.exercises.length === 0 ? (
          <PageState
            state="empty"
            illustration={<Dumbbell className="size-6 text-muted-foreground" />}
            title={muscles.length ? 'Treino de ' + muscles.map(muscle => muscle.name).join(', ') : 'Nenhum exercício'}
            description={muscles.length
              ? 'Foco do dia: ' + muscles.map(muscle => muscle.name).join(' · ') + '. Adicione seu primeiro exercício.'
              : 'Adicione seu primeiro exercício.'}
          />
        ) : (
          <PageState state="content">
            <ExerciseOrder
              key={orderScope}
              {...order}
              renderExercise={exercise => (
                <ExerciseCard
                  exercise={exercise}
                  onChange={onChange}
                  onDelete={() => onDelete(exercise.id)}
                  locked={locked}
                />
              )}
            />
          </PageState>
        )}
      </PageSection>
    </div>
  );
}
