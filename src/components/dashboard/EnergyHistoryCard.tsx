import { useRef, useState, type ReactNode } from 'react';
import { parseISO } from 'date-fns';
import { ChevronRight, Zap } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEnergyHistory } from '@/hooks/useEnergyHistory';
import { energyChartDays, energyPeriodPage, recentEnergyPeriod, type EnergyPeriod } from '@/lib/energyHistory';
import { cn } from '@/lib/utils';

const shortDate = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit' });
const longDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' });
const periodDate = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
const averageFormat = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

const FILTERS = [
  { value: 7, label: '7 dias' },
  { value: 30, label: '30 dias' },
  { value: 'custom', label: 'Personalizado' },
] as const;

function showLatestDays(container: HTMLDivElement | null) {
  if (container) container.scrollLeft = container.scrollWidth;
}

function EnergyChart({ period, visiblePeriod = period, today, expanded = false }: {
  period: EnergyPeriod;
  visiblePeriod?: EnergyPeriod;
  today: string;
  expanded?: boolean;
}) {
  const query = useEnergyHistory(period);
  const [selectedDate, setSelectedDate] = useState<string>();

  if (query.isPending) return <p role="status" className="py-7 text-center text-xs text-muted-foreground">Carregando histórico…</p>;
  if (query.isError) return (
    <div className="flex items-center justify-center gap-2 py-5 text-xs text-muted-foreground" role="alert">
      <span>Histórico indisponível.</span>
      {expanded && <button type="button" onClick={() => void query.refetch()} className="underline">Tentar novamente</button>}
    </div>
  );

  const days = energyChartDays(visiblePeriod, query.data);
  const activeDay = days.find(day => day.date === selectedDate);
  const wide = days.length > 7;
  const hasEntries = days.some(day => day.level !== null);
  const dayPrompt = hasEntries ? 'Toque em um dia para ver sua nota.'
    : query.data.length ? 'Nenhum registro nestes dias.' : 'Nenhum registro neste período.';
  const average = query.data.length
    ? query.data.reduce((sum, entry) => sum + entry.energy_level, 0) / query.data.length
    : null;

  return (
    <>
      {expanded && (
        <div className="flex items-baseline justify-between gap-2 text-xs text-muted-foreground">
          <p>Nota diária · 0 a 10</p>
          <p aria-live="polite">Média <span className="ml-1 font-semibold tabular-nums text-amber-300">{average === null ? '—' : `${averageFormat.format(average)}/10`}</span></p>
        </div>
      )}
      <div key={visiblePeriod.end} ref={wide ? showLatestDays : undefined} className={cn(wide && 'overflow-x-auto pb-1')} aria-hidden={!expanded || undefined}>
        <ul className={cn('grid gap-1.5', wide ? 'grid-flow-col auto-cols-[minmax(2.5rem,1fr)]' : 'grid-flow-col auto-cols-fr')}>
          {days.map(({ day, date, level }) => {
            const label = `${longDate.format(day)}, ${level === null ? 'sem registro' : `${level} de 10`}`;
            const highlighted = date === (activeDay?.date ?? today);
            const column = (
              <>
                <span className={cn('flex w-full items-end justify-center border-b border-border/70', expanded && hasEntries ? 'h-24' : 'h-12')}>
                  <span
                    className={cn('w-[55%] max-w-7 rounded-t-md', level === null ? 'mb-1 h-px bg-muted-foreground/60' : highlighted ? 'bg-amber-300' : 'bg-amber-500/75')}
                    style={level === null ? undefined : { height: level === 0 ? 3 : `${level * 10}%` }}
                  />
                </span>
                <span className={cn('mt-1 block text-center text-[10px] tabular-nums', highlighted ? 'font-semibold text-amber-300' : 'text-muted-foreground')}>
                  {expanded ? shortDate.format(day) : day.getDate()}
                </span>
              </>
            );

            return (
              <li key={date}>
                {expanded ? (
                  <button type="button" className="w-full rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                    aria-label={label} aria-pressed={date === selectedDate} onClick={() => setSelectedDate(date)}>
                    {column}
                  </button>
                ) : column}
              </li>
            );
          })}
        </ul>
      </div>
      {expanded && (
        <p aria-live="polite" className="mt-2 min-h-5 text-xs text-muted-foreground">
          {activeDay ? `${shortDate.format(activeDay.day)} · ${activeDay.level === null ? 'Sem registro' : `${activeDay.level}/10`}` : dayPrompt}
        </p>
      )}
    </>
  );
}

function EnergyHistoryDetails({ today, recommendations }: { today: string; recommendations: ReactNode }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['value']>(7);
  const [draft, setDraft] = useState(() => recentEnergyPeriod(today, 7));
  const [customPeriod, setCustomPeriod] = useState(draft);
  const [editingCustom, setEditingCustom] = useState(true);
  const [page, setPage] = useState(0);
  const customFilterRef = useRef<HTMLButtonElement>(null);
  const period = filter === 'custom' ? customPeriod : recentEnergyPeriod(today, filter);
  const visiblePeriod = energyPeriodPage(period, page);

  return (
    <>
      <div role="group" aria-label="Período do histórico" className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
        {FILTERS.map(({ value, label }) => (
          <button key={value} ref={value === 'custom' ? customFilterRef : undefined} type="button" aria-pressed={filter === value}
            onClick={() => { setFilter(value); setPage(0); }}
            className={cn('rounded-md px-1 py-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
              filter === value ? 'bg-background text-amber-300 shadow-sm' : 'text-muted-foreground')}>
            {label}
          </button>
        ))}
      </div>

      {filter === 'custom' && editingCustom && (
        <form className="grid grid-cols-2 gap-2" onSubmit={event => {
          event.preventDefault();
          setCustomPeriod(draft);
          setPage(0);
          setEditingCustom(false);
          customFilterRef.current?.focus();
        }}>
          <label className="min-w-0 text-xs text-muted-foreground">
            Data inicial
            <Input className="mt-1 min-w-0 px-2 text-foreground [color-scheme:dark]" type="date" autoFocus required
              max={draft.end || today} value={draft.start}
              onChange={event => setDraft({ ...draft, start: event.target.value })} />
          </label>
          <label className="min-w-0 text-xs text-muted-foreground">
            Data final
            <Input className="mt-1 min-w-0 px-2 text-foreground [color-scheme:dark]" type="date" required
              min={draft.start} max={today} value={draft.end}
              onChange={event => setDraft({ ...draft, end: event.target.value })} />
          </label>
          <Button type="submit" variant="outline" size="sm" className="col-span-2 justify-self-end">Aplicar período</Button>
        </form>
      )}

      {filter === 'custom' && !editingCustom && (
        <div className="flex items-center justify-between gap-2 text-xs tabular-nums text-muted-foreground">
          <span>{periodDate.format(parseISO(customPeriod.start))} a {periodDate.format(parseISO(customPeriod.end))}</span>
          <Button type="button" variant="ghost" size="sm" className="px-1 text-xs text-amber-300" onClick={() => setEditingCustom(true)}>
            Editar<span className="sr-only"> período</span>
          </Button>
        </div>
      )}

      <div className="space-y-1">
        <EnergyChart key={`${period.start}/${period.end}`} period={period} visiblePeriod={visiblePeriod} today={today} expanded />
      </div>

      {filter === 'custom' && (page > 0 || visiblePeriod.start > period.start) && (
        <div className="flex justify-between gap-2" role="group" aria-label="Navegação do período">
          <Button type="button" variant="outline" size="sm" disabled={visiblePeriod.start === period.start} onClick={() => setPage(page + 1)}>Dias anteriores</Button>
          <Button type="button" variant="outline" size="sm" disabled={page === 0} onClick={() => setPage(page - 1)}>Dias seguintes</Button>
        </div>
      )}

      <details className="border-t border-border pt-3 text-xs">
        <summary className="cursor-pointer font-medium text-foreground">Recomendações para sua energia atual</summary>
        {recommendations}
      </details>
    </>
  );
}

export function EnergyHistoryCard({ today, level, maxLevel, recommendations }: {
  today: string;
  level: number;
  maxLevel: number;
  recommendations: ReactNode;
}) {
  const week = recentEnergyPeriod(today, 7);

  return (
    <Dialog>
      <section aria-label="Energia dos últimos 7 dias" className="relative mt-3 rounded-xl border border-border bg-card/70 p-3">
        <div className="mb-2 flex items-center gap-2">
          <Zap aria-hidden="true" className="size-5 text-amber-300" />
          <h2 className="text-xs font-medium text-foreground">Energia</h2>
          <span className="ml-auto text-xs font-semibold tabular-nums text-amber-300">{level}/{maxLevel}</span>
          <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
        </div>
        <EnergyChart period={week} today={today} />
        <DialogTrigger className="absolute inset-0 w-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Ver histórico de energia. Nível atual ${level} de ${maxLevel}`} />
      </section>

      <DialogContent className="w-[calc(100%-1.5rem)] max-w-lg max-h-[calc(100dvh-2rem)] grid-cols-[minmax(0,1fr)] gap-3 overflow-y-auto rounded-2xl p-4 sm:p-6">
        <DialogTitle className="pr-8 text-base">Histórico de energia</DialogTitle>
        <DialogDescription className="sr-only">Escolha um período e toque em um dia para ver a nota do check-in.</DialogDescription>
        <EnergyHistoryDetails today={today} recommendations={recommendations} />
      </DialogContent>
    </Dialog>
  );
}
