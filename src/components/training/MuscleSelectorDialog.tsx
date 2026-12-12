import { useEffect, useState, type ComponentProps } from 'react';
import { Check } from 'lucide-react';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { MUSCLES, type MuscleId } from '@/lib/workoutStorage';
import { MuscleIcon } from './MuscleIcon';

interface MuscleSelectorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selected: MuscleId[];
  onSave: (ids: MuscleId[]) => void;
  onCloseAutoFocus?: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

export function MuscleSelectorDialog({ open, onOpenChange, selected, onSave, onCloseAutoFocus }: MuscleSelectorDialogProps) {
  const [local, setLocal] = useState<MuscleId[]>(selected);

  useEffect(() => {
    if (open) setLocal(selected);
  }, [open, selected]);

  return (
    <ResponsiveDialog
      title="Editar músculos do dia"
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={onCloseAutoFocus}
      closeLabel="Cancelar"
      scrollBody
      actions={<Button type="button" onClick={() => {
        onSave(local);
        onOpenChange(false);
      }}>Salvar músculos</Button>}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground" role="status">
            {local.length} {local.length === 1 ? 'músculo selecionado' : 'músculos selecionados'}
          </p>
          <Button type="button" variant="ghost" disabled={local.length === 0} onClick={() => setLocal([])}>
            Limpar seleção
          </Button>
        </div>
        <ToggleGroup
          type="multiple"
          aria-label="Músculos do dia"
          value={local}
          onValueChange={values => setLocal(values.filter((value): value is MuscleId => MUSCLES.some(muscle => muscle.id === value)))}
          className="grid grid-cols-2 gap-2 sm:grid-cols-3"
        >
          {MUSCLES.map(muscle => (
            <ToggleGroupItem
              key={muscle.id}
              value={muscle.id}
              className="h-full flex-col gap-2 border border-border p-2 data-[state=on]:bg-muted data-[state=on]:text-foreground"
            >
              <MuscleIcon id={muscle.id} className="size-12" />
              <span className="flex flex-wrap items-center justify-center gap-1">
                {local.includes(muscle.id) && <Check aria-hidden="true" className="size-4" />}
                {muscle.name}
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </ResponsiveDialog>
  );
}
