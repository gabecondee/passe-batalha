import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { DietMealsSection } from '@/components/diet/DietMealsSection';
import { DietNutritionSummary } from '@/components/diet/DietNutritionSummary';
import { DietPlanDialog, type DietPlan } from '@/components/diet/DietPlanDialog';
import { MealDialog } from '@/components/diet/MealDialog';
import { NutritionRewardDialog } from '@/components/diet/NutritionRewardDialog';
import { WaterIntake } from '@/components/diet/WaterIntake';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { Button } from '@/components/ui/button';
import { useMeals } from '@/hooks/useMeals';
import { useNutritionDay } from '@/hooks/useNutritionDay';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useGame } from '@/contexts/GameContext';
import { emit } from '@/lib/eventBus';

interface NutritionTargets {
  kcal: number;
  protein: { g: number; pct: number };
  fat: { g: number; pct: number };
  carbs: { g: number; pct: number };
}

function computeTargets(
  plan: DietPlan,
  overrideWeight?: number,
  overrideHeight?: number,
  overrideAge?: number,
): NutritionTargets {
  const weight = overrideWeight ?? plan.weight;
  const height = overrideHeight ?? plan.height;
  const age = overrideAge ?? plan.age;

  const bmr =
    plan.gender === 'homem'
      ? 88.36 + 13.4 * weight + 4.8 * height - 5.7 * age
      : 447.6 + 9.2 * weight + 3.1 * height - 4.3 * age;
  const factor = { sedentario: 1.2, leve: 1.375, moderado: 1.55, intenso: 1.725 }[plan.activity];
  let kcal = bmr * factor;
  if (plan.goal === 'ganhar') kcal += 300;
  if (plan.goal === 'perder') kcal -= 300;
  kcal = Math.round(kcal);

  const proteinG = Math.round(weight * 2);
  const fatG = Math.round(weight * 1);
  const proteinKcal = proteinG * 4;
  const fatKcal = fatG * 9;
  const carbsKcal = Math.max(0, kcal - proteinKcal - fatKcal);
  const carbsG = Math.round(carbsKcal / 4);

  const totalKcal = kcal || 1;
  return {
    kcal,
    protein: { g: proteinG, pct: Math.round((proteinKcal / totalKcal) * 100) },
    fat: { g: fatG, pct: Math.round((fatKcal / totalKcal) * 100) },
    carbs: { g: carbsG, pct: Math.round((carbsKcal / totalKcal) * 100) },
  };
}

const goalLabel: Record<DietPlan['goal'], string> = {
  perder: 'Perder peso',
  ganhar: 'Ganhar massa',
  manutencao: 'Manutenção',
};

export default function Diet() {
  const { user } = useAuth();
  const { user: gameUser } = useGame();
  const navigate = useNavigate();
  const { meals, addMeal, isLoading: mealsLoading } = useMeals();
  const nutrition = useNutritionDay();
  const [plan, setPlan] = useState<DietPlan | null>(null);
  const [planDialog, setPlanDialog] = useState(false);
  const [mealDialog, setMealDialog] = useState(false);

  const [planRead, setPlanRead] = useState<'loading' | 'ready' | 'error'>('loading');
  const [planAttempt, setPlanAttempt] = useState(0);
  const formTrigger = useRef<HTMLButtonElement>(null);
  const planTrigger = useRef<HTMLButtonElement>(null);
  const mealAction = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const fetchPlan = async () => {
      const { data, error } = await supabase
        .from('diet_plans')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!active) return;
      if (error) {
        setPlanRead('error');
        console.error('Erro ao carregar plano alimentar:', error);
        return;
      }
      if (data) {
        const activity = data.activity;
        if ((data.gender !== 'homem' && data.gender !== 'mulher')
          || (activity !== 'sedentario' && activity !== 'leve' && activity !== 'moderado' && activity !== 'intenso')
          || (data.goal !== 'perder' && data.goal !== 'ganhar' && data.goal !== 'manutencao')) {
          setPlanRead('error');
          console.error('Plano alimentar com valores inválidos.');
          return;
        }
        setPlan({
          gender: data.gender,
          age: data.age,
          height: data.height,
          weight: Number(data.weight),
          activity,
          goal: data.goal,
        });
      }
      setPlanRead('ready');
    };
    void fetchPlan();
    return () => { active = false; };
  }, [user, planAttempt]);

  const handleGenerate = async (p: DietPlan) => {
    setPlan(p);

    if (user) {
      const computed = computeTargets(p);
      await supabase.from('diet_plans').insert({
        user_id: user.id,
        gender: p.gender,
        age: p.age,
        height: p.height,
        weight: p.weight,
        activity: p.activity,
        goal: p.goal,
        kcal_target: computed.kcal,
        protein_target: computed.protein.g,
        carbs_target: computed.carbs.g,
        fat_target: computed.fat.g
      });
      emit({ type: 'diet:plan-created' });
    }
  };

  const currentWeight = gameUser?.weight ?? plan?.weight;
  const currentHeight = gameUser?.height ?? plan?.height;
  const currentAge = useMemo(() => {
    if (!gameUser?.birthDate) return plan?.age;
    const cleanDate = gameUser.birthDate.slice(0, 10);
    const today = new Date();
    const birth = new Date(cleanDate + 'T00:00:00');
    if (isNaN(birth.getTime())) return plan?.age;
    let a = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) a--;
    return a >= 0 ? a : plan?.age;
  }, [gameUser?.birthDate, plan?.age]);

  const targets = useMemo(
    () => (plan ? computeTargets(plan, currentWeight, currentHeight, currentAge) : null),
    [plan, currentWeight, currentHeight, currentAge],
  );

  const { day, error, pending, refresh } = nutrition;
  const dayLoading = !day && !error;
  const consumed = useMemo(() => day?.meals
    .filter(meal => day.completed.includes(meal.id))
    .reduce((total, meal) => ({
      kcal: total.kcal + meal.kcal,
      carbs: total.carbs + meal.carbs,
      protein: total.protein + meal.protein,
      fat: total.fat + meal.fat,
    }), { kcal: 0, carbs: 0, protein: 0, fat: 0 }), [day]);

  const handleCreateMeal = async (name: string, time: string) => {
    const id = await addMeal(name, time);
    navigate(`/diet/meal/${id}`);
  };

  const planButton = (
    <Button ref={planTrigger} type="button" variant="outline" onClick={() => setPlanDialog(true)}>
      {plan ? 'Atualizar plano alimentar' : 'Criar plano alimentar'}
    </Button>
  );

  const planDetails = (plan || currentWeight) ? (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {plan && <div><dt className="text-muted-foreground">Objetivo</dt><dd>{goalLabel[plan.goal]}</dd></div>}
        {currentWeight ? (
          <div><dt className="text-muted-foreground">Peso atual</dt><dd className="tabular-nums">{currentWeight.toLocaleString('pt-BR')} kg</dd></div>
        ) : null}
      </dl>
      {plan && planButton}
    </div>
  ) : undefined;

  let planStatus;
  if (planRead === 'error') {
    planStatus = <PageState state="error" title="Não foi possível carregar o plano alimentar" onRetry={() => {
      setPlanRead('loading');
      setPlanAttempt(attempt => attempt + 1);
    }} />;
  } else if (planRead === 'loading' && !plan) {
    planStatus = <PageState state="loading" label="Carregando plano alimentar" />;
  } else if (!plan) {
    planStatus = <PageState state="empty" title="Nenhum plano alimentar" description="Crie um plano para acompanhar suas metas de consumo." action={planButton} />;
  }

  return (
    <MainLayout>
      <div className="mx-auto w-full max-w-3xl space-y-6 pb-16 md:pb-0">
        <PageHeader title="Dieta" backTo="/inventory" actions={
          <Button
            ref={formTrigger}
            type="button"
            className="mb-safe-area fixed inset-x-4 bottom-20 z-40 md:static md:mb-0"
            onClick={() => setMealDialog(true)}
          >
            <Plus aria-hidden="true" />
            Adicionar refeição
          </Button>
        } />
        {error && <PageState
          state="error"
          title="Não foi possível atualizar o registro diário"
          onRetry={() => void refresh()}
        />}
        <DietMealsSection
          day={day}
          meals={meals}
          loading={dayLoading || (!day && mealsLoading)}
          pending={pending}
          unavailable={Boolean(error)}
          onCheck={(id, checked) => {
            mealAction.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
            void nutrition.checkMeal(id, checked);
          }}
        />
        <DietNutritionSummary
          consumed={consumed}
          targets={targets ? { kcal: targets.kcal, carbs: targets.carbs.g, protein: targets.protein.g, fat: targets.fat.g } : undefined}
          loading={dayLoading}
          planDetails={planDetails}
          planStatus={planStatus}
        />
        <WaterIntake day={day} pending={pending} loading={dayLoading} onCheck={nutrition.checkWater} />
      </div>

      <DietPlanDialog
        open={planDialog}
        onOpenChange={setPlanDialog}
        onGenerate={handleGenerate}
        initial={plan ?? undefined}
        onCloseAutoFocus={event => {
          event.preventDefault();
          planTrigger.current?.focus();
        }}
      />
      <NutritionRewardDialog
        open={nutrition.reward}
        onClose={nutrition.closeReward}
        meals={day?.meals.length ?? 0}
        onCloseAutoFocus={event => {
          event.preventDefault();
          const previousAction = mealAction.current;
          (previousAction?.isConnected ? previousAction : formTrigger.current)?.focus();
        }}
      />
      <MealDialog
        open={mealDialog}
        onOpenChange={setMealDialog}
        onSave={handleCreateMeal}
        onCloseAutoFocus={event => {
          event.preventDefault();
          formTrigger.current?.focus();
        }}
      />
    </MainLayout>
  );
}
