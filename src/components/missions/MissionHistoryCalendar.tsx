import { useId, useState } from 'react';
import { addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, isValid, startOfMonth, startOfWeek } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { parseMissionDate, toISODate, weekDayOf } from '@/lib/missionRewards';
import { cn } from '@/lib/utils';
import type { Mission } from '@/types/game';

const WEEKDAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const MONDAY = { weekStartsOn: 1 } as const;
const DAY_STATES = {
  completed: { label: 'Cumprido', style: 'border-primary/40 bg-primary/15 text-primary' },
  missed: { label: 'Não cumprido', style: 'border-red-500/40 bg-red-500/15 text-red-400' },
  planned: { label: 'Previsto', style: 'border-border bg-background/40 text-foreground' },
  unscheduled: { label: 'Sem ação prevista', style: 'border-transparent text-muted-foreground/65' },
};

export function MissionHistoryCalendar({ mission }: { mission: Mission }) {
  const headingId = useId();
  const today = new Date();
  const todayKey = toISODate(today);
  const completedDates = new Set(mission.completedDates);
  const createdAt = mission.createdAt ? parseMissionDate(mission.createdAt) : null;
  const deadline = mission.deadline ? parseMissionDate(mission.deadline) : null;
  const endKey = deadline && isValid(deadline) ? toISODate(deadline) : todayKey;
  const firstRecordedDay = [...completedDates].sort().find(day =>
    /^\d{4}-\d{2}-\d{2}$/.test(day) && toISODate(parseMissionDate(day)) === day);
  const startKey = createdAt && isValid(createdAt) ? toISODate(createdAt) : firstRecordedDay ?? (todayKey < endKey ? todayKey : endKey);
  const firstMonth = startOfMonth(parseMissionDate(startKey));
  const lastMonth = startOfMonth(parseMissionDate(endKey < startKey ? startKey : endKey));
  const currentMonth = startOfMonth(today);
  const [selectedMonth, setSelectedMonth] = useState<Date>();
  const requestedMonth = selectedMonth ?? currentMonth;
  const month = requestedMonth < firstMonth ? firstMonth : requestedMonth > lastMonth ? lastMonth : requestedMonth;
  const days = eachDayOfInterval({
    start: startOfWeek(month, MONDAY),
    end: endOfWeek(endOfMonth(month), MONDAY),
  });
  const weeks = Array.from({ length: days.length / 7 }, (_, week) => days.slice(week * 7, (week + 1) * 7));

  return (
    <section aria-labelledby={headingId} className="min-w-0 space-y-2.5 rounded-xl border border-border/60 bg-card/35 p-3 sm:p-4">
      <h2 id={headingId} className="text-center font-display text-sm font-medium">Histórico da missão</h2>

      <div className="mx-auto max-w-sm">
        <div className="flex items-center justify-between gap-2">
          <Button type="button" variant="ghost" size="icon" aria-label="Mês anterior" disabled={month <= firstMonth}
            onClick={() => setSelectedMonth(addMonths(month, -1))}>
            <ChevronLeft aria-hidden="true" />
          </Button>
          <p id={`${headingId}-month`} aria-live="polite" className="text-center text-sm font-medium first-letter:uppercase">
            {format(month, "MMMM 'de' yyyy", { locale: ptBR })}
          </p>
          <Button type="button" variant="ghost" size="icon" aria-label="Próximo mês" disabled={month >= lastMonth}
            onClick={() => setSelectedMonth(addMonths(month, 1))}>
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>

        <table aria-labelledby={`${headingId} ${headingId}-month`} className="w-full table-fixed border-separate border-spacing-1 text-center">
          <thead>
            <tr>
              {WEEKDAYS.map(day => <th key={day} scope="col" className="pb-1 text-xs font-normal text-muted-foreground">{day}</th>)}
            </tr>
          </thead>
          <tbody>
            {weeks.map(week => (
              <tr key={toISODate(week[0])}>
                {week.map(day => {
                  const dateKey = toISODate(day);
                  if (day.getMonth() !== month.getMonth()) return <td key={dateKey} />;
                  const scheduled = dateKey >= startKey && dateKey <= endKey
                    && (!mission.weekDays?.length || mission.weekDays.includes(weekDayOf(day)));
                  const state = !scheduled ? 'unscheduled'
                    : completedDates.has(dateKey) && dateKey <= todayKey ? 'completed'
                    : dateKey < todayKey ? 'missed' : 'planned';
                  return (
                    <td key={dateKey} className="p-0">
                      <time dateTime={dateKey} aria-current={dateKey === todayKey ? 'date' : undefined}
                        title={DAY_STATES[state].label}
                        className={cn('flex h-8 w-full items-center justify-center gap-0.5 rounded-md border text-xs tabular-nums',
                          DAY_STATES[state].style, dateKey === todayKey && 'ring-1 ring-primary/70')}>
                        <span aria-hidden="true">{day.getDate()}</span>
                        {state === 'completed' && <Check aria-hidden="true" className="size-3 shrink-0" />}
                        {state === 'missed' && <X aria-hidden="true" className="size-3 shrink-0" />}
                        <span className="sr-only">{format(day, 'P', { locale: ptBR })} · {DAY_STATES[state].label}</span>
                      </time>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
        {(['completed', 'missed', 'planned'] as const).map(state => (
          <li key={state} className="flex items-center gap-1.5">
            <span aria-hidden="true" className={cn('size-2.5 rounded-sm border', DAY_STATES[state].style)} />
            {DAY_STATES[state].label}
          </li>
        ))}
      </ul>
      <p className="border-t border-border/60 pt-2 text-center text-xs leading-relaxed text-muted-foreground">
        <strong className="font-medium text-foreground">Dica:</strong> Conclua pelo menos 70% das missões diárias para cumprir sua missão com sucesso.
      </p>
    </section>
  );
}
