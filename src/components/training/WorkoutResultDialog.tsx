import { type ComponentProps } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { StatTile } from '@/components/game/StatTile';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Badge } from '@/components/ui/badge';

interface WorkoutResultDialogProps {
  open: boolean;
  variant: 'success' | 'early-end';
  exercisesDone: number;
  exercisesTotal: number;
  durationMin: number;
  onClose: () => void;
  onCloseAutoFocus?: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

export function WorkoutResultDialog({
  open, variant, exercisesDone, exercisesTotal, durationMin, onClose, onCloseAutoFocus,
}: WorkoutResultDialogProps) {
  const completed = variant === 'success';

  return (
    <ResponsiveDialog
      title={completed ? 'Treino concluído' : 'Treino encerrado'}
      description={completed
        ? 'Você completou todas as séries do treino.'
        : 'Você encerrou o treino antes de completar todas as séries.'}
      open={open}
      onOpenChange={open => { if (!open) onClose(); }}
      onCloseAutoFocus={onCloseAutoFocus}
      closeLabel="Continuar"
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <StatTile compact label="Exercícios" value={exercisesDone} formatValue={value => value + ' de ' + exercisesTotal} />
          <StatTile compact label="Duração" value={durationMin} formatValue={value => value + ' min'} />
        </div>
        {completed ? (
          <Badge variant="primary"><CheckCircle2 aria-hidden="true" /> +10 XP na área Física</Badge>
        ) : (
          <p className="text-sm text-muted-foreground">Conclua todas as séries para ganhar XP.</p>
        )}
      </div>
    </ResponsiveDialog>
  );
}
