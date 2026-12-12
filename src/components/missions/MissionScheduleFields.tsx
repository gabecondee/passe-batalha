import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { FormField } from '@/components/ui/form-field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import type { WeekDay } from '@/types/game';

const WEEK_DAYS: { value: WeekDay; label: string; name: string }[] = [
  { value: 'dom', label: 'Dom', name: 'Domingo' },
  { value: 'seg', label: 'Seg', name: 'Segunda-feira' },
  { value: 'ter', label: 'Ter', name: 'Terça-feira' },
  { value: 'qua', label: 'Qua', name: 'Quarta-feira' },
  { value: 'qui', label: 'Qui', name: 'Quinta-feira' },
  { value: 'sex', label: 'Sex', name: 'Sexta-feira' },
  { value: 'sab', label: 'Sáb', name: 'Sábado' },
];

interface MissionScheduleFieldsProps {
  weekDays: WeekDay[];
  deadline?: Date;
  firstDeadline: Date;
  currentYear: number;
  calendarOpen: boolean;
  scheduleEmpty: boolean;
  onWeekDaysChange: (weekDays: WeekDay[]) => void;
  onDeadlineChange: (deadline: Date) => void;
  onCalendarOpenChange: (open: boolean) => void;
}

export function MissionScheduleFields({
  weekDays, deadline, firstDeadline, currentYear, calendarOpen, scheduleEmpty,
  onWeekDaysChange, onDeadlineChange, onCalendarOpenChange,
}: MissionScheduleFieldsProps) {
  return (
    <fieldset className="min-w-0 space-y-3">
      <legend className="text-sm font-semibold">Programação</legend>
      <div className="space-y-2">
        <p className="text-sm font-semibold">Dias da semana</p>
        <ToggleGroup
          type="multiple"
          aria-label="Dias da semana"
          value={weekDays}
          onValueChange={values => onWeekDaysChange(
            values.flatMap(value => WEEK_DAYS.find(day => day.value === value)?.value ?? []),
          )}
        >
          {WEEK_DAYS.map(day => (
            <ToggleGroupItem key={day.value} value={day.value} aria-label={day.name}>
              {day.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <FormField label="Prazo" error={scheduleEmpty ? 'Nenhum dos dias selecionados ocorre até o prazo.' : undefined}>
        {control => (
          <Popover open={calendarOpen} onOpenChange={onCalendarOpenChange}>
            <PopoverTrigger asChild>
              <Button {...control} type="button" variant="outline" className="w-full justify-start">
                <CalendarIcon aria-hidden="true" />
                <span>{deadline ? format(deadline, 'dd/MM/yyyy') : 'Selecionar prazo'}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                touchTargets
                mode="single"
                captionLayout="dropdown-buttons"
                labels={{
                  labelMonthDropdown: () => 'Mês',
                  labelYearDropdown: () => 'Ano',
                  labelPrevious: () => 'Mês anterior',
                  labelNext: () => 'Próximo mês',
                }}
                fromYear={currentYear}
                toYear={currentYear + 10}
                selected={deadline}
                disabled={{ before: firstDeadline }}
                initialFocus
                onSelect={value => {
                  if (!value) return;
                  onDeadlineChange(value);
                  onCalendarOpenChange(false);
                }}
              />
            </PopoverContent>
          </Popover>
        )}
      </FormField>
    </fieldset>
  );
}
