import { Heart } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export function BossHealthBar({ value }: { value: number }) {
  const percentage = value.toLocaleString('pt-BR', { maximumFractionDigits: 1 });

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2 text-sm font-bold">
        <span className="flex items-center gap-2">
          <Heart aria-hidden="true" className="size-4 text-destructive" />
          Vida do chefão
        </span>
        <span className="tabular-nums">{percentage}%</span>
      </div>
      <Progress aria-label="Vida do chefão" value={value} getValueLabel={() => `${percentage}%`} indicatorVariant="destructive" />
    </div>
  );
}
