import { useEffect, useId, useState, type ComponentProps } from 'react';
import { NumberStepper } from '@/components/layout/NumberStepper';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';

export interface ExerciseDraft {
  name: string;
  sets: number;
  reps: number;
  weight: number;
}

interface AddExerciseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (draft: ExerciseDraft) => void;
  onCloseAutoFocus?: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

const numericFields = [
  { key: 'weight', label: 'Peso inicial (kg)', min: 0, max: 500, step: 2.5 },
  { key: 'reps', label: 'Repetições', min: 1, max: 100, step: 1 },
  { key: 'sets', label: 'Séries', min: 1, max: 20, step: 1 },
] as const;

const initialDraft: ExerciseDraft = { name: '', sets: 3, reps: 10, weight: 20 };

export function AddExerciseDialog({ open, onOpenChange, onSave, onCloseAutoFocus }: AddExerciseDialogProps) {
  const formId = useId();
  const [draft, setDraft] = useState(initialDraft);

  useEffect(() => {
    if (open) setDraft(initialDraft);
  }, [open]);

  return (
    <ResponsiveDialog
      title="Novo exercício"
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={onCloseAutoFocus}
      closeLabel="Cancelar"
      scrollBody
      actions={<Button type="submit" form={formId} disabled={!draft.name.trim()}>Salvar exercício</Button>}
    >
      <form id={formId} noValidate className="space-y-4" onSubmit={event => {
        event.preventDefault();
        const name = draft.name.trim();
        if (!name) return;
        onSave({ ...draft, name });
        onOpenChange(false);
      }}>
        <FormField label="Nome do exercício">
          {field => (
            <Input
              {...field}
              required
              value={draft.name}
              placeholder="Ex.: remada pronada"
              onChange={event => setDraft(current => ({ ...current, name: event.target.value }))}
            />
          )}
        </FormField>
        {numericFields.map(({ key, label, min, max, step }) => (
          <NumberStepper
            key={key}
            editable
            label={label}
            value={String(draft[key])}
            min={min}
            max={max}
            step={step}
            inputStep={key === 'weight' ? 0.1 : 1}
            parseAdjustmentValue={Number}
            formatAdjustmentValue={value => String(Number(value.toFixed(1)))}
            onChange={value => {
              const number = Number(value);
              if (Number.isFinite(number)) {
                setDraft(current => ({ ...current, [key]: Math.min(max, Math.max(min, number)) }));
              }
            }}
          />
        ))}
      </form>
    </ResponsiveDialog>
  );
}
