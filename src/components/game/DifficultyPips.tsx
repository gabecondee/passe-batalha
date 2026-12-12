import { MISSION_DIFFICULTIES } from '@/lib/missionDifficultyConfig';
import { cn } from '@/lib/utils';

export function DifficultyPips({ level, label }: { level: number; label?: string }) {
  const difficulty = MISSION_DIFFICULTIES.find(item => item.level === level);
  if (!difficulty) return <span className="text-sm text-muted-foreground">Dificuldade indefinida</span>;

  return (
    <span className="inline-flex items-center gap-2 text-sm text-foreground">
      <span aria-hidden="true" className="inline-flex gap-1">
        {[1, 2, 3, 4, 5].map(pip => (
          <span key={pip} className={cn('size-2 rounded-full border', pip <= level ? 'border-foreground bg-foreground' : 'border-muted-foreground')} />
        ))}
      </span>
      {label ?? difficulty.label}
    </span>
  );
}
