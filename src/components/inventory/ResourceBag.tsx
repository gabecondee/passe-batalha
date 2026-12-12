import { useMemo, useRef, useState } from 'react';
import { CalendarDays, Plus } from 'lucide-react';
import { format } from 'date-fns';
import type { DateRange } from 'react-day-picker';
import { useFinances } from '@/hooks/useFinances';
import { AddTransactionDialog } from '@/components/inventory/AddTransactionDialog';
import { ExpenseBreakdown } from '@/components/inventory/ExpenseBreakdown';
import { TransactionTable } from '@/components/inventory/TransactionTable';
import { StatTile } from '@/components/game/StatTile';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES, INVESTMENT_CATEGORIES, type Transaction, type TransactionType } from '@/types/finance';
import { isInFinancePeriod } from '@/lib/financeDates';

type PeriodKey = 'all' | 'current' | 'custom';
type FinanceTab = 'all' | TransactionType;

const tabs: { value: FinanceTab; label: string; categoryType?: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'income', label: 'Entradas', categoryType: 'Entrada' },
  { value: 'expense', label: 'Saídas', categoryType: 'Saída' },
  { value: 'investment', label: 'Investimentos', categoryType: 'Investimento' },
];
const categoryLists = { income: INCOME_CATEGORIES, expense: EXPENSE_CATEGORIES, investment: INVESTMENT_CATEGORIES };
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function ResourceBag() {
  const { transactions, addTransaction, removeTransaction, updateTransaction } = useFinances();
  const [tab, setTab] = useState<FinanceTab>('all');
  const [category, setCategory] = useState('all');
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [period, setPeriod] = useState<PeriodKey>('all');
  const [range, setRange] = useState<DateRange | undefined>();
  const [rangeOpen, setRangeOpen] = useState(false);
  const createTrigger = useRef<HTMLButtonElement>(null);
  const editTrigger = useRef<HTMLButtonElement | null>(null);
  const filtered = useMemo(
    () => transactions.filter(transaction => isInFinancePeriod(transaction.date, period, range)),
    [transactions, period, range],
  );
  const sum = (type: TransactionType) => filtered.reduce(
    (total, transaction) => total + (transaction.type === type ? transaction.amount : 0), 0,
  );
  const totalIncome = sum('income');
  const totalExpenses = sum('expense');
  const totalInvestments = sum('investment');
  const balance = totalIncome - totalExpenses;
  const categories = tabs.flatMap(({ value, categoryType }) => {
    if (value === 'all' || (tab !== 'all' && value !== tab)) return [];
    // Categories from different transaction types can share the same value.
    return categoryLists[value].map(item => ({ ...item, key: `${value}:${item.value}`, categoryType }));
  });
  const visible = filtered
    .filter(transaction => (tab === 'all' || transaction.type === tab)
      && (category === 'all' || `${transaction.type}:${transaction.category}` === category))
    .sort((a, b) => b.date.getTime() - a.date.getTime());
  const rangeLabel = range?.from
    ? `${format(range.from, 'dd/MM/yy')}${range.to ? ` – ${format(range.to, 'dd/MM/yy')}` : ' em diante'}`
    : 'Personalizado';

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-16 md:pb-0">
      <PageHeader title="Finanças" backTo="/inventory" actions={
        <Button
          ref={createTrigger}
          type="button"
          size="lg"
          aria-haspopup="dialog"
          className="mb-safe-area fixed inset-x-4 bottom-20 z-40 md:static md:mb-0 md:h-11"
          onClick={() => setCreateOpen(true)}
        >
          <Plus aria-hidden="true" /> Registrar lançamento
        </Button>
      } />

      <section aria-label="Resumo financeiro" className="space-y-3">
        <div role="group" aria-label="Período do resumo, da lista e do gráfico" className="flex flex-wrap gap-2">
          <Button variant={period === 'all' ? 'secondary' : 'outline'} aria-pressed={period === 'all'} onClick={() => setPeriod('all')}>
            Todo o período
          </Button>
          <Button variant={period === 'current' ? 'secondary' : 'outline'} aria-pressed={period === 'current'} onClick={() => setPeriod('current')}>
            Mês atual
          </Button>
          <Popover open={rangeOpen} onOpenChange={setRangeOpen}>
            <PopoverTrigger asChild>
              <Button variant={period === 'custom' ? 'secondary' : 'outline'} aria-pressed={period === 'custom'}>
                <CalendarDays aria-hidden="true" />
                {period === 'custom' ? rangeLabel : 'Personalizado'}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="range"
                touchTargets
                captionLayout="dropdown-buttons"
                fromYear={2020}
                toYear={new Date().getFullYear() + 1}
                selected={range}
                onSelect={selected => {
                  setRange(selected);
                  if (selected?.from) setPeriod('custom');
                }}
                numberOfMonths={1}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          <StatTile label="Saldo do período" value={balance} formatValue={currency.format} compact />
          <StatTile label="Entradas" value={totalIncome} formatValue={currency.format} compact />
          <StatTile label="Saídas" value={totalExpenses} formatValue={currency.format} compact />
          <StatTile label="Investimentos" value={totalInvestments} formatValue={currency.format} compact />
        </div>
      </section>

      <section aria-labelledby="finance-entries">
        <h2 id="finance-entries" className="mb-3 text-lg font-bold">Lançamentos</h2>
        <Tabs value={tab} onValueChange={value => {
          const selected = tabs.find(item => item.value === value);
          if (!selected) return;
          setTab(selected.value);
          setCategory('all');
        }}>
          <TabsList aria-label="Tipos de lançamento" className="grid h-auto w-full grid-cols-2 gap-1 sm:grid-cols-4">
            {tabs.map(item => (
              <TabsTrigger key={item.value} value={item.value} className="min-h-11 px-2">{item.label}</TabsTrigger>
            ))}
          </TabsList>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">{visible.length} {visible.length === 1 ? 'lançamento' : 'lançamentos'}</p>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger aria-label="Filtrar por categoria" className="w-full sm:w-64"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as categorias</SelectItem>
                {categories.map(item => (
                  <SelectItem key={item.key} value={item.key}>
                    {tab === 'all' ? `${item.label} · ${item.categoryType}` : item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <TabsContent value={tab} className="space-y-3">
            {visible.length > 0 ? (
              <PageState state="content">
                <TransactionTable transactions={visible} onEdit={(transaction, trigger) => {
                  editTrigger.current = trigger;
                  setEditing(transaction);
                  setEditOpen(true);
                }} />
                {category !== 'all' && (
                  <p className="flex flex-wrap justify-between gap-2 text-sm">
                    <span className="text-muted-foreground">Subtotal da categoria</span>
                    <span className="font-bold tabular-nums">{currency.format(visible.reduce((total, item) => total + item.amount, 0))}</span>
                  </p>
                )}
              </PageState>
            ) : (
              <PageState state="empty" title="Nenhum lançamento neste recorte"
                description="Altere os filtros ou use Registrar lançamento para incluir um registro." />
            )}
          </TabsContent>
        </Tabs>
      </section>

      <ExpenseBreakdown transactions={filtered} />
      <AddTransactionDialog
        type={tab === 'all' ? 'expense' : tab}
        open={createOpen}
        onOpenChange={setCreateOpen}
        onAdd={addTransaction}
        onCloseAutoFocus={event => {
          event.preventDefault();
          createTrigger.current?.focus();
        }}
      />
      <AddTransactionDialog
        type={editing?.type ?? 'expense'}
        open={editOpen}
        onOpenChange={setEditOpen}
        initial={editing ?? undefined}
        onUpdate={updateTransaction}
        onDelete={id => {
          editTrigger.current = null;
          void removeTransaction(id);
        }}
        onCloseAutoFocus={event => {
          event.preventDefault();
          const trigger = editTrigger.current;
          if (trigger?.isConnected) trigger.focus();
          else createTrigger.current?.focus();
        }}
      />
    </div>
  );
}
