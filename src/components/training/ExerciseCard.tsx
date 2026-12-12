import { useId, useState } from 'react';
import { Check, ChevronDown, Plus, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import type { Exercise, ExerciseSet } from '@/lib/workoutStorage';

interface ExerciseCardProps {
  exercise: Exercise;
  onChange: (updated: Exercise) => void;
  onDelete: () => void;
  locked?: boolean;
}

export function ExerciseCard({ exercise, onChange, onDelete, locked = false }: ExerciseCardProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { sets } = exercise;
  const done = sets.filter(set => set.done).length;
  const firstSet = sets[0];

  function updateSet(index: number, patch: Partial<ExerciseSet>) {
    onChange({ ...exercise, sets: sets.map((set, i) => i === index ? { ...set, ...patch } : set) });
  }

  function addSet() {
    const last = sets.at(-1);
    onChange({ ...exercise, sets: [...sets, { reps: last?.reps ?? 10, weight: last?.weight ?? 0, done: false }] });
  }

  return (
    <Card className="min-w-0 space-y-3 p-3">
      <h3>
        <Button
          type="button"
          variant="ghost"
          className="h-auto w-full justify-between gap-2 whitespace-normal p-2 text-left"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(current => !current)}
        >
          <span className="min-w-0 space-y-1">
            <span className="block break-words text-base font-bold">{exercise.name}</span>
            {firstSet && (
              <span className="block text-sm font-normal text-muted-foreground">
                {sets.length} {sets.length === 1 ? 'série' : 'séries'} · {firstSet.reps} rep. · {firstSet.weight.toLocaleString('pt-BR')} kg
              </span>
            )}
          </span>
          <span className="flex shrink-0 items-center gap-2">
            <Badge variant={sets.length > 0 && done === sets.length ? 'success' : 'neutral'}>
              {sets.length > 0 && done === sets.length && <Check aria-hidden="true" />}
              <span className="sr-only">Séries concluídas: </span>{done}/{sets.length}
            </Badge>
            <ChevronDown aria-hidden="true" className={open ? 'rotate-180' : undefined} />
          </span>
        </Button>
      </h3>

      <div id={panelId} hidden={!open} className="space-y-3 border-t border-border pt-3">
        {sets.map((set, index) => (
          <fieldset key={index} className="min-w-0 space-y-2 rounded-lg border border-border p-2">
            <legend className="px-1 text-sm font-semibold">Série {index + 1}</legend>
            <div className="grid grid-cols-2 gap-2">
              <FormField label="Repetições">
                {field => <Input {...field} type="number" value={set.reps} onChange={event => updateSet(index, { reps: Number(event.target.value) || 0 })} />}
              </FormField>
              <FormField label="Peso (kg)">
                {field => <Input {...field} type="number" value={set.weight} onChange={event => updateSet(index, { weight: Number(event.target.value) || 0 })} />}
              </FormField>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button
                type="button"
                variant={set.done ? 'secondary' : 'outline'}
                disabled={locked}
                aria-pressed={set.done}
                onClick={() => updateSet(index, { done: !set.done })}
              >
                {set.done && <Check aria-hidden="true" />}
                {set.done ? 'Série concluída' : 'Marcar série'}
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={'Remover série ' + (index + 1)}
                onClick={() => onChange({ ...exercise, sets: sets.filter((_, i) => i !== index) })}
              >
                <Trash2 aria-hidden="true" />
              </Button>
            </div>
          </fieldset>
        ))}
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={addSet}><Plus aria-hidden="true" /> Adicionar série</Button>
          <Button type="button" variant="ghost" className="text-destructive" onClick={onDelete}>
            <Trash2 aria-hidden="true" /> Remover exercício
          </Button>
        </div>
      </div>
    </Card>
  );
}
