import { useRef, useState, type ReactNode } from 'react';
import { Reorder, useDragControls } from 'framer-motion';
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ReorderButton } from '@/components/game/ReorderButton';
import type { Exercise } from '@/lib/workoutStorage';
import { applyExerciseOrder } from '@/hooks/useTrainingExerciseOrder';
import { cn } from '@/lib/utils';

function ExerciseRow({ exercise, index, count, editing, saving, move, finish, children }: {
  exercise: Exercise;
  index: number;
  count: number;
  editing: boolean;
  saving: boolean;
  move: (offset: number) => void;
  finish: () => void;
  children: ReactNode;
}) {
  const controls = useDragControls();
  const atStart = index === 0;
  const atEnd = index === count - 1;
  return (
    <Reorder.Item value={exercise.id} dragListener={false} dragControls={controls}
      onDragEnd={finish} className="relative flex items-start gap-1">
      {editing && (
        <span aria-hidden="true" onPointerDown={event => { if (!saving) controls.start(event); }}
          className="flex size-11 shrink-0 touch-none cursor-grab items-center justify-center text-muted-foreground active:cursor-grabbing">
          <GripVertical className="size-4" />
        </span>
      )}
      <div className="min-w-0 flex-1">{children}</div>
      {editing && (
        <div className="flex shrink-0 flex-col">
          <Button type="button" variant="ghost" size="icon"
            className={cn('size-11 disabled:opacity-100', atStart && 'text-muted-foreground')}
            aria-label={`Subir exercício ${exercise.name}`} disabled={saving || atStart}
            onClick={() => move(-1)}>
            <ArrowUp aria-hidden="true" className="size-4" />
          </Button>
          <Button type="button" variant="ghost" size="icon"
            className={cn('size-11 disabled:opacity-100', atEnd && 'text-muted-foreground')}
            aria-label={`Descer exercício ${exercise.name}`} disabled={saving || atEnd}
            onClick={() => move(1)}>
            <ArrowDown aria-hidden="true" className="size-4" />
          </Button>
        </div>
      )}
    </Reorder.Item>
  );
}

export function ExerciseOrder({ exercises, ready, save, renderExercise }: {
  exercises: Exercise[];
  ready: boolean;
  save: (ids: string[]) => Promise<void>;
  renderExercise: (exercise: Exercise) => ReactNode;
}) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState<string[] | null>(null);
  const draft = useRef<string[] | null>(null);
  const pending = useRef(false);
  const enabled = ready && exercises.length > 1;
  const reordering = enabled && editing;
  const visible = preview ? applyExerciseOrder(exercises, preview) : exercises;
  const ids = visible.map(exercise => exercise.id);

  function previewOrder(next: string[]) {
    if (!reordering || pending.current) return;
    draft.current = next;
    setPreview(next);
  }

  async function finish() {
    if (!draft.current || pending.current) return;
    const next = applyExerciseOrder(exercises, draft.current).map(exercise => exercise.id);
    pending.current = true;
    setSaving(true);
    try {
      if (next.some((id, index) => id !== exercises[index].id)) await save(next);
    } catch {
      // The save hook displays the error. Discard the preview to restore the saved order.
    } finally {
      draft.current = null;
      pending.current = false;
      setPreview(null);
      setSaving(false);
    }
  }

  function move(index: number, offset: number) {
    const target = index + offset;
    if (!reordering || pending.current || target < 0 || target >= ids.length) return;
    const next = [...ids];
    [next[index], next[target]] = [next[target], next[index]];
    previewOrder(next);
    void finish();
  }

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">{exercises.length} no total</span>
        {enabled && (
          <ReorderButton reordering={reordering} disabled={saving || preview !== null}
            className="disabled:opacity-100"
            onClick={() => setEditing(value => !value)} />
        )}
      </div>
      <Reorder.Group axis="y" values={ids} onReorder={previewOrder} aria-label="Exercícios do treino"
        className="space-y-2.5">
        {visible.map((exercise, index) => (
          <ExerciseRow key={exercise.id} exercise={exercise} index={index} count={ids.length}
            editing={reordering} saving={saving} move={offset => move(index, offset)}
            finish={() => void finish()}>
            {renderExercise(exercise)}
          </ExerciseRow>
        ))}
      </Reorder.Group>
    </>
  );
}
