import { type ComponentProps } from 'react';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Badge } from '@/components/ui/badge';
import { RARITY_META } from '@/data/achievementsData';
import type { AchievementStatus } from '@/hooks/useAchievementsData';

interface AchievementDetailDialogProps {
  achievement: AchievementStatus | null;
  onClose: () => void;
  onCloseAutoFocus: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

const formatDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' });

export function AchievementDetailDialog({ achievement, onClose, onCloseAutoFocus }: AchievementDetailDialogProps) {
  if (!achievement) return null;

  const Icon = achievement.icon;
  const unlockedAt = achievement.unlockedAt ? new Date(achievement.unlockedAt) : null;
  const dateLabel = unlockedAt && Number.isFinite(unlockedAt.getTime())
    ? formatDate.format(unlockedAt)
    : null;

  return (
    <ResponsiveDialog
      open
      title={achievement.name}
      description="Conquista desbloqueada"
      onOpenChange={open => { if (!open) onClose(); }}
      onCloseAutoFocus={onCloseAutoFocus}
      scrollBody
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-full bg-muted">
            <Icon aria-hidden="true" className="size-6 text-muted-foreground" />
          </span>
          <span className="text-sm text-muted-foreground">Raridade: {RARITY_META[achievement.rarity].label}</span>
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold">Marco atingido</h3>
          <p className="break-words text-sm">{achievement.milestone}</p>
          <p className="break-words text-sm italic text-muted-foreground">{achievement.phrase}</p>
        </div>
        <Badge>{dateLabel ? `Desbloqueada em ${dateLabel}` : 'Data de desbloqueio não registrada'}</Badge>
      </div>
    </ResponsiveDialog>
  );
}
