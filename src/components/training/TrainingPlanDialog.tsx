import { useEffect, useMemo, useState, type ReactElement } from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { NumberStepper } from '@/components/layout/NumberStepper';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useGame } from '@/contexts/GameContext';
import { supabase } from '@/integrations/supabase/client';
import type { TablesUpdate } from '@/integrations/supabase/types';
import type { TrainingPlanData } from '@/lib/workoutStorage';

export type WeekDayKey = 'D' | 'S1' | 'T' | 'Q1' | 'Q2' | 'S2' | 'S3';

export interface TrainingPlan {
  age: number;
  height: number;
  weight: number;
  days: WeekDayKey[];
  time?: string;
}

interface TrainingPlanDialogProps {
  trigger: ReactElement;
  initial?: TrainingPlanData | null;
  onSave: (plan: TrainingPlan) => void;
}

const WEEK_DAYS: { key: WeekDayKey; label: string; full: string }[] = [
  { key: 'D', label: 'Dom', full: 'Domingo' },
  { key: 'S1', label: 'Seg', full: 'Segunda-feira' },
  { key: 'T', label: 'Ter', full: 'Terça-feira' },
  { key: 'Q1', label: 'Qua', full: 'Quarta-feira' },
  { key: 'Q2', label: 'Qui', full: 'Quinta-feira' },
  { key: 'S2', label: 'Sex', full: 'Sexta-feira' },
  { key: 'S3', label: 'Sáb', full: 'Sábado' },
];

const HEIGHT = { min: 120, max: 230 };
const WEIGHT = { min: 30, max: 200 };

function calculateAgeFromBirthDate(birthDateStr?: string): number | null {
  if (!birthDateStr) return null;
  const cleanDate = birthDateStr.slice(0, 10);
  const today = new Date();
  const birth = new Date(cleanDate + 'T00:00:00');
  if (isNaN(birth.getTime())) return null;
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age >= 0 ? age : null;
}

function resolveMeasure(value: string, original: number, { min, max }: { min: number; max: number }) {
  return value === String(original) ? original : Math.min(max, Math.max(min, Number(value)));
}

function formatMeasureAdjustment(value: number) {
  return String(Number(value.toFixed(1)));
}

export function TrainingPlanDialog({ trigger, initial, onSave }: TrainingPlanDialogProps) {
  const { user, refreshProfile } = useGame();
  const [open, setOpen] = useState(false);
  const profileAge = useMemo(() => calculateAgeFromBirthDate(user.birthDate), [user.birthDate]);
  const initialHeight = user.height ?? initial?.height ?? 175;
  const initialWeight = user.weight ?? initial?.weight ?? 70;

  const [birthDate, setBirthDate] = useState<string>(user.birthDate || '');
  const [age, setAge] = useState<number>(profileAge ?? initial?.age ?? 25);
  const [height, setHeight] = useState(String(initialHeight));
  const [weight, setWeight] = useState(String(initialWeight));
  const [days, setDays] = useState<WeekDayKey[]>([]);
  const [time, setTime] = useState('18:00');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      const computedAge = calculateAgeFromBirthDate(user.birthDate) ?? profileAge ?? initial?.age ?? 25;
      setAge(computedAge);
      setHeight(String(initialHeight));
      setWeight(String(initialWeight));
      setBirthDate(user.birthDate || '');
      setDays(initial?.days ?? []);
      setTime(initial?.time ?? '18:00');
    }
  }, [open, initial, user.birthDate, initialHeight, initialWeight, profileAge]);

  useEffect(() => {
    if (birthDate) {
      const calculated = calculateAgeFromBirthDate(birthDate);
      if (calculated !== null) setAge(calculated);
    }
  }, [birthDate]);

  const formattedBirthDate = useMemo(() => {
    if (!birthDate) return null;
    try {
      const d = parseISO(birthDate);
      if (isNaN(d.getTime())) return null;
      return format(d, 'dd/MM/yyyy', { locale: ptBR });
    } catch {
      return null;
    }
  }, [birthDate]);

  const handleSave = async () => {
    setSaving(true);
    const planHeight = resolveMeasure(height, initialHeight, HEIGHT);
    const planWeight = resolveMeasure(weight, initialWeight, WEIGHT);

    try {
      const { data: { user: authUser } } = await supabase.auth.getUser();
      const targetUserId = authUser?.id || user?.id;

      if (targetUserId) {
        const updates: TablesUpdate<'profiles'> = {};
        if (!user.weight && planWeight) updates.weight = planWeight;
        if (!user.height && planHeight) updates.height = planHeight;
        if (!user.birthDate && birthDate) updates.birth_date = birthDate;

        if (Object.keys(updates).length > 0) {
          const { error } = await supabase.from('profiles').update(updates).eq('id', targetUserId);
          if (error) {
            console.error('Erro ao atualizar profiles no TrainingPlanDialog:', error);
          } else {
            await refreshProfile();
          }
        }
      }

      onSave({ age, height: planHeight, weight: planWeight, days, time });
      setOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ResponsiveDialog
      title={initial ? 'Editar plano de treino' : 'Criar plano de treino'}
      trigger={trigger}
      open={open}
      onOpenChange={setOpen}
      closeLabel="Cancelar"
      closeDisabled={saving}
      scrollBody
      actions={
        <Button type="button" loading={saving} disabled={days.length === 0} onClick={handleSave}>
          Salvar plano
        </Button>
      }
    >
      <div className="space-y-4">
        {!user.birthDate && profileAge === null && (
          <FormField label="Data de nascimento">
            {field => (
              <Popover>
                <PopoverTrigger asChild>
                  <Button {...field} variant="outline" type="button" className="w-full justify-start" disabled={saving}>
                    <CalendarIcon aria-hidden="true" />
                    {formattedBirthDate || 'Selecionar data'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    captionLayout="dropdown-buttons"
                    fromYear={1920}
                    toYear={new Date().getFullYear()}
                    selected={birthDate ? parseISO(birthDate) : undefined}
                    defaultMonth={birthDate ? parseISO(birthDate) : undefined}
                    onSelect={date => date && setBirthDate(format(date, 'yyyy-MM-dd'))}
                    touchTargets
                    className="p-2"
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            )}
          </FormField>
        )}
        {!user.height && (
          <NumberStepper
            editable
            {...HEIGHT}
            label="Altura em cm"
            value={height}
            onChange={setHeight}
            inputStep={1}
            parseAdjustmentValue={Number}
            formatAdjustmentValue={formatMeasureAdjustment}
            disabled={saving}
          />
        )}
        {!user.weight && (
          <NumberStepper
            editable
            {...WEIGHT}
            label="Peso em kg"
            value={weight}
            onChange={setWeight}
            inputStep={1}
            parseAdjustmentValue={Number}
            formatAdjustmentValue={formatMeasureAdjustment}
            disabled={saving}
          />
        )}
        <fieldset className="space-y-2" disabled={saving}>
          <legend className="text-sm font-semibold">Dias de treino</legend>
          <ToggleGroup
            type="multiple"
            aria-label="Dias de treino"
            value={days}
            onValueChange={selected => setDays(selected.filter((day): day is WeekDayKey => WEEK_DAYS.some(option => option.key === day)))}
            className="gap-2"
          >
            {WEEK_DAYS.map(day => (
              <ToggleGroupItem key={day.key} value={day.key} aria-label={day.full}>
                {day.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </fieldset>
        <FormField label="Horário">
          {field => <Input {...field} type="time" value={time} onChange={event => setTime(event.target.value)} disabled={saving} />}
        </FormField>
      </div>
    </ResponsiveDialog>
  );
}
