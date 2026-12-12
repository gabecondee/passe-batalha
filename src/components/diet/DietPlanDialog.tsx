import { useEffect, useMemo, useState, type ComponentProps } from 'react';
import { CalendarIcon } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { NumberStepper } from '@/components/layout/NumberStepper';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { FormField } from '@/components/ui/form-field';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useGame } from '@/contexts/GameContext';
import { supabase } from '@/integrations/supabase/client';
import type { TablesUpdate } from '@/integrations/supabase/types';

export interface DietPlan {
  gender: 'homem' | 'mulher';
  age: number;
  height: number;
  weight: number;
  activity: 'sedentario' | 'leve' | 'moderado' | 'intenso';
  goal: 'perder' | 'ganhar' | 'manutencao';
}

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onGenerate: (plan: DietPlan) => void;
  initial?: Partial<DietPlan>;
  onCloseAutoFocus?: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

function calculateAgeFromBirthDate(birthDateString?: string | null): number | null {
  if (!birthDateString) return null;
  const cleanDate = birthDateString.slice(0, 10);
  const today = new Date();
  const birth = new Date(cleanDate + 'T00:00:00');
  if (isNaN(birth.getTime())) return null;
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age >= 0 ? age : null;
}

const activities = [
  { id: 'sedentario', label: 'Sedentário' },
  { id: 'leve', label: 'Leve' },
  { id: 'moderado', label: 'Moderado' },
  { id: 'intenso', label: 'Intenso' },
] as const;

const goals = [
  { id: 'perder', label: 'Perder peso' },
  { id: 'ganhar', label: 'Ganhar massa' },
  { id: 'manutencao', label: 'Manutenção' },
] as const;

export function DietPlanDialog({ open, onOpenChange, onGenerate, initial, onCloseAutoFocus }: Props) {
  const { user, refreshProfile } = useGame();

  const profileAge = useMemo(() => calculateAgeFromBirthDate(user.birthDate), [user.birthDate]);

  const profileGender: 'homem' | 'mulher' | null = useMemo(() => {
    if (user.gender === 'male' || user.gender === 'homem') return 'homem';
    if (user.gender === 'female' || user.gender === 'mulher') return 'mulher';
    return null;
  }, [user.gender]);

  const [birthDate, setBirthDate] = useState<string>(user.birthDate || '');
  const [gender, setGender] = useState<'homem' | 'mulher'>(profileGender ?? (initial?.gender === 'mulher' ? 'mulher' : 'homem'));
  const [age, setAge] = useState<number>(profileAge ?? initial?.age ?? 25);
  const [height, setHeight] = useState<number>(user.height ?? initial?.height ?? 175);
  const [weight, setWeight] = useState<number>(user.weight ?? initial?.weight ?? 72);
  const [activity, setActivity] = useState<DietPlan['activity']>(initial?.activity ?? 'moderado');
  const [goal, setGoal] = useState<DietPlan['goal']>(initial?.goal ?? 'ganhar');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      const computedAge = calculateAgeFromBirthDate(user.birthDate) ?? profileAge ?? initial?.age ?? 25;
      setAge(computedAge);
      setHeight(user.height ?? initial?.height ?? 175);
      setWeight(user.weight ?? initial?.weight ?? 72);
      setBirthDate(user.birthDate || '');
      if (profileGender) setGender(profileGender);
      setActivity(initial?.activity ?? 'moderado');
      setGoal(initial?.goal ?? 'ganhar');
    }
  }, [open, initial, user.birthDate, user.height, user.weight, profileAge, profileGender]);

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
      return format(d, "dd/MM/yyyy", { locale: ptBR });
    } catch {
      return null;
    }
  }, [birthDate]);

  const submit = async () => {
    setSaving(true);
    try {
      // Obter o ID do usuário real no Supabase
      const { data: { user: authUser } } = await supabase.auth.getUser();
      const targetUserId = authUser?.id || user?.id;

      if (targetUserId) {
        const updates: TablesUpdate<'profiles'> = {};
        if (!user.gender && gender) updates.gender = gender === 'homem' ? 'male' : 'female';
        if (!user.birthDate && birthDate) updates.birth_date = birthDate;
        if (!user.height && height) updates.height = height;
        if (!user.weight && weight) updates.weight = weight;

        if (Object.keys(updates).length > 0) {
          const { error } = await supabase.from('profiles').update(updates).eq('id', targetUserId);
          if (!error) {
            await refreshProfile();
          }
        }
      }

      const finalAge = profileAge ?? calculateAgeFromBirthDate(birthDate) ?? age;
      onGenerate({
        gender: profileGender ?? gender,
        age: finalAge,
        height: user.height ?? height,
        weight: user.weight ?? weight,
        activity,
        goal,
      });
      onOpenChange(false);
    } finally {
      setSaving(false);
    }
  };

  const needsProfile = !profileGender || !user.birthDate || !user.height || !user.weight;

  return (
    <ResponsiveDialog
      title="Configurar plano alimentar"
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={onCloseAutoFocus}
      closeLabel="Cancelar"
      scrollBody
      actions={<Button type="button" onClick={submit} loading={saving}>Salvar plano</Button>}
    >
      <div className="space-y-4">
        {needsProfile && (
          <fieldset className="space-y-4">
            <legend className="mb-2 text-base font-bold">Dados do perfil</legend>
            {!profileGender && (
              <FormField label="Sexo">
                {field => (
                  <Select value={gender} onValueChange={value => {
                    if (value === 'homem' || value === 'mulher') setGender(value);
                  }}>
                    <SelectTrigger {...field}><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="homem">Homem</SelectItem>
                      <SelectItem value="mulher">Mulher</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              </FormField>
            )}
            {!user.birthDate && (
              <FormField label="Data de nascimento">
                {field => (
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button {...field} type="button" variant="outline" className="w-full justify-start">
                        <CalendarIcon aria-hidden="true" />
                        {formattedBirthDate ?? 'Selecionar data'}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        captionLayout="dropdown-buttons"
                        fromYear={1920}
                        toYear={new Date().getFullYear()}
                        selected={birthDate ? parseISO(birthDate) : undefined}
                        onSelect={date => {
                          if (date) setBirthDate(format(date, 'yyyy-MM-dd'));
                        }}
                        locale={ptBR}
                        initialFocus
                        touchTargets
                      />
                    </PopoverContent>
                  </Popover>
                )}
              </FormField>
            )}
            {!user.height && (
              <NumberStepper
                editable label="Altura (cm)" value={String(height)} min={120} max={230} inputStep={1}
                parseAdjustmentValue={Number} onChange={value => {
                  const amount = Number(value);
                  if (Number.isFinite(amount)) setHeight(Math.min(230, Math.max(120, amount)));
                }}
              />
            )}
            {!user.weight && (
              <NumberStepper
                editable label="Peso (kg)" value={String(weight)} min={30} max={250} inputStep={1}
                parseAdjustmentValue={Number} onChange={value => {
                  const amount = Number(value);
                  if (Number.isFinite(amount)) setWeight(Math.min(250, Math.max(30, amount)));
                }}
              />
            )}
          </fieldset>
        )}
        <FormField label="Nível de atividade física">
          {field => (
            <Select value={activity} onValueChange={value => {
              const option = activities.find(item => item.id === value);
              if (option) setActivity(option.id);
            }}>
              <SelectTrigger {...field}><SelectValue /></SelectTrigger>
              <SelectContent>
                {activities.map(option => <SelectItem key={option.id} value={option.id}>{option.label}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </FormField>
        <FormField label="Objetivo">
          {field => (
            <Select value={goal} onValueChange={value => {
              const option = goals.find(item => item.id === value);
              if (option) setGoal(option.id);
            }}>
              <SelectTrigger {...field}><SelectValue /></SelectTrigger>
              <SelectContent>
                {goals.map(option => <SelectItem key={option.id} value={option.id}>{option.label}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </FormField>
      </div>
    </ResponsiveDialog>
  );
}
