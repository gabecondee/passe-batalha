import { Pencil } from 'lucide-react';
import { type Ref } from 'react';
import { PageSection } from '@/components/layout/PageSection';
import { Button } from '@/components/ui/button';
import { type MuscleDef } from '@/lib/workoutStorage';
import { MuscleIcon } from './MuscleIcon';

interface TrainingDaySetupProps {
  muscles: MuscleDef[];
  onEdit: () => void;
  editButtonRef: Ref<HTMLButtonElement>;
}

export function TrainingDaySetup({ muscles, onEdit, editButtonRef }: TrainingDaySetupProps) {
  return (
    <PageSection
      title="Músculos do dia"
      actions={<Button ref={editButtonRef} type="button" variant="outline" onClick={onEdit}><Pencil aria-hidden="true" /> Editar músculos</Button>}
    >
      {muscles.length === 0 ? (
        <p className="text-sm text-muted-foreground">Nenhum músculo selecionado</p>
      ) : (
        <ul className="flex flex-wrap gap-2">
          {muscles.map(muscle => (
            <li key={muscle.id} className="flex items-center gap-2 rounded-lg border border-border p-2 text-sm">
              <MuscleIcon id={muscle.id} className="size-8 shrink-0" />
              {muscle.name}
            </li>
          ))}
        </ul>
      )}
    </PageSection>
  );
}
