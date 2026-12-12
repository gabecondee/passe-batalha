import { useInfiniteQuery } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import type { Json, Tables } from '@/integrations/supabase/types';
import type { WeekDayKey } from '@/components/training/TrainingPlanDialog';

export interface WorkoutHistoryRange {
  start: string;
  end: string;
}

interface WorkoutHistoryExercise {
  name: string;
  sets: { index: number; reps: number; weight: number }[];
}

export interface WorkoutHistoryEntry {
  id: string;
  date: string | null;
  status: 'success' | 'early-end';
  exercisesDone: number | null;
  exercisesTotal: number | null;
  setsDone: number | null;
  setsTotal: number | null;
  duration: number | null;
  exercises: WorkoutHistoryExercise[];
}

type HistoryRow = Pick<Tables<'workout_logs'>, 'id' | 'date' | 'status' | 'details'>;

const pageSize = 15;

function record(value: Json | undefined) {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value : undefined;
}

function readNumber(value: Json | undefined) {
  const number = typeof value === 'string' && value.trim() ? Number(value) : value;
  return typeof number === 'number' && Number.isFinite(number) && number >= 0 ? number : null;
}

function readEntry(row: HistoryRow): WorkoutHistoryEntry {
  const details = record(row.details);
  const summary = record(details?.summary);
  const exerciseData = details?.exercises;
  const exerciseRows = Array.isArray(exerciseData) ? exerciseData : null;
  const exercises = exerciseRows?.flatMap(value => {
    const exercise = record(value);
    if (typeof exercise?.name !== 'string') return [];
    const sets = Array.isArray(exercise.sets) ? exercise.sets.flatMap((value, position) => {
      const set = record(value);
      const reps = readNumber(set?.reps);
      if (reps === null) return [];
      return [{ index: readNumber(set?.index) ?? position + 1, reps, weight: readNumber(set?.weight) ?? 0 }];
    }) : [];
    return [{ name: exercise.name, sets }];
  }) ?? [];
  const exercisesDone = readNumber(summary?.exercises_done) ?? (exerciseRows ? exercises.length : null);
  const setsDone = readNumber(summary?.sets_done) ?? (exerciseRows ? exercises.reduce((total, exercise) => total + exercise.sets.length, 0) : null);
  const completed = row.status === 'success';

  return {
    id: row.id,
    date: row.date,
    status: completed ? 'success' : 'early-end',
    exercisesDone,
    exercisesTotal: readNumber(summary?.exercises_total) ?? (completed ? exercisesDone : null),
    setsDone,
    setsTotal: readNumber(summary?.sets_total) ?? (completed ? setsDone : null),
    duration: readNumber(details?.duration_min),
    exercises,
  };
}

export function useWorkoutHistory(open: boolean, period: WorkoutHistoryRange | null, day: WeekDayKey | 'all') {
  const { user } = useAuth();
  const userId = user?.id;

  return useInfiniteQuery({
    queryKey: ['workout-history', userId, period?.start, period?.end, day],
    enabled: open && Boolean(userId && period),
    initialPageParam: 0,
    queryFn: async ({ pageParam, signal }) => {
      if (!userId || !period) throw new Error('Histórico indisponível.');

      const query = supabase
        .from('workout_logs')
        .select('id, date, status, details')
        .eq('user_id', userId)
        .in('status', ['success', 'early-end'])
        .gte('date', period.start)
        .lte('date', period.end);

      if (day !== 'all') query.contains('details', { day });

      const { data, error } = await query
        .order('date', { ascending: false })
        .order('created_at', { ascending: false })
        .order('id', { ascending: false })
        .range(pageParam, pageParam + pageSize)
        .abortSignal(signal);

      if (error) throw error;
      return {
        entries: (data ?? []).slice(0, pageSize).map(readEntry),
        nextOffset: data && data.length > pageSize ? pageParam + pageSize : undefined,
      };
    },
    getNextPageParam: page => page.nextOffset,
    retry: false,
  });
}
