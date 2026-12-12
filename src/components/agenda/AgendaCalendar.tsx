import { createContext, useContext } from 'react';
import { format, isBefore, isSameMonth } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { TriangleAlert } from 'lucide-react';
import type { DayContentProps } from 'react-day-picker';
import { buttonVariants } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card } from '@/components/ui/card';

interface DayIndicators {
  countForDay: (day: Date) => number;
  overdueDays: ReadonlySet<string>;
}

const DayIndicatorsContext = createContext<DayIndicators>({ countForDay: () => 0, overdueDays: new Set() });

function AgendaDayContent({ date, activeModifiers }: DayContentProps) {
  const { countForDay, overdueDays } = useContext(DayIndicatorsContext);
  const count = countForDay(date);
  const overdue = overdueDays.has(format(date, 'yyyy-MM-dd'));

  return (
    <>
      <span aria-hidden="true">{date.getDate()}</span>
      <span className="sr-only">
        {format(date, "d 'de' MMMM 'de' yyyy", { locale: ptBR })}, {count === 0 ? 'sem compromissos' : `${count} ${count === 1 ? 'compromisso' : 'compromissos'}`}
        {overdue && ', com atraso'}
      </span>
      <span aria-hidden="true" className="flex h-3 items-center justify-center gap-0.5">
        {count > 0 && !activeModifiers.outside && (
          <>
            {overdue && <TriangleAlert className="size-3" />}
            {Array.from({ length: Math.min(count, 3) }, (_, index) => (
              <span key={index} className="size-1 rounded-full bg-current" />
            ))}
          </>
        )}
      </span>
    </>
  );
}

interface AgendaCalendarProps extends DayIndicators {
  month: Date;
  selected: Date;
  onSelect: (date: Date, outside: boolean) => void;
  onMonthChange: (month: Date, previous: boolean) => void;
}

export function AgendaCalendar({ month, selected, countForDay, overdueDays, onSelect, onMonthChange }: AgendaCalendarProps) {
  return (
    <Card className="p-2 md:p-4">
      <DayIndicatorsContext.Provider value={{ countForDay, overdueDays }}>
        <Calendar
          mode="single"
          required
          weekStartsOn={0}
          touchTargets
          month={month}
          selected={selected}
          onDayClick={date => onSelect(date, !isSameMonth(date, month))}
          onMonthChange={date => onMonthChange(date, isBefore(date, month))}
          labels={{ labelPrevious: () => 'Mês anterior', labelNext: () => 'Próximo mês' }}
          formatters={{ formatCaption: date => format(date, "MMMM 'de' yyyy", { locale: ptBR }) }}
          className="p-0"
          classNames={{
            months: 'w-full',
            month: 'w-full space-y-2',
            caption: 'relative flex min-h-11 items-center justify-center px-12',
            caption_label: 'text-center text-base font-bold',
            nav_button: buttonVariants({ variant: 'ghost', size: 'icon' }),
            nav_button_previous: 'absolute left-0',
            nav_button_next: 'absolute right-0',
            head_row: 'grid grid-cols-7',
            head_cell: 'py-2 text-center text-xs font-semibold text-muted-foreground',
            row: 'grid grid-cols-7',
            cell: 'grid min-w-0 place-items-center p-0',
            day: 'flex h-11 w-full min-w-11 max-w-14 flex-col items-center justify-center rounded-lg text-sm tabular-nums hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
          }}
          components={{ DayContent: AgendaDayContent }}
        />
      </DayIndicatorsContext.Provider>
    </Card>
  );
}
