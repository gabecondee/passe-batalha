import { Card } from '@/components/ui/card';

export function StatTile({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <dl>
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="text-3xl font-extrabold tabular-nums">{value.toLocaleString('pt-BR')}</dd>
      </dl>
    </Card>
  );
}
