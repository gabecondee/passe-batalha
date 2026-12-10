import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';

const orderKey = (userId: string, day: string) => ['training-exercise-order', userId, day];
const emptyOrder: string[] = [];

export function applyExerciseOrder<T extends { id: string }>(exercises: T[], order: string[]): T[] {
  const remaining = new Map(exercises.map(exercise => [exercise.id, exercise]));
  const sorted: T[] = [];
  for (const id of order) {
    const exercise = remaining.get(id);
    if (!exercise) continue;
    sorted.push(exercise);
    remaining.delete(id);
  }
  return [...sorted, ...remaining.values()];
}

export function useTrainingExerciseOrder(day: string) {
  const { user } = useAuth();
  const userId = user?.id ?? '';
  const cache = useQueryClient();
  const order = useQuery({
    queryKey: orderKey(userId, day),
    enabled: !!userId && !!day,
    retry: false,
    queryFn: async ({ signal }) => {
      const { data, error } = await supabase.from('training_exercise_orders')
        .select('exercise_ids').eq('user_id', userId).eq('day_of_week', day)
        .abortSignal(signal).maybeSingle();
      if (error) throw error;
      return data?.exercise_ids ?? emptyOrder;
    },
  });
  const save = useMutation({
    mutationFn: async ({ owner, weekday, ids }: { owner: string; weekday: string; ids: string[] }) => {
      const { error } = await supabase.from('training_exercise_orders')
        .upsert({ user_id: owner, day_of_week: weekday, exercise_ids: ids },
          { onConflict: 'user_id,day_of_week' });
      if (error) throw error;
    },
    onSuccess: async (_, { owner, weekday, ids }) => {
      const queryKey = orderKey(owner, weekday);
      await cache.cancelQueries({ queryKey });
      cache.setQueryData(queryKey, ids);
    },
    onError: () => toast.error('Não foi possível salvar a ordem dos exercícios. Tente novamente.'),
  });

  return {
    scope: `${userId}:${day}`,
    ids: order.data ?? emptyOrder,
    ready: order.isSuccess,
    save: (ids: string[]) => save.mutateAsync({ owner: userId, weekday: day, ids }),
  };
}
