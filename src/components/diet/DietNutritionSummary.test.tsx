import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { DietNutritionSummary } from './DietNutritionSummary';

afterEach(cleanup);

it('preserves the consumed amount above the target and shows macro calorie shares separately', () => {
  render(<DietNutritionSummary
    consumed={{ kcal: 1600, carbs: 100, protein: 100, fat: 0 }}
    targets={{ kcal: 1500, carbs: 130, protein: 90, fat: 50 }}
    loading={false}
    planStatus={null}
  />);

  const energy = screen.getByRole('progressbar', { name: 'Meta de energia' });
  expect(energy).toHaveAttribute('aria-valuenow', '1500');
  expect(energy).toHaveAttribute('aria-valuetext', '1.600 kcal de 1.500 kcal');
  expect(screen.getAllByText('50% das calorias dos macronutrientes')).toHaveLength(2);
});

it('distinguishes loading and confirmed zero consumption without a target', () => {
  const { rerender } = render(<DietNutritionSummary loading planStatus={null} />);
  expect(screen.getByRole('status')).toHaveTextContent('Carregando consumo de hoje');
  expect(screen.queryByText('0 kcal')).not.toBeInTheDocument();

  rerender(<DietNutritionSummary consumed={{ kcal: 0, carbs: 0, protein: 0, fat: 0 }} loading={false} planStatus={null} />);
  expect(screen.getByText('0 kcal')).toBeInTheDocument();
  expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
});
