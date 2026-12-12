import { Lock } from 'lucide-react';
import type { AchievementStatus } from '@/hooks/useAchievementsData';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { RARITY_META } from '@/data/achievementsData';

interface AchievementCardProps {
  achievement: AchievementStatus;
  onOpen: (trigger: HTMLButtonElement) => void;
}

export function AchievementCard({ achievement, onOpen }: AchievementCardProps) {
  const Icon = achievement.icon;
  const content = (
    <span className="flex h-full flex-col items-center gap-2 text-center">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-muted">
        <Icon aria-hidden="true" className="size-6 text-muted-foreground" />
      </span>
      <span className="break-words text-sm font-bold">{achievement.name}</span>
      <span className="text-xs text-muted-foreground">{RARITY_META[achievement.rarity].label}</span>
      {!achievement.unlocked && <Badge><Lock aria-hidden="true" className="size-4" />Bloqueada</Badge>}
    </span>
  );

  if (!achievement.unlocked) return <Card className="min-w-0">{content}</Card>;

  return (
    <Card asChild variant="interactive" className="min-h-11 min-w-0">
      <button type="button" onClick={event => onOpen(event.currentTarget)}>
        {content}
      </button>
    </Card>
  );
}
