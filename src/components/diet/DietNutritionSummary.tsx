import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { ReactNode } from 'react';

interface NutritionAmounts {
  kcal: number;
  carbs: number;
  protein: number;
  fat: number;
}

interface DietNutritionSummaryProps {
  consumed?: NutritionAmounts;
  targets?: NutritionAmounts;
  loading: boolean;
  planDetails?: ReactNode;
  planStatus: ReactNode;
}

const rows = [
  { key: 'kcal', label: 'Energia', unit: 'kcal', caloriesPerUnit: 0 },
  { key: 'carbs', label: 'Carboidratos', unit: 'g', caloriesPerUnit: 4 },
  { key: 'protein', label: 'Proteínas', unit: 'g', caloriesPerUnit: 4 },
  { key: 'fat', label: 'Gorduras', unit: 'g', caloriesPerUnit: 9 },
] as const;

const amountsFormat = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
const shareFormat = new Intl.NumberFormat('pt-BR', { style: 'percent' });

export function DietNutritionSummary({ consumed, targets, loading, planDetails, planStatus }: DietNutritionSummaryProps) {
  const macroCalories = consumed ? consumed.carbs * 4 + consumed.protein * 4 + consumed.fat * 9 : 0;

  return (
    <PageSection title="Consumo de hoje">
      {loading && <PageState state="loading" label="Carregando consumo de hoje" />}
      {consumed && (
        <Card className="space-y-4">
          <ul className="space-y-4">
            {rows.map(({ key, label, unit, caloriesPerUnit }) => {
              const value = consumed[key];
              const target = targets?.[key];
              const quantity = `${amountsFormat.format(value)} ${unit}`;
              const amount = target === undefined ? quantity : `${quantity} de ${amountsFormat.format(target)} ${unit}`;

              return (
                <li key={key} className="space-y-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="text-sm font-semibold">{label}</span>
                    <span className="text-sm tabular-nums">{amount}</span>
                  </div>
                  {target !== undefined && target > 0 && (
                    <Progress aria-label={`Meta de ${label.toLocaleLowerCase('pt-BR')}`} value={value} max={target} aria-valuetext={amount} />
                  )}
                  {caloriesPerUnit > 0 && macroCalories > 0 && (
                    <p className="text-xs text-muted-foreground">
                      {shareFormat.format(value * caloriesPerUnit / macroCalories)} das calorias dos macronutrientes
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          {planDetails}
        </Card>
      )}
      {!consumed && planDetails && <Card>{planDetails}</Card>}
      {planStatus}
    </PageSection>
  );
}
