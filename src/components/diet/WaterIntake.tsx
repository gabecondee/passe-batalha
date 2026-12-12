import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { addDays, eachDayOfInterval, format, parseISO } from 'date-fns';
import { ChevronRight, Droplet, GlassWater } from 'lucide-react';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { SegmentedControl } from '@/components/layout/SegmentedControl';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import type { NutritionDay } from '@/hooks/useNutritionDay';

const periods = [
  { value: 'week', days: 7, label: '7 dias' },
  { value: 'month', days: 30, label: '30 dias' },
  { value: 'year', days: 365, label: 'Último ano' },
] as const;
type WaterHistoryPeriod = (typeof periods)[number]['value'];

const litersFormat = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
const litersLabel = (value: number) => `${litersFormat.format(value)} L`;
const fullDate = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' });

function showLatestDays(node: HTMLDivElement | null) {
  if (node) node.scrollLeft = node.scrollWidth;
}

function WaterPeriod({ day, days, summaryOnly = false }: { day: NutritionDay; days: number; summaryOnly?: boolean }) {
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

  if (isError) return <PageState state="error" title="Histórico de água indisponível" onRetry={() => void refetch()} />;
  if (!start || !rangeEnd || !data) return <PageState state="loading" label="Carregando histórico de água" />;

  const byDay = new Map(data.map(row => [row.day, row.water.length / 2]));
  byDay.set(day.day, day.water.length / 2);
  const dailyAverage = Array.from(byDay.values()).reduce((sum, value) => sum + value, 0) / byDay.size;
  const summary = (
    <p className="text-xs text-muted-foreground">
      {summaryOnly ? 'Média diária nos últimos 7 dias' : 'Média diária do período'}
      <span className="ml-2 font-semibold tabular-nums text-foreground">{litersLabel(dailyAverage)}</span>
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
        className="overflow-x-auto px-1 pb-2">
        <ul className="grid grid-flow-col auto-cols-fr">
          {columns.map(({ key, label, description, value }) => {
            const selected = key === highlighted;
            const column = (
              <>
                <span className="flex h-24 w-full items-end justify-center border-b border-border">
                  {value === null ? <span className="mb-1 h-px w-6 bg-border" /> :
                    <span className={cn('min-h-1 w-6 rounded-t-md', selected ? 'bg-primary' : 'bg-muted-foreground')}
                      style={{ height: `${value / max * 100}%` }} />}
                </span>
                <span className={cn('mt-1 block text-center text-xs tabular-nums',
                  selected ? 'font-bold text-foreground' : 'text-muted-foreground')}>{label}</span>
              </>
            );
            return (
              <li key={key}>
                <Button type="button" variant="ghost" className="h-auto min-w-11 w-full flex-col gap-1 px-0 py-1"
                  aria-label={`${description}, ${value === null ? 'sem registro' : litersLabel(value)}`}
                  aria-pressed={active?.key === key} onClick={() => setSelectedKey(key)}>{column}</Button>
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

function WaterHistoryCard({ day }: { day: NutritionDay }) {
  const [period, setPeriod] = useState<WaterHistoryPeriod>('week');
  const total = litersLabel(day.water.length / 2);
  const days = periods.find(option => option.value === period)?.days ?? 7;

  return (
    <Card role="region" aria-label="Ingestão de água dos últimos 7 dias" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Droplet aria-hidden="true" className="size-4 text-muted-foreground" />
          {total} hoje
        </p>
        <ResponsiveDialog
          title="Histórico de ingestão de água"
          description="A média considera os dias registrados. Na visão anual, cada barra mostra a média diária do mês."
          scrollBody
          trigger={<Button type="button" variant="outline">
            Ver histórico
            <ChevronRight aria-hidden="true" />
          </Button>}
        >
          <div className="min-w-0 space-y-3">
            <SegmentedControl<WaterHistoryPeriod> label="Período do histórico" options={periods} value={period} onChange={setPeriod} />
            <WaterPeriod key={period} day={day} days={days} />
          </div>
        </ResponsiveDialog>
      </div>
      <WaterPeriod day={day} days={7} summaryOnly />
    </Card>
  );
}

interface WaterIntakeProps {
  day?: NutritionDay;
  pending: boolean;
  loading?: boolean;
  onCheck: (slot: number, checked: boolean) => void;
}

export function WaterIntake({ day, pending, loading, onCheck }: WaterIntakeProps) {
  const slots = Math.min(200, Math.max(8, Math.max(-1, ...(day?.water ?? [])) + 2));

  return (
    <PageSection title="Água" description="500 ml por copo">
      {loading && <PageState state="loading" label="Carregando registro de água" />}
      {day && (
        <>
          <Card className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Selecione um copo para preencher até ele. Para reduzir, toque no primeiro copo que deseja esvaziar.
            </p>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: slots }, (_, slot) => {
                const checked = day.water.includes(slot);

                return (
                  <Button key={slot} type="button" size="icon" variant={checked ? 'default' : 'outline'} disabled={pending}
                    aria-pressed={checked} aria-label={`Copo ${slot + 1}, 500 ml`} onClick={() => onCheck(slot, !checked)}>
                    <GlassWater aria-hidden="true" className={cn(checked && 'fill-current')} />
                  </Button>
                );
              })}
            </div>
          </Card>
          <WaterHistoryCard day={day} />
        </>
      )}
    </PageSection>
  );
}
