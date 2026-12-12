import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Apple, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { FoodDialog, type FoodEntry } from '@/components/diet/FoodDialog';
import { MealDialog } from '@/components/diet/MealDialog';
import { StatTile } from '@/components/game/StatTile';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { sumMeal, useMeals } from '@/hooks/useMeals';

type PendingDeletion =
  | { kind: 'meal'; name: string }
  | { kind: 'food'; id: string; name: string };

const grams = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const calories = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });

export default function MealDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { meals, isLoading, renameMeal, deleteMeal, addFood, updateFood, deleteFood } = useMeals();
  const meal = meals.find(item => item.id === id);

  const [renameOpen, setRenameOpen] = useState(false);
  const [foodOpen, setFoodOpen] = useState(false);
  const [editingFood, setEditingFood] = useState<FoodEntry>();
  const [pendingDeletion, setPendingDeletion] = useState<PendingDeletion>();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const registerButton = useRef<HTMLButtonElement>(null);
  const renameButton = useRef<HTMLButtonElement>(null);
  const foodTrigger = useRef<HTMLButtonElement | null>(null);
  const deleteTrigger = useRef<HTMLButtonElement | null>(null);

  if (isLoading || !meal) {
    return (
      <MainLayout>
        <div className="mx-auto w-full max-w-3xl space-y-6">
          <PageHeader title="Refeição" backTo="/diet" />
          {isLoading
            ? <PageState state="loading" label="Carregando refeição" />
            : <PageState state="empty" title="Refeição indisponível" description="Volte à Dieta para consultar suas refeições." />}
        </div>
      </MainLayout>
    );
  }

  const totals = sumMeal(meal);

  function focusTrigger(trigger: HTMLButtonElement | null) {
    (trigger?.isConnected ? trigger : registerButton.current)?.focus();
  }

  function openFood(trigger: HTMLButtonElement, food?: FoodEntry) {
    foodTrigger.current = trigger;
    setEditingFood(food);
    setFoodOpen(true);
  }

  function requestDeletion(target: PendingDeletion, trigger: HTMLButtonElement) {
    deleteTrigger.current = trigger;
    setPendingDeletion(target);
    setDeleteOpen(true);
  }

  function handleSaveFood(data: Omit<FoodEntry, 'id'>) {
    if (editingFood) void updateFood(meal.id, editingFood.id, data);
    else void addFood(meal.id, data);
  }

  function confirmDeletion() {
    if (!pendingDeletion) return;
    if (pendingDeletion.kind === 'meal') {
      void deleteMeal(meal.id);
      navigate('/diet');
      return;
    }

    void deleteFood(meal.id, pendingDeletion.id);
    deleteTrigger.current = null;
    if (foodOpen) {
      foodTrigger.current = null;
      setFoodOpen(false);
      setEditingFood(undefined);
    }
  }

  return (
    <MainLayout>
      <div className="mb-safe-area mx-auto w-full max-w-3xl space-y-6 pb-12 md:mb-0 md:pb-0">
        <PageHeader title={meal.name} description={meal.time || undefined} backTo="/diet" actions={
          <>
            <Button type="button" ref={renameButton} variant="outline" onClick={() => setRenameOpen(true)}>
              Editar refeição
            </Button>
            <Button type="button" ref={registerButton} onClick={event => openFood(event.currentTarget)}
              className="mb-safe-area fixed inset-x-4 bottom-20 z-40 md:static md:mb-0">
              <Plus aria-hidden="true" />
              Registrar alimento
            </Button>
          </>
        } />

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <StatTile compact label="Energia" value={totals.kcal} formatValue={value => `${calories.format(value)} kcal`} />
          <StatTile compact label="Carboidratos" value={totals.carbs} formatValue={value => `${grams.format(value)} g`} />
          <StatTile compact label="Proteínas" value={totals.protein} formatValue={value => `${grams.format(value)} g`} />
          <StatTile compact label="Gorduras" value={totals.fat} formatValue={value => `${grams.format(value)} g`} />
        </div>

        <PageSection title="Alimentos">
          {meal.foods.length === 0 ? (
            <PageState state="empty" title="Nenhum alimento registrado"
              description="Use Registrar alimento para adicionar o primeiro item desta refeição."
              illustration={<Apple className="size-6" />} />
          ) : (
            <PageState state="content">
              <ul className="space-y-2">
                {meal.foods.map(food => (
                  <li key={food.id}>
                    <Card className="flex items-center gap-2">
                      <Button type="button" variant="ghost" aria-label={`Editar ${food.name}`}
                        aria-describedby={`meal-food-${food.id}-quantity meal-food-${food.id}-energy`}
                        onClick={event => openFood(event.currentTarget, food)}
                        className="h-auto min-h-11 min-w-0 flex-1 justify-start whitespace-normal px-2 py-2 text-left">
                        <span className="min-w-0 flex-1 space-y-1 break-words">
                          <span className="block text-base font-bold">{food.name}</span>
                          <span id={`meal-food-${food.id}-quantity`} className="block text-sm font-normal text-muted-foreground">{food.quantity || '—'}</span>
                        </span>
                        <span id={`meal-food-${food.id}-energy`} className="shrink-0 text-xs tabular-nums text-muted-foreground">{calories.format(food.kcal)} kcal</span>
                        <ChevronRight aria-hidden="true" className="text-muted-foreground" />
                      </Button>
                      <Button type="button" size="icon" variant="ghost" className="shrink-0 text-destructive hover:text-destructive"
                        onClick={event => requestDeletion({ kind: 'food', id: food.id, name: food.name }, event.currentTarget)}
                        aria-label={`Excluir ${food.name}`}>
                        <Trash2 aria-hidden="true" />
                      </Button>
                    </Card>
                  </li>
                ))}
              </ul>
            </PageState>
          )}
        </PageSection>

        <Button type="button" variant="ghost" className="text-destructive hover:text-destructive"
          onClick={event => requestDeletion({ kind: 'meal', name: meal.name }, event.currentTarget)}>
          <Trash2 aria-hidden="true" />
          Excluir refeição
        </Button>
      </div>

      <MealDialog
        open={renameOpen}
        onOpenChange={setRenameOpen}
        onSave={(name, time) => void renameMeal(meal.id, name, time)}
        initialName={meal.name}
        initialTime={meal.time}
        onCloseAutoFocus={event => {
          event.preventDefault();
          focusTrigger(renameButton.current);
        }}
      />

      <FoodDialog
        open={foodOpen}
        onOpenChange={open => {
          setFoodOpen(open);
          if (!open) setEditingFood(undefined);
        }}
        onSave={handleSaveFood}
        initial={editingFood}
        onDelete={editingFood
          ? trigger => requestDeletion({ kind: 'food', id: editingFood.id, name: editingFood.name }, trigger)
          : undefined}
        onCloseAutoFocus={event => {
          event.preventDefault();
          focusTrigger(foodTrigger.current);
        }}
      />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent className="rounded-2xl border-border bg-card shadow-overlay motion-reduce:animate-none motion-reduce:transition-none"
          onCloseAutoFocus={event => {
            event.preventDefault();
            focusTrigger(deleteTrigger.current);
            setPendingDeletion(undefined);
          }}>
          <AlertDialogHeader>
            <AlertDialogTitle>{pendingDeletion?.kind === 'meal' ? 'Excluir refeição?' : 'Excluir alimento?'}</AlertDialogTitle>
            <AlertDialogDescription className="break-words">
              {pendingDeletion?.kind === 'meal'
                ? `“${pendingDeletion.name}” e todos os seus alimentos serão excluídos.`
                : `“${pendingDeletion?.name}” será removido da refeição.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 sm:space-x-0">
            <AlertDialogCancel className="mt-0">Cancelar</AlertDialogCancel>
            <AlertDialogAction className={buttonVariants({ variant: 'destructive' })} onClick={confirmDeletion}>
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </MainLayout>
  );
}
