import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  CalendarDays,
  Sun,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Hourglass,
  Pencil,
  Plus,
} from 'lucide-react';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageTransition } from '@/components/layout/PageTransition';
import { AddEventDialog } from '@/components/agenda/AddEventDialog';
import { useAgenda } from '@/hooks/useAgenda';
import { AGENDA_CATEGORIES, AgendaEvent } from '@/types/agenda';
import { cn } from '@/lib/utils';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const WEEKDAY_SHORT = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];

type EventStatus = 'pending' | 'done' | 'overdue';

function statusOf(evt: AgendaEvent, now: Date): EventStatus {
  if (evt.completed) return 'done';
  const d = parseISO(evt.date);
  if (evt.time) {
    const [h, m] = evt.time.split(':').map(Number);
    d.setHours(h || 0, m || 0, 0, 0);
  } else {
    d.setHours(23, 59, 59, 999);
  }
  return isBefore(d, now) ? 'overdue' : 'pending';
}

const STATUS_META: Record<EventStatus, { color: string; ring: string; label: string; Icon: typeof Hourglass }> = {
  pending: {
    color: 'text-primary',
    ring: 'border-primary/60',
    label: 'Pendente',
    Icon: Hourglass,
  },
  done: {
    color: 'text-emerald-400',
    ring: 'border-emerald-400/60',
    label: 'Concluído',
    Icon: CheckCircle2,
  },
  overdue: {
    color: 'text-red-400',
    ring: 'border-red-400/60',
    label: 'Atrasado',
    Icon: Clock,
  },
};

export default function Agenda() {
  const navigate = useNavigate();
  const {
    events,
    createEvent,
    updateEvent,
    toggleComplete,
    deleteEvent,
    eventsByDate,
    categoriesMap,
    googleConnected,
    googleError,
  } = useAgenda();

  const [monthCursor, setMonthCursor] = useState(() => new Date());
  const [selectedDay, setSelectedDay] = useState<Date>(() => new Date());
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<AgendaEvent | null>(null);
  const [period, setPeriod] = useState('day');
  const [expanded, setExpanded] = useState(false);
  const [overdueOnly, setOverdueOnly] = useState(false);

  const renderTime = Date.now();
  const now = new Date(renderTime);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const counts = useMemo(() => {
    const current = new Date(renderTime);
    const weekStart = startOfWeek(current, { weekStartsOn: 0 });
    const weekEnd = endOfWeek(current, { weekStartsOn: 0 });
    let todayCount = 0;
    let weekCount = 0;
    let overdue = 0;
    events.forEach((event) => {
      const date = parseISO(event.date);
      if (!event.completed) {
        if (isSameDay(date, current)) todayCount += 1;
        if (date >= weekStart && date <= weekEnd) weekCount += 1;
      }
      if (statusOf(event, current) === 'overdue') overdue += 1;
    });
    return { todayCount, weekCount, overdue };
  }, [events, renderTime]);

  const selectedIsToday = isSameDay(selectedDay, today);
  const todayActive = period === 'day' && selectedIsToday && !overdueOnly;
  const weekActive = period === 'week' && isSameDay(startOfWeek(selectedDay, { weekStartsOn: 0 }), startOfWeek(today, { weekStartsOn: 0 })) && !overdueOnly;
  const periodDays = useMemo(() => {
    if (period === 'week') return eachDayOfInterval({ start: startOfWeek(selectedDay, { weekStartsOn: 0 }), end: endOfWeek(selectedDay, { weekStartsOn: 0 }) });
    if (period === 'month') return eachDayOfInterval({ start: startOfMonth(monthCursor), end: endOfMonth(monthCursor) });
    return [selectedDay];
  }, [period, selectedDay, monthCursor]);
  const overdueEvents = events.filter((event) => statusOf(event, now) === 'overdue').slice().sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''));
  const listDays = overdueOnly ? [...new Set(overdueEvents.map((event) => event.date))].map((date) => parseISO(date)) : periodDays;
  const eventGroups = listDays.map((date) => ({ date, events: overdueOnly ? overdueEvents.filter((event) => isSameDay(parseISO(event.date), date)) : eventsByDate(date) })).filter((group) => group.events.length > 0);
  const eventCount = eventGroups.reduce((count, group) => count + group.events.length, 0);
  let remaining = overdueOnly || period === 'day' || expanded ? eventCount : 10;
  const visibleGroups = eventGroups.flatMap((group) => {
    const visible = group.events.slice(0, remaining);
    remaining -= visible.length;
    return visible.length ? [{ ...group, events: visible }] : [];
  });

  // Days (in current month view) that contain at least one overdue event.
  const overdueDayKeys = useMemo(() => {
    const now = new Date(renderTime);
    const s = new Set<string>();
    events.forEach((e) => {
      if (statusOf(e, now) === 'overdue') s.add(e.date);
    });
    return s;
  }, [events, renderTime]);

  // Month grid
  const monthDays = useMemo(() => {
    const start = startOfWeek(startOfMonth(monthCursor), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(monthCursor), { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [monthCursor]);

  const openEdit = (evt: AgendaEvent) => {
    if (evt.source !== 'manual') {
      // Only manual events are editable — training/google events are derived/read-only.
      return;
    }
    setEditingEvent(evt);
    setDialogOpen(true);
  };

  const openCreate = () => {
    setEditingEvent(null);
    setDialogOpen(true);
  };

  return (
    <MainLayout>
      <PageTransition>
        <div className="min-h-screen p-4 pb-24 max-w-2xl mx-auto space-y-5">
          <div className="flex h-14 items-center gap-3">
            <button type="button" onClick={() => navigate(-1)} className="w-11 h-11 rounded-xl border border-border/50 bg-card/60 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" aria-label="Voltar">
              <ArrowLeft className="w-5 h-5 text-foreground" />
            </button>
            <CalendarIcon className="w-6 h-6 text-primary" />
            <h1 className="font-display text-2xl tracking-wider uppercase text-primary">Agenda</h1>
          </div>

          <div className="grid grid-cols-[1fr_1.3fr_1fr] items-center gap-1 rounded-xl border border-border/60 bg-card/60">
            <button type="button" aria-pressed={todayActive} aria-label={`Hoje: ${counts.todayCount} ${counts.todayCount === 1 ? 'compromisso não concluído' : 'compromissos não concluídos'}`} onClick={() => { const current = new Date(); setSelectedDay(current); setMonthCursor(current); setPeriod('day'); setOverdueOnly(false); setExpanded(false); }} className={cn("min-w-0 min-h-11 flex flex-wrap items-center justify-center gap-x-1 rounded-md text-xs text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary", todayActive && "bg-muted/40")}>
              <Sun aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" /> Hoje <span className="text-lg font-semibold text-primary">{counts.todayCount}</span>
            </button>
            <button type="button" aria-pressed={weekActive} aria-label={`Esta semana: ${counts.weekCount} ${counts.weekCount === 1 ? 'compromisso não concluído' : 'compromissos não concluídos'}`} onClick={() => { const current = new Date(); setSelectedDay(current); setMonthCursor(current); setPeriod('week'); setOverdueOnly(false); setExpanded(false); }} className={cn("min-w-0 min-h-11 flex flex-wrap items-center justify-center gap-x-1 rounded-md text-xs text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary", weekActive && "bg-muted/40")}>
              <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0" /> <span className="whitespace-nowrap">Esta semana</span> <span className="text-sm font-medium text-foreground">{counts.weekCount}</span>
            </button>
            <button type="button" aria-label={counts.overdue === 0 ? 'Nenhum compromisso atrasado' : `Atrasados: ${counts.overdue} ${counts.overdue === 1 ? 'compromisso pendente' : 'compromissos pendentes'} de qualquer data`} aria-pressed={overdueOnly} onClick={() => { setOverdueOnly((value) => !value); setExpanded(false); }} className={cn("min-w-0 min-h-11 flex flex-wrap items-center justify-center gap-x-1 rounded-md text-xs text-muted-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary", counts.overdue > 0 && "bg-destructive/10", overdueOnly && "ring-2 ring-inset ring-primary")}>
              {counts.overdue > 0 ? <><Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-destructive" /> Atrasados <span className="text-sm font-medium text-destructive">{counts.overdue}</span></> : <><CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-400" /> Em dia</>}
            </button>
          </div>

          {googleError && <p role="alert" className="text-xs text-red-400">{googleError}</p>}

          {/* Monthly calendar */}
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm px-2 py-2"
          >
            <div className="flex items-center justify-between mb-1">
              <button
                onClick={() => { const next = subMonths(monthCursor, 1); setMonthCursor(next); setSelectedDay(startOfMonth(next)); setOverdueOnly(false); setExpanded(false); }}
                className="w-11 h-11 rounded-full hover:bg-white/5 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                aria-label="Mês anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-sm font-medium text-center text-foreground">
                {format(monthCursor, "MMMM 'de' yyyy", { locale: ptBR })}
              </span>
              <button
                onClick={() => { const next = addMonths(monthCursor, 1); setMonthCursor(next); setSelectedDay(startOfMonth(next)); }}
                className="w-11 h-11 rounded-full hover:bg-white/5 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                aria-label="Próximo mês"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 text-center mb-1">
              {WEEKDAY_SHORT.map((d) => (
                <span
                  key={d}
                  className="font-display text-[11px] uppercase tracking-wider text-muted-foreground py-1"
                >
                  {d}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7">
              {monthDays.map((d) => {
                const inMonth = isSameMonth(d, monthCursor);
                const isCurrent = isToday(d);
                
                // Get events for this specific day
                const dayEvents = eventsByDate(d);
                const hasEvents = dayEvents.length > 0;
                
                return (
                  <button
                    type="button"
                    key={d.toISOString()}
                    aria-label={format(d, "d 'de' MMMM 'de' yyyy", { locale: ptBR }) + (dayEvents.length === 0 ? ', sem compromissos' : `, ${dayEvents.length} ${dayEvents.length === 1 ? 'compromisso' : 'compromissos'}`)}
                    aria-pressed={isSameDay(d, selectedDay)}
                    onClick={() => {
                      setSelectedDay(d);
                      if (!inMonth) { setMonthCursor(d); setOverdueOnly(false); setExpanded(false); }
                    }}
                    className={cn(
                      'relative h-10 min-w-0 rounded-md text-sm flex flex-col items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary',
                      inMonth ? 'text-foreground hover:bg-muted' : 'text-muted-foreground/40',
                      isSameDay(d, selectedDay) && 'bg-primary/15',
                      isCurrent && 'font-semibold text-primary',
                    )}
                  >
                    <span>{format(d, 'd')}</span>
                    {hasEvents && inMonth && (
                      <span aria-hidden="true" className="absolute bottom-0.5 flex gap-0.5">
                        {Array.from({ length: Math.min(dayEvents.length, 3) }, (_, index) => <span key={index} className={cn('w-1 h-1 rounded-full', overdueDayKeys.has(format(d, 'yyyy-MM-dd')) ? 'bg-red-400' : 'bg-primary')} />)}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.section>

          <section className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 space-y-4">
            <h2 className="font-display text-sm uppercase tracking-[0.2em] text-primary">Compromissos</h2>
            <Tabs value={period} onValueChange={(value) => { setPeriod(value); setExpanded(false); setOverdueOnly(false); }}>
              <TabsList className="grid h-auto w-full grid-cols-3">
                <TabsTrigger className="min-h-11" value="day">{selectedIsToday ? 'Hoje' : format(selectedDay, 'dd/MM')}</TabsTrigger>
                <TabsTrigger className="min-h-11" value="week">Semana</TabsTrigger>
                <TabsTrigger className="min-h-11" value="month">Mês</TabsTrigger>
              </TabsList>
            </Tabs>
            {overdueOnly && <button type="button" onClick={() => setOverdueOnly(false)} className="min-h-11 text-sm text-destructive focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" aria-label="Remover filtro de atrasados">Atrasados ×</button>}
            {!overdueOnly && <p className="text-xs text-muted-foreground">
              {period === 'day' ? format(selectedDay, "dd 'de' MMMM 'de' yyyy", { locale: ptBR }) : period === 'week' ? format(periodDays[0], 'dd/MM') + ' – ' + format(periodDays[periodDays.length - 1], 'dd/MM/yyyy') : format(monthCursor, "MMMM 'de' yyyy", { locale: ptBR })}
            </p>}
            <div className="space-y-4">
              {eventGroups.length === 0 ? (
                <p className="text-center text-xs text-muted-foreground py-4">
                  {overdueOnly ? 'Nenhum compromisso atrasado' : period === 'week' ? 'Nenhum compromisso nesta semana' : period === 'month' ? 'Nenhum compromisso neste mês' : selectedIsToday ? 'Nenhum compromisso hoje' : 'Nenhum compromisso nesta data'}
                </p>
              ) : visibleGroups.map(({ date, events: dayEvents }) => (
                <div key={format(date, 'yyyy-MM-dd')}>
                  {(period !== 'day' || overdueOnly) && <h3 className="text-xs text-muted-foreground">{format(date, "dd 'de' MMMM", { locale: ptBR })}</h3>}
                  {dayEvents.map((event) => <TodayRow key={event.id} event={event} status={statusOf(event, now)} onToggle={() => toggleComplete(event.id)} onEdit={event.source === 'manual' ? () => openEdit(event) : undefined} categoriesMap={categoriesMap} />)}
                </div>
              ))}
              {!overdueOnly && period !== 'day' && eventCount > 10 && (
                <button type="button" onClick={() => setExpanded((value) => !value)} className="min-h-11 text-sm text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
                  {expanded ? 'Ver menos' : 'Ver mais'}
                </button>
              )}
            </div>
          </section>


        </div>


        {/* Floating add button */}
        <button
          onClick={openCreate}
          className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_25px_hsl(var(--primary)/0.6)] hover:scale-110 transition-transform flex items-center justify-center text-primary-foreground"
          aria-label="Adicionar evento"
        >
          <Plus className="w-6 h-6" />
        </button>

        {/* Controlled create/edit dialog */}
        <AddEventDialog
          onCreate={createEvent}
          onUpdate={updateEvent}
          onDelete={deleteEvent}
          editing={editingEvent}
          defaultDate={selectedDay}
          googleConnected={googleConnected}
          open={dialogOpen}
          onOpenChange={(o) => {
            setDialogOpen(o);
            if (!o) setEditingEvent(null);
          }}
        />
      </PageTransition>
    </MainLayout>
  );
}

function TodayRow({
  event,
  status,
  onToggle,
  onEdit,
  categoriesMap,
}: {
  event: AgendaEvent;
  status: EventStatus;
  onToggle: () => void;
  onEdit?: () => void;
  categoriesMap?: Record<string, import('@/types/agenda').AgendaCategoryMeta>;
}) {
  const meta = (categoriesMap && categoriesMap[event.category]) || AGENDA_CATEGORIES[event.category] || AGENDA_CATEGORIES.other;
  const s = STATUS_META[status];
  const StatusIcon = s.Icon;
  const categoryColor = meta.color.split(/\s+/).find((value) => value.startsWith('text-')) || 'text-muted-foreground';
  return (
    <div className="flex min-h-11 items-center gap-2 border-t border-border/50">
      <button
        type="button"
        onClick={onToggle}
        aria-label={`Marcar ${event.name} como ${event.completed ? 'pendente' : 'concluído'}`}
        className="w-11 h-11 shrink-0 flex items-center justify-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <StatusIcon className={cn('w-5 h-5', s.color)} />
      </button>
      <div className={cn('text-sm tabular-nums shrink-0', event.time ? 'text-primary' : 'text-muted-foreground')}>
        {event.time ? event.time.slice(0, 5) : 'Dia todo'}
      </div>
      <div className="min-w-0 flex-1 py-2">
        <div className={cn('truncate text-sm font-medium text-foreground', event.completed && 'line-through opacity-60')}>
          {event.name}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <span aria-hidden="true" className={cn('h-2 w-2 shrink-0 rounded-full bg-current', categoryColor)} />
          <span className="truncate">{meta.label}</span>
        </div>
      </div>
      {onEdit && (
        <button type="button" onClick={onEdit} aria-label={`Editar ${event.name}`} className="w-11 h-11 shrink-0 flex items-center justify-center rounded-md text-muted-foreground hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
          <Pencil className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
