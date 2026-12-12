import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatTileProps {
  label: string;
  value: number | null;
  compact?: boolean;
  unavailableLabel?: string;
  formatValue?: (value: number) => string;
}

export function StatTile({ label, value, compact = false, unavailableLabel, formatValue }: StatTileProps) {
  return (
    <Card className={compact ? 'p-2 md:p-3' : undefined}>
      <dl>
        <dt className={cn('text-muted-foreground', compact ? 'text-xs font-semibold' : 'text-sm')}>{label}</dt>
        <dd
          aria-label={value === null ? unavailableLabel : undefined}
          className={cn('break-words tabular-nums', compact ? 'text-base font-bold leading-tight md:text-lg' : 'text-3xl font-extrabold')}
        >
          {value === null ? '—' : (formatValue?.(value) ?? value.toLocaleString('pt-BR'))}
        </dd>
      </dl>
    </Card>
  );
}
