import { Progress } from '@/components/ui/progress';

interface XpBarProps {
  currentXp: number;
  targetXp: number;
  level: number;
}

const formatNumber = new Intl.NumberFormat('pt-BR');

export function XpBar({ currentXp, targetXp, level }: XpBarProps) {
  const label = `${formatNumber.format(currentXp)} / ${formatNumber.format(targetXp)} XP`;
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="text-muted-foreground">Nível {level} → {level + 1}</span>
        <span className="font-semibold tabular-nums">{label}</span>
      </div>
      <Progress aria-label="Progresso de experiência" getValueLabel={() => label} value={currentXp} max={targetXp} />
    </div>
  );
}
