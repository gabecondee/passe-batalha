import type { ComponentProps } from 'react';
import { StatTile } from '@/components/game/StatTile';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';

interface NutritionRewardDialogProps {
  open: boolean;
  onClose: () => void;
  meals?: number;
  onCloseAutoFocus?: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

export function NutritionRewardDialog({ open, onClose, meals = 0, onCloseAutoFocus }: NutritionRewardDialogProps) {
  return (
    <ResponsiveDialog
      title="Dieta do dia concluída!"
      description="Você completou todas as refeições previstas para hoje."
      open={open}
      onOpenChange={next => { if (!next) onClose(); }}
      onCloseAutoFocus={onCloseAutoFocus}
      closeLabel="Continuar"
      scrollBody
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <StatTile compact label="Refeições concluídas" value={meals} />
          <StatTile compact label="Progresso" value={100} formatValue={() => '100%'} />
        </div>
        <p className="text-sm font-semibold text-primary-text">+10 XP em Física</p>
      </div>
    </ResponsiveDialog>
  );
}
