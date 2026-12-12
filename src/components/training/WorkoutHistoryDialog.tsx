import { useId, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { format, parseISO, startOfMonth, subDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ArrowLeft, ChevronRight, History } from 'lucide-react';
import { PageState } from '@/components/layout/PageState';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useWorkoutHistory, type WorkoutHistoryEntry, type WorkoutHistoryRange } from '@/hooks/useWorkoutHistory';
import { toISODate } from '@/lib/missionRewards';
import { WorkoutHistorySummary } from './WorkoutHistorySummary';
import type { WeekDayKey } from './TrainingPlanDialog';

type Period = 'week' | 'month' | 'this-month' | 'custom';

const periodOptions: { value: Period; label: string }[] = [
  { value: 'week', label: 'Últimos 7 dias' },
  { value: 'month', label: 'Últimos 30 dias' },
  { value: 'this-month', label: 'Este mês' },
  { value: 'custom', label: 'Personalizado' },
];

const dayOptions: { value: WeekDayKey | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos os dias' },
  { value: 'S1', label: 'Segunda-feira' },
  { value: 'T', label: 'Terça-feira' },
  { value: 'Q1', label: 'Quarta-feira' },
  { value: 'Q2', label: 'Quinta-feira' },
  { value: 'S2', label: 'Sexta-feira' },
  { value: 'S3', label: 'Sábado' },
  { value: 'D', label: 'Domingo' },
];

function presetRange(period: Exclude<Period, 'custom'>, today: Date): WorkoutHistoryRange {
  const start = period === 'this-month' ? startOfMonth(today) : subDays(today, period === 'week' ? 6 : 29);
  return { start: toISODate(start), end: toISODate(today) };
}

function entryDate(date: string | null) {
  if (!date) return 'Data não registrada';
  const parsed = parseISO(date);
  if (!Number.isFinite(parsed.getTime())) return 'Data não registrada';
  const label = format(parsed, "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR });
  return label.charAt(0).toLocaleUpperCase('pt-BR') + label.slice(1);
}

function entryCounts(entry: WorkoutHistoryEntry) {
  const { exercisesDone, setsDone, duration } = entry;
  return [
    exercisesDone === null ? null : exercisesDone.toLocaleString('pt-BR') + (exercisesDone === 1 ? ' exercício' : ' exercícios'),
    setsDone === null ? null : setsDone.toLocaleString('pt-BR') + (setsDone === 1 ? ' série' : ' séries'),
    duration === null ? null : duration.toLocaleString('pt-BR') + ' min',
  ].filter(Boolean).join(' · ');
}

export function WorkoutHistoryDialog() {
  const rowPrefix = useId();
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState<Period>('month');
  const [day, setDay] = useState<WeekDayKey | 'all'>('all');
  const [draft, setDraft] = useState(() => presetRange('month', new Date()));
  const [customRange, setCustomRange] = useState<WorkoutHistoryRange | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const detailHeading = useRef<HTMLHeadingElement>(null);
  const returnToRow = useRef<string | null>(null);
  const range = period === 'custom' ? customRange : presetRange(period, new Date());
  const history = useWorkoutHistory(open, range, day);
  const entries = Array.from(new Map(history.data?.pages.flatMap(page => page.entries).map(entry => [entry.id, entry])).values());
  const selected = entries.find(entry => entry.id === selectedId);
  const showingDetail = Boolean(selected);
  const invalidOrder = Boolean(draft.start && draft.end && draft.end < draft.start);
  const startError = submitted && !draft.start ? 'Informe a data inicial.' : undefined;
  const endError = !submitted ? undefined : !draft.end ? 'Informe a data final.'
    : invalidOrder ? 'A data final deve ser igual ou posterior à data inicial.' : undefined;

  useLayoutEffect(() => {
    if (showingDetail) {
      detailHeading.current?.focus();
    } else if (returnToRow.current) {
      document.getElementById(returnToRow.current)?.focus();
      returnToRow.current = null;
    }
  }, [showingDetail]);

  function applyCustomPeriod(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!draft.start || !draft.end || invalidOrder) return;
    setCustomRange(draft);
  }

  return (
    <ResponsiveDialog
      title="Histórico de treinos"
      open={open}
      onOpenChange={nextOpen => {
        if (nextOpen) setSelectedId(null);
        setOpen(nextOpen);
      }}
      trigger={<Button type="button" variant="outline"><History aria-hidden="true" /> Ver histórico</Button>}
      closeLabel="Fechar histórico"
      scrollBody
    >
      {selected ? (
        <div className="space-y-3">
          <Button type="button" variant="ghost" onClick={() => {
            returnToRow.current = rowPrefix + selected.id;
            setSelectedId(null);
          }}>
            <ArrowLeft aria-hidden="true" /> Voltar à lista
          </Button>
          <h2 ref={detailHeading} tabIndex={-1} className="text-lg font-bold">{entryDate(selected.date)}</h2>
          <WorkoutHistorySummary entry={selected} />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Período">
              {field => (
                <Select value={period} onValueChange={value => {
                  const option = periodOptions.find(option => option.value === value);
                  if (option) {
                    setSubmitted(false);
                    setPeriod(option.value);
                  }
                }}>
                  <SelectTrigger {...field}><SelectValue /></SelectTrigger>
                  <SelectContent>{periodOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}</SelectContent>
                </Select>
              )}
            </FormField>
            <FormField label="Dia do plano">
              {field => (
                <Select value={day} onValueChange={value => {
                  const option = dayOptions.find(option => option.value === value);
                  if (option) setDay(option.value);
                }}>
                  <SelectTrigger {...field}><SelectValue /></SelectTrigger>
                  <SelectContent>{dayOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}</SelectContent>
                </Select>
              )}
            </FormField>
          </div>
          {period === 'custom' && (
            <form noValidate onSubmit={applyCustomPeriod} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <FormField label="Data inicial" error={startError}>
                  {field => <Input {...field} type="date" required value={draft.start} onChange={event => setDraft({ ...draft, start: event.target.value })} />}
                </FormField>
                <FormField label="Data final" error={endError}>
                  {field => <Input {...field} type="date" required value={draft.end} onChange={event => setDraft({ ...draft, end: event.target.value })} />}
                </FormField>
              </div>
              <Button type="submit" variant="outline">Aplicar período</Button>
              {customRange && (
                <p className="text-sm text-muted-foreground">
                  Período aplicado: {format(parseISO(customRange.start), 'dd/MM/yyyy')} a {format(parseISO(customRange.end), 'dd/MM/yyyy')}
                </p>
              )}
            </form>
          )}
          {range && (history.isPending ? (
            <PageState state="loading" label="Carregando histórico de treinos" />
          ) : entries.length === 0 ? (
            history.isError ? (
              <PageState state="error" title="Não foi possível carregar o histórico" onRetry={() => void history.refetch()} />
            ) : (
              <PageState state="empty" title="Nenhum treino neste período" description="Mude os filtros para procurar outros treinos." />
            )
          ) : (
            <PageState state="content">
              <ul aria-label="Treinos registrados" className="space-y-2">
                {entries.map(entry => (
                  <li key={entry.id}>
                    <Card asChild variant="interactive">
                      <button type="button" id={rowPrefix + entry.id} className="w-full text-left" onClick={() => setSelectedId(entry.id)}>
                        <span className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold">{entryDate(entry.date)}</span>
                          <span className="flex items-center gap-2">
                            <Badge variant={entry.status === 'success' ? 'success' : 'warning'}>
                              {entry.status === 'success' ? 'Concluído' : 'Encerrado'}
                            </Badge>
                            <ChevronRight aria-hidden="true" className="size-4 text-muted-foreground" />
                          </span>
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">{entryCounts(entry)}</span>
                      </button>
                    </Card>
                  </li>
                ))}
              </ul>
              {history.isError && !history.isFetchNextPageError && (
                <PageState state="error" title="Não foi possível atualizar o histórico" onRetry={() => void history.refetch()} />
              )}
              {history.isFetchNextPageError && <p role="alert" className="text-sm text-destructive">Não foi possível carregar mais treinos.</p>}
              {history.hasNextPage && (
                <Button type="button" variant="outline" loading={history.isFetchingNextPage} disabled={history.isFetching}
                  onClick={() => void history.fetchNextPage()}>
                  {history.isFetchNextPageError ? 'Tentar novamente' : 'Carregar mais treinos'}
                </Button>
              )}
            </PageState>
          ))}
        </div>
      )}
    </ResponsiveDialog>
  );
}
