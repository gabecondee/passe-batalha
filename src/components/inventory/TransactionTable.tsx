import { ArrowDownLeft, ArrowUpRight, Pencil, PiggyBank } from 'lucide-react';
import { format } from 'date-fns';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { getCategoryDef, type Transaction } from '@/types/finance';

interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction, trigger: HTMLButtonElement) => void;
}

const types = {
  income: { label: 'Entrada', Icon: ArrowDownLeft, sign: '+ ', amountColor: 'text-success' },
  expense: { label: 'Saída', Icon: ArrowUpRight, sign: '− ', amountColor: 'text-destructive' },
  investment: { label: 'Investimento', Icon: PiggyBank, sign: '', amountColor: 'text-foreground' },
};
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function TransactionTable({ transactions, onEdit }: TransactionTableProps) {
  return (
    <ul className="space-y-2">
      {transactions.map(transaction => {
        const { label, Icon, sign, amountColor } = types[transaction.type];
        const category = getCategoryDef(transaction.type, transaction.category);
        return (
          <li key={transaction.id}>
            <Card variant="interactive" asChild className="flex w-full items-start gap-3 p-3 text-left md:p-4">
              <button type="button" aria-haspopup="dialog"
                aria-label={`Editar ${label.toLowerCase()}: ${transaction.description}`}
                onClick={event => onEdit(transaction, event.currentTarget)}>
                <Icon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1 space-y-1">
                  <span className="block break-words font-bold">{transaction.description}</span>
                  <span className="block break-words text-sm text-muted-foreground">
                    {label} · {category?.label ?? transaction.category} · {format(transaction.date, 'dd/MM/yyyy')}
                  </span>
                  <span className={cn('block break-words font-bold tabular-nums', amountColor)}>
                    {sign}{currency.format(transaction.amount)}
                  </span>
                </span>
                <Pencil aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              </button>
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
