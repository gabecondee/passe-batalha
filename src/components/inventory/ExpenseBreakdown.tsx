import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PageState } from '@/components/layout/PageState';
import { getCategoryDef, type Transaction } from '@/types/finance';

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const percent = new Intl.NumberFormat('pt-BR', { style: 'percent', maximumFractionDigits: 1 });

export function ExpenseBreakdown({ transactions }: { transactions: Transaction[] }) {
  const [open, setOpen] = useState(false);
  const contentId = useId();
  const grouped = new Map<string, number>();
  for (const transaction of transactions) {
    if (transaction.type === 'expense') {
      grouped.set(transaction.category, (grouped.get(transaction.category) ?? 0) + transaction.amount);
    }
  }
  const expenses = Array.from(grouped, ([category, value]) => ({
    category,
    value,
    label: getCategoryDef('expense', category)?.label ?? category,
  })).filter(item => item.value > 0).sort((a, b) => b.value - a.value);
  const total = expenses.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card asChild>
      <section aria-labelledby={`${contentId}-title`}>
        <div className="flex items-center justify-between gap-2">
          <h2 id={`${contentId}-title`} className="text-lg font-bold">Saídas por categoria</h2>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 md:hidden"
            aria-label={open ? 'Recolher saídas por categoria' : 'Expandir saídas por categoria'}
            aria-expanded={open}
            aria-controls={contentId}
            onClick={() => setOpen(!open)}
          >
            <ChevronDown aria-hidden="true" className={cn(open && 'rotate-180')} />
          </Button>
        </div>
        <div id={contentId} className={cn('mt-3 md:block', !open && 'hidden')}>
          {expenses.length > 0 ? (
            <ul aria-label="Distribuição das saídas do período" className="space-y-3">
              {expenses.map(item => {
                const share = item.value / total;
                return (
                  <li key={item.category} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
                      <span className="min-w-0 break-words font-semibold">{item.label}</span>
                      <span className="tabular-nums">
                        {currency.format(item.value)} <span aria-hidden="true">· </span>
                        <span className="text-muted-foreground">{percent.format(share)}</span>
                      </span>
                    </div>
                    <Progress value={share * 100} aria-hidden="true" />
                  </li>
                );
              })}
            </ul>
          ) : (
            <PageState state="empty" title="Nenhuma saída neste período" description="Selecione outro período para consultar a distribuição." />
          )}
        </div>
      </section>
    </Card>
  );
}
