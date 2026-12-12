import { format, isValid, parseISO } from 'date-fns';
import { CalendarDays } from 'lucide-react';
import { NumberStepper } from '@/components/layout/NumberStepper';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export interface ProfileFieldValues {
  name: string;
  klass: string;
  gender: string;
  birthDate: string;
  weight: string;
  height: string;
}

interface ProfileFieldsProps {
  values: ProfileFieldValues;
  onChange: (field: keyof ProfileFieldValues, value: string) => void;
}

const CLASSES = [
  { value: 'warrior', label: 'Guerreiro' },
  { value: 'guardian', label: 'Guardião' },
  { value: 'rogue', label: 'Ladino' },
  { value: 'mage', label: 'Mago' },
  { value: 'monk', label: 'Monge' },
  { value: 'paladin', label: 'Paladino' },
];

export function ProfileFields({ values, onChange }: ProfileFieldsProps) {
  const parsedDate = parseISO(values.birthDate);
  const selectedDate = isValid(parsedDate) ? parsedDate : undefined;

  return (
    <>
      <FormField label="Nome">
        {field => <Input {...field} value={values.name} onChange={event => onChange('name', event.target.value)} required />}
      </FormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Classe">
          {field => (
            <Select value={values.klass} onValueChange={value => onChange('klass', value)}>
              <SelectTrigger {...field}><SelectValue placeholder="Selecione sua classe" /></SelectTrigger>
              <SelectContent>
                {CLASSES.map(({ value, label }) => <SelectItem key={value} value={value}>{label}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </FormField>
        <FormField label="Sexo" optional>
          {field => (
            <Select value={values.gender} onValueChange={value => onChange('gender', value)}>
              <SelectTrigger {...field}><SelectValue placeholder="Selecione o sexo" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Masculino</SelectItem>
                <SelectItem value="female">Feminino</SelectItem>
                <SelectItem value="other">Outro</SelectItem>
              </SelectContent>
            </Select>
          )}
        </FormField>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <FormField label="Data de nascimento" optional>
          {field => (
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  {...field}
                  type="button"
                  variant="outline"
                  className="w-full justify-start"
                  aria-labelledby={`${field['aria-labelledby']} ${field.id}-value`}
                >
                  <CalendarDays aria-hidden="true" />
                  <span id={`${field.id}-value`}>{selectedDate ? format(selectedDate, 'dd/MM/yyyy') : 'dd/mm/aaaa'}</span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto rounded-2xl bg-card p-0 shadow-overlay motion-reduce:animate-none" align="start">
                <Calendar
                  mode="single"
                  captionLayout="dropdown-buttons"
                  fromYear={1920}
                  toYear={new Date().getFullYear()}
                  selected={selectedDate}
                  onSelect={date => date && onChange('birthDate', format(date, 'yyyy-MM-dd'))}
                  initialFocus
                  touchTargets
                />
              </PopoverContent>
            </Popover>
          )}
        </FormField>
        <NumberStepper
          editable label="Peso (kg)" value={values.weight} onChange={value => onChange('weight', value)}
          min={0} step={0.5} inputStep={0.1} parseAdjustmentValue={Number.parseFloat}
          formatAdjustmentValue={value => String(Number(value.toFixed(1)))}
        />
        <NumberStepper
          editable label="Altura (cm)" value={values.height} onChange={value => onChange('height', value)}
          min={0} inputStep={1} parseAdjustmentValue={Number.parseInt}
        />
      </div>
    </>
  );
}
