import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { addDays, eachDayOfInterval, format, parseISO } from 'date-fns';
import { ChevronRight, Droplet, GlassWater } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import type { NutritionDay } from '@/hooks/useNutritionDay';

const periods = [
  { days: 7, label: '7 dias' },
  { days: 30, label: '30 dias' },
  { days: 365, label: 'Último ano' },
] as const;

const litersFormat = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
const litersLabel = (value: number) => `${litersFormat.format(value)} L`;
const fullDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' });

function showLatestDays(node: HTMLDivElement | null) {
  if (node) node.scrollLeft = node.scrollWidth;
}

function WaterPeriod({ day, days, summaryOnly = false }: { day?: NutritionDay; days: number; summaryOnly?: boolean }) {
  const { user } = useAuth();
  const today = day?.day;
  const rangeEnd = today ? parseISO(today) : null;
  const start = rangeEnd ? format(addDays(rangeEnd, 1 - days), 'yyyy-MM-dd') : undefined;
  const { data, isError, refetch } = useQuery({
    queryKey: ['water-history', user?.id, start, today],
    enabled: Boolean(user && start && today),
    queryFn: async ({ signal }) => {
      if (!user || !start || !today) throw new Error('Período de hidratação indisponível.');
      const { data, error } = await supabase.from('nutrition_days').select('day,water')
        .eq('user_id', user.id).gte('day', start).lt('day', today).abortSignal(signal);
      if (error) throw error;
      return data;
    },
  });
  const [selectedKey, setSelectedKey] = useState<string>();

  if (isError) return (
    <div role="alert" className="flex justify-center gap-2 py-5 text-xs text-muted-foreground">
      <span>Histórico indisponível.</span>
      {!summaryOnly && <button type="button" className="underline" onClick={() => void refetch()}>Tentar novamente</button>}
    </div>
  );
  if (!day || !start || !rangeEnd || !data) return (
    <p role="status" className="py-5 text-center text-xs text-muted-foreground">Carregando histórico…</p>
  );

  const byDay = new Map(data.map(row => [row.day, row.water.length / 2]));
  byDay.set(day.day, day.water.length / 2);
  const dailyAverage = Array.from(byDay.values()).reduce((sum, value) => sum + value, 0) / byDay.size;
  const summary = (
    <p className="text-xs text-muted-foreground">
      {summaryOnly ? 'Média diária nos últimos 7 dias' : 'Média diária do período'}
      <span className="ml-2 font-semibold tabular-nums text-sky-300">{litersLabel(dailyAverage)}</span>
    </p>
  );
  if (summaryOnly) return summary;

  const dates = eachDayOfInterval({ start: parseISO(start), end: rangeEnd });
  const monthly = days === 365;
  const groups = new Map<string, { label: string; description: string; sum: number; count: number }>();
  for (const date of dates) {
    const key = format(date, monthly ? 'yyyy-MM' : 'yyyy-MM-dd');
    const value = byDay.get(format(date, 'yyyy-MM-dd'));
    const group = groups.get(key) ?? {
      label: format(date, monthly ? 'MM/yy' : 'dd/MM'),
      description: monthly ? format(date, 'MM/yyyy') : fullDate.format(date),
      sum: 0,
      count: 0,
    };
    if (value !== undefined) {
      group.sum += value;
      group.count++;
    }
    groups.set(key, group);
  }
  const columns = Array.from(groups, ([key, group]) => ({
    key, label: group.label, description: group.description,
    value: group.count ? group.sum / group.count : null,
  }));
  const max = Math.max(1, ...columns.map(column => column.value ?? 0));
  const active = columns.find(column => column.key === selectedKey);
  const highlighted = active?.key ?? (monthly ? day.day.slice(0, 7) : day.day);
  const wide = columns.length > 7;

  return (
    <>
      {summary}
      <div key={today} ref={wide ? showLatestDays : undefined}
        className={cn(wide && 'overflow-x-auto pb-1')}>
        <ul className={cn('grid grid-flow-col gap-1.5', wide ? 'auto-cols-[minmax(2.5rem,1fr)]' : 'auto-cols-fr')}>
          {columns.map(({ key, label, description, value }) => {
            const selected = key === highlighted;
            const column = (
              <>
                <span className="flex h-24 w-full items-end justify-center border-b border-border/70">
                  {value === null ? <span className="mb-1 h-px w-[55%] max-w-7 bg-muted-foreground/60" /> :
                    <span className={cn('w-[55%] max-w-7 rounded-t-md', selected ? 'bg-sky-300' : 'bg-sky-500/75')}
                      style={{ height: value === 0 ? 3 : `${value / max * 100}%` }} />}
                </span>
                <span className={cn('mt-1 block text-center text-[10px] tabular-nums',
                  selected ? 'font-semibold text-sky-300' : 'text-muted-foreground')}>{label}</span>
              </>
            );
            return (
              <li key={key}>
                <button type="button" className="w-full rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-300"
                  aria-label={`${description}, ${value === null ? 'sem registro' : litersLabel(value)}`}
                  aria-pressed={active?.key === key} onClick={() => setSelectedKey(key)}>{column}</button>
              </li>
            );
          })}
        </ul>
      </div>
      <p aria-live="polite" className="min-h-5 text-xs text-muted-foreground">
        {active ? `${active.description} · ${active.value === null ? 'Sem registro' : litersLabel(active.value)}`
          : monthly ? 'Toque em um mês para ver a média.' : 'Toque em um dia para ver o total.'}
      </p>
    </>
  );
}

function WaterHistoryCard({ day }: { day?: NutritionDay }) {
  const [period, setPeriod] = useState<(typeof periods)[number]['days']>(7);
  const total = day ? litersLabel(day.water.length / 2) : '—';

  return (
    <Dialog>
      <section aria-label="Ingestão de água dos últimos 7 dias" className="relative rounded-xl border border-border bg-card/70 p-3">
        <div className="mb-2 flex items-center gap-2">
          <Droplet aria-hidden="true" className="size-5 text-sky-300" />
          <h3 className="text-xs font-medium text-foreground">Histórico de água</h3>
          <span className="ml-auto text-xs font-semibold tabular-nums text-sky-300">{total} hoje</span>
          <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
        </div>
        <WaterPeriod day={day} days={7} summaryOnly />
        <DialogTrigger className="absolute inset-0 w-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          aria-label={`Ver histórico de ingestão de água. Total de hoje: ${total}`} />
      </section>

      <DialogContent className="w-[calc(100%-1.5rem)] max-w-lg max-h-[calc(100dvh-2rem)] grid-cols-[minmax(0,1fr)] gap-3 overflow-y-auto rounded-2xl p-4 sm:p-6">
        <DialogTitle className="pr-8 text-base">Histórico de ingestão de água</DialogTitle>
        <DialogDescription>A média considera os dias registrados. Na visão anual, cada barra mostra a média diária do mês.</DialogDescription>
        <div role="group" aria-label="Período do histórico" className="grid grid-cols-3 gap-1 rounded-lg bg-muted p-1">
          {periods.map(({ days, label }) => (
            <button key={days} type="button" aria-pressed={period === days} onClick={() => setPeriod(days)}
              className={cn('rounded-md px-1 py-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-300',
                period === days ? 'bg-background text-sky-300 shadow-sm' : 'text-muted-foreground')}>{label}</button>
          ))}
        </div>
        <WaterPeriod key={period} day={day} days={period} />
      </DialogContent>
    </Dialog>
  );
}

export function WaterIntake({ day, pending, onCheck }: { day?: NutritionDay; pending: boolean; onCheck: (slot: number, checked: boolean) => void }) {
  const slots = Math.min(200, Math.max(8, Math.max(-1, ...(day?.water ?? [])) + 2));
  return (
    <section className="space-y-4 rounded-3xl border border-border/60 bg-card/70 p-5">
      <h2 className="font-display text-foreground">Ingestão de Água</h2>
      <p className="text-sm text-muted-foreground">500 ml por copo</p>
      <p className="text-xs text-muted-foreground">Selecione um copo para preencher até ele. Para reduzir, toque no primeiro copo que deseja esvaziar.</p>
      <div className="flex flex-wrap gap-2">{Array.from({ length: slots }, (_, slot) => {
        const checked = day?.water.includes(slot) ?? false;
        return (
          <button key={slot} type="button" disabled={pending || !day} aria-pressed={checked}
            aria-label={`Copo ${slot + 1}, 500 ml`} onClick={() => onCheck(slot, !checked)}
            className={`rounded-xl border p-3 disabled:opacity-50 ${checked ? 'border-sky-300 bg-sky-400/20 text-sky-200' : 'border-border text-muted-foreground/40'}`}>
            <GlassWater aria-hidden="true" className={`h-8 w-8 ${checked ? 'fill-sky-300/50' : ''}`} />
          </button>
        );
      })}</div>
      <WaterHistoryCard day={day} />
    </section>
  );
}
