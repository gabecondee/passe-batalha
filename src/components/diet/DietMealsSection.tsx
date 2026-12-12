import { Apple, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { sumMeal, type Meal } from '@/hooks/useMeals';
import type { NutritionDay } from '@/hooks/useNutritionDay';
import { getMealIcon } from '@/lib/mealIcon';

interface DietMealsSectionProps {
  day?: NutritionDay;
  meals: Meal[];
  loading: boolean;
  pending: boolean;
  unavailable: boolean;
  onCheck: (id: string, checked: boolean) => void;
}

export function DietMealsSection({ day, meals, loading, pending, unavailable, onCheck }: DietMealsSectionProps) {
  const rows = day?.meals ?? meals;
  let content;

  if (loading) {
    content = <PageState state="loading" label="Carregando refeições" />;
  } else if (rows.length === 0) {
    content = unavailable
      ? null
      : <PageState state="empty" title="Nenhuma refeição cadastrada" description="Adicione uma refeição para começar o registro." illustration={<Apple className="size-6" />} />;
  } else {
    content = (
      <PageState state="content">
        <ul className="space-y-2">
          {rows.map(meal => {
            const current = meals.find(item => item.id === meal.id);
            const kcal = 'kcal' in meal ? meal.kcal : sumMeal(meal).kcal;
            const Icon = getMealIcon(meal.name);

            return (
              <li key={meal.id}>
                <Card className="flex items-center gap-3">
                  <Checkbox
                    aria-label={`Concluir ${meal.name}`}
                    checked={day?.completed.includes(meal.id) ?? false}
                    disabled={pending || !day}
                    onCheckedChange={checked => onCheck(meal.id, checked === true)}
                  />
                  <Button asChild variant="ghost" className="h-auto min-h-11 min-w-0 flex-1 justify-start whitespace-normal px-2 py-2 text-left">
                    <Link to={`/diet/meal/${meal.id}`}>
                      <Icon aria-hidden="true" className="text-muted-foreground" />
                      <span className="min-w-0 flex-1 space-y-1 break-words">
                        <span className="block text-base font-bold">{meal.name}</span>
                        <span className="block text-sm font-normal text-muted-foreground">
                          {meal.time || (current && `${current.foods.length} ${current.foods.length === 1 ? 'item' : 'itens'}`)}
                        </span>
                      </span>
                      <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{Math.round(kcal).toLocaleString('pt-BR')} kcal</span>
                      <ChevronRight aria-hidden="true" className="text-muted-foreground" />
                    </Link>
                  </Button>
                </Card>
              </li>
            );
          })}
        </ul>
      </PageState>
    );
  }

  return (
    <PageSection title="Refeições de hoje" actions={
      <ResponsiveDialog
        title="Sobre o registro diário"
        trigger={<Button type="button" variant="ghost">Sobre o registro</Button>}
      >
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>Ao marcar a primeira refeição, a lista de hoje é preservada. Alterações posteriores no cadastro entram no próximo dia.</p>
          <p>O registro diário segue o horário de Brasília.</p>
        </div>
      </ResponsiveDialog>
    }>
      {content}
    </PageSection>
  );
}
