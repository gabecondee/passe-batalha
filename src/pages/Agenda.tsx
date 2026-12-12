import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  eachDayOfInterval, endOfMonth, endOfWeek, format, isSameDay, parseISO, startOfMonth, startOfWeek,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CalendarDays, CheckCircle2, Clock, Plus, Sun } from 'lucide-react';
import { AddEventDialog } from '@/components/agenda/AddEventDialog';
import { AgendaCalendar } from '@/components/agenda/AgendaCalendar';
import { AgendaEventList } from '@/components/agenda/AgendaEventList';
import { agendaEventStatus } from '@/components/agenda/agenda-event-status';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAgenda } from '@/hooks/useAgenda';
import type { AgendaEvent } from '@/types/agenda';

type Period = 'day' | 'week' | 'month';

const quickFilterClass = 'h-auto min-h-14 min-w-0 flex-col gap-1 whitespace-normal px-2 py-2 text-center';

export default function Agenda() {
  const navigate = useNavigate();
  const {
    events, createEvent, updateEvent, toggleComplete, deleteEvent, eventsByDate, categoriesMap,
    categoriesList, googleConnected, googleLoading, googleError,
  } = useAgenda();

  const [monthCursor, setMonthCursor] = useState(() => new Date());
  const [selectedDay, setSelectedDay] = useState(() => new Date());
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<AgendaEvent | null>(null);
  const [period, setPeriod] = useState<Period>('day');
  const [expanded, setExpanded] = useState(false);
  const [overdueOnly, setOverdueOnly] = useState(false);
  const createTrigger = useRef<HTMLButtonElement>(null);
  const dialogOrigin = useRef<HTMLButtonElement>(null);

  const now = new Date();
  const weekStart = startOfWeek(now, { weekStartsOn: 0 });
  const weekEnd = endOfWeek(now, { weekStartsOn: 0 });
  const selectedWeek = startOfWeek(selectedDay, { weekStartsOn: 0 });
  const selectedIsToday = isSameDay(selectedDay, now);
  const todayActive = period === 'day' && selectedIsToday && !overdueOnly;
  const weekActive = period === 'week' && isSameDay(selectedWeek, weekStart) && !overdueOnly;

  let todayCount = 0;
  let weekCount = 0;
  const overdueEvents: AgendaEvent[] = [];
  for (const event of events) {
    const date = parseISO(event.date);
    if (!event.completed) {
      if (isSameDay(date, now)) todayCount += 1;
      if (date >= weekStart && date <= weekEnd) weekCount += 1;
    }
    if (agendaEventStatus(event, now) === 'overdue') overdueEvents.push(event);
  }
  overdueEvents.sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''));
  const overdueCount = overdueEvents.length;
  const overdueDays = new Set(overdueEvents.map(event => event.date));

  const periodDays = useMemo(() => {
    if (period === 'week') return eachDayOfInterval({ start: startOfWeek(selectedDay, { weekStartsOn: 0 }), end: endOfWeek(selectedDay, { weekStartsOn: 0 }) });
    if (period === 'month') return eachDayOfInterval({ start: startOfMonth(monthCursor), end: endOfMonth(monthCursor) });
    return [selectedDay];
  }, [period, selectedDay, monthCursor]);
  const listDays = overdueOnly ? [...overdueDays].map(date => parseISO(date)) : periodDays;
  const eventGroups = listDays.map(date => ({
    date,
    events: overdueOnly ? overdueEvents.filter(event => isSameDay(parseISO(event.date), date)) : eventsByDate(date),
  })).filter(group => group.events.length > 0);
  const eventCount = eventGroups.reduce((count, group) => count + group.events.length, 0);
  const canExpand = !overdueOnly && period !== 'day' && eventCount > 10;
  let remaining = canExpand && !expanded ? 10 : eventCount;
  const visibleGroups = eventGroups.flatMap(group => {
    const visible = group.events.slice(0, remaining);
    remaining -= visible.length;
    return visible.length ? [{ ...group, events: visible }] : [];
  });

  const periodDescription = {
    day: format(selectedDay, "dd 'de' MMMM 'de' yyyy", { locale: ptBR }),
    week: format(selectedWeek, 'dd/MM') + ' – ' + format(endOfWeek(selectedWeek, { weekStartsOn: 0 }), 'dd/MM/yyyy'),
    month: format(monthCursor, "MMMM 'de' yyyy", { locale: ptBR }),
  };
  const emptyTitle = overdueOnly ? 'Nenhum compromisso atrasado' : {
    day: selectedIsToday ? 'Nenhum compromisso hoje' : 'Nenhum compromisso nesta data',
    week: 'Nenhum compromisso nesta semana',
    month: 'Nenhum compromisso neste mês',
  }[period];

  function clearListOptions() {
    setOverdueOnly(false);
    setExpanded(false);
  }

  function jumpToCurrent(nextPeriod: Period) {
    const current = new Date();
    setSelectedDay(current);
    setMonthCursor(current);
    setPeriod(nextPeriod);
    clearListOptions();
  }

  function selectPeriod(value: string) {
    if (value !== 'day' && value !== 'week' && value !== 'month') return;
    setPeriod(value);
    clearListOptions();
  }

  function openEditor(event: AgendaEvent | null, trigger: HTMLButtonElement) {
    dialogOrigin.current = trigger;
    setEditingEvent(event);
    setDialogOpen(true);
  }

  const views = [
    { value: 'day', label: selectedIsToday ? 'Hoje' : format(selectedDay, 'dd/MM') },
    { value: 'week', label: 'Semana' },
    { value: 'month', label: 'Mês' },
  ];

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6 pb-16 md:pb-0">
        <PageHeader title="Agenda" onBack={() => navigate(-1)} actions={
          <Button ref={createTrigger} type="button" size="lg" aria-haspopup="dialog"
            className="mb-safe-area fixed inset-x-4 bottom-20 z-40 md:static md:mb-0 md:h-11"
            onClick={event => openEditor(null, event.currentTarget)}>
            <Plus aria-hidden="true" /> Criar evento
          </Button>
        } />

        <div role="group" aria-label="Filtros rápidos da Agenda" className="grid grid-cols-3 gap-2">
          <Button type="button" variant={todayActive ? 'secondary' : 'outline'} aria-pressed={todayActive}
            aria-label={`Hoje: ${todayCount} ${todayCount === 1 ? 'compromisso não concluído' : 'compromissos não concluídos'}`}
            className={quickFilterClass}
            onClick={() => jumpToCurrent('day')}>
            <span className="flex items-center justify-center gap-2"><Sun aria-hidden="true" className="hidden sm:block" /> Hoje</span>
            <Badge className="tabular-nums">{todayCount}</Badge>
          </Button>
          <Button type="button" variant={weekActive ? 'secondary' : 'outline'} aria-pressed={weekActive}
            aria-label={`Esta semana: ${weekCount} ${weekCount === 1 ? 'compromisso não concluído' : 'compromissos não concluídos'}`}
            className={quickFilterClass}
            onClick={() => jumpToCurrent('week')}>
            <span className="flex items-center justify-center gap-2"><CalendarDays aria-hidden="true" className="hidden sm:block" /> Esta semana</span>
            <Badge className="tabular-nums">{weekCount}</Badge>
          </Button>
          <Button type="button" variant={overdueOnly ? 'secondary' : 'outline'} aria-pressed={overdueOnly}
            aria-label={overdueCount === 0 ? 'Nenhum compromisso atrasado' : `Atrasados: ${overdueCount} ${overdueCount === 1 ? 'compromisso pendente' : 'compromissos pendentes'} de qualquer data`}
            className={quickFilterClass}
            onClick={() => { setOverdueOnly(value => !value); setExpanded(false); }}>
            <span className="flex items-center justify-center gap-2">
              <Clock aria-hidden="true" className="hidden sm:block" /> {overdueCount > 0 ? 'Atrasados' : 'Em dia'}
            </span>
            {overdueCount > 0 ? (
              <Badge variant="warning" className="tabular-nums">{overdueCount}</Badge>
            ) : (
              <Badge variant="success"><CheckCircle2 aria-hidden="true" /></Badge>
            )}
          </Button>
        </div>

        {googleError && <PageState state="error" title="Problema com o Google Agenda" description={googleError} />}
        {!googleError && googleLoading && <PageState state="loading" label="Carregando Google Agenda" />}

        <AgendaCalendar
          month={monthCursor}
          selected={selectedDay}
          countForDay={date => eventsByDate(date).length}
          overdueDays={overdueDays}
          onSelect={(date, outside) => {
            setSelectedDay(date);
            if (outside) {
              setMonthCursor(date);
              clearListOptions();
            }
          }}
          onMonthChange={(date, previous) => {
            setMonthCursor(date);
            setSelectedDay(startOfMonth(date));
            if (previous) clearListOptions();
          }}
        />

        <PageSection title="Compromissos">
          <Tabs value={period} onValueChange={selectPeriod} className="space-y-3">
            <TabsList aria-label="Período dos compromissos" className="grid h-auto w-full grid-cols-3">
              {views.map(view => <TabsTrigger key={view.value} value={view.value} className="min-h-11">{view.label}</TabsTrigger>)}
            </TabsList>
            {views.map(view => (
              <TabsContent key={view.value} value={view.value} className="space-y-3">
                {period === view.value && (
                  <>
                    {overdueOnly ? (
                      <Button type="button" variant="outline" onClick={() => setOverdueOnly(false)}>Remover filtro de atrasados</Button>
                    ) : <p className="text-sm text-muted-foreground">{periodDescription[period]}</p>}
                    <AgendaEventList groups={visibleGroups} showDate={period !== 'day' || overdueOnly}
                      emptyTitle={emptyTitle} now={now} categories={categoriesMap} onToggle={toggleComplete} onEdit={openEditor} />
                    {canExpand && (
                      <Button type="button" variant="ghost" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
                        {expanded ? 'Ver menos' : 'Ver mais'}
                      </Button>
                    )}
                  </>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </PageSection>

        <AddEventDialog
          onCreate={createEvent}
          onUpdate={updateEvent}
          onDelete={deleteEvent}
          categories={categoriesList}
          editing={editingEvent}
          defaultDate={selectedDay}
          googleConnected={googleConnected}
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          onCloseAutoFocus={event => {
            event.preventDefault();
            const origin = dialogOrigin.current;
            (origin?.isConnected ? origin : createTrigger.current)?.focus();
          }}
        />
      </div>
    </MainLayout>
  );
}
