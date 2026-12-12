import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import MealDetail from './MealDetail';

const actions = vi.hoisted(() => ({
  addFood: vi.fn(), updateFood: vi.fn(), deleteFood: vi.fn(), deleteMeal: vi.fn(), renameMeal: vi.fn(), estimate: vi.fn(),
}));

vi.mock('@/components/layout/MainLayout', () => ({ MainLayout: ({ children }: { children: React.ReactNode }) => <main>{children}</main> }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { functions: { invoke: actions.estimate } } }));
vi.mock('@/hooks/useMeals', async importOriginal => {
  const { sumMeal } = await importOriginal<typeof import('@/hooks/useMeals')>();
  return {
    sumMeal,
    useMeals: () => ({
      ...actions,
      isLoading: false,
      meals: [
        { id: 'nova', name: 'Nova refeição', time: '08:30', foods: [] },
        { id: 'almoco', name: 'Almoço', time: '12:00', foods: [
          { id: 'arroz', name: 'Arroz', quantity: '2', kcal: 180, carbs: 40, protein: 3, fat: 1 },
        ] },
      ],
    }),
  };
});

beforeEach(() => vi.clearAllMocks());
afterEach(cleanup);

function renderMeal(id: string) {
  return render(
    <MemoryRouter initialEntries={[`/diet/meal/${id}`]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/diet" element={<h1>Dieta</h1>} />
        <Route path="/diet/meal/:id" element={<MealDetail />} />
      </Routes>
    </MemoryRouter>,
  );
}

it('registers the first food from a new meal with the existing numeric inputs', () => {
  renderMeal('nova');
  expect(screen.getByText('Nenhum alimento registrado')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Registrar alimento' }));
  const dialog = within(screen.getByRole('dialog', { name: 'Registrar alimento' }));

  fireEvent.change(dialog.getByRole('textbox', { name: 'Alimento' }), { target: { value: 'Ovos' } });
  fireEvent.change(dialog.getByRole('spinbutton', { name: /^Quantidade/ }), { target: { value: '2.5' } });
  fireEvent.click(dialog.getByRole('button', { name: 'Aumentar Energia (kcal)' }));
  fireEvent.change(dialog.getByRole('spinbutton', { name: /Proteínas/ }), { target: { value: '12.5' } });
  fireEvent.click(dialog.getByRole('button', { name: 'Salvar alimento' }));

  expect(actions.addFood).toHaveBeenCalledExactlyOnceWith('nova', {
    name: 'Ovos', quantity: '2.5', kcal: 10, carbs: 0, protein: 12.5, fat: 0, time: '',
  });
});

it('keeps the editable form when an inline deletion is canceled and only deletes on confirmation', async () => {
  renderMeal('almoco');
  const edit = screen.getByRole('button', { name: 'Editar Arroz' });
  expect(edit).toHaveAccessibleDescription('2 180 kcal');
  fireEvent.click(edit);
  const dialog = within(screen.getByRole('dialog', { name: 'Editar alimento' }));
  fireEvent.change(dialog.getByRole('textbox', { name: 'Alimento' }), { target: { value: 'Arroz integral' } });
  fireEvent.click(dialog.getByRole('button', { name: 'Excluir alimento' }));
  const alert = within(screen.getByRole('alertdialog', { name: 'Excluir alimento?' }));
  expect(alert.getByText(/“Arroz”/)).toBeInTheDocument();
  fireEvent.click(alert.getByRole('button', { name: 'Cancelar' }));
  await waitFor(() => expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument());
  expect(actions.deleteFood).not.toHaveBeenCalled();
  expect(dialog.getByRole('textbox', { name: 'Alimento' })).toHaveValue('Arroz integral');

  fireEvent.click(dialog.getByRole('button', { name: 'Excluir alimento' }));
  fireEvent.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'Excluir' }));
  expect(actions.deleteFood).toHaveBeenCalledExactlyOnceWith('almoco', 'arroz');
});

it('asks before deleting the meal and returns to Dieta after confirmation', async () => {
  renderMeal('almoco');
  fireEvent.click(screen.getByRole('button', { name: 'Excluir refeição' }));
  const alert = within(screen.getByRole('alertdialog', { name: 'Excluir refeição?' }));
  expect(actions.deleteMeal).not.toHaveBeenCalled();
  fireEvent.click(alert.getByRole('button', { name: 'Excluir' }));

  expect(actions.deleteMeal).toHaveBeenCalledExactlyOnceWith('almoco');
  expect(await screen.findByRole('heading', { name: 'Dieta' })).toBeInTheDocument();
});
