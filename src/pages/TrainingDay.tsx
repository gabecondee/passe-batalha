import { useState, useEffect, useMemo, useRef } from 'react';
import { toast } from 'sonner';
import { useParams } from 'react-router-dom';
import type { ExerciseDraft } from '@/components/training/AddExerciseDialog';
import { TrainingDayView, type TrainingResult } from '@/components/training/TrainingDayView';
import { buildWorkoutDetails, mergeWorkoutDetails, resetChecks } from '@/components/training/workout-session-details';
import { applyExerciseOrder, useTrainingExerciseOrder } from '@/hooks/useTrainingExerciseOrder';
import { MUSCLES, useTraining, type DayWorkout, type Exercise, type MuscleId } from '@/lib/workoutStorage';

const DAY_LABELS: Record<string, string> = {
  D: 'Domingo',
  S1: 'Segunda',
  T: 'Terça',
  Q1: 'Quarta',
  Q2: 'Quinta',
  S2: 'Sexta',
  S3: 'Sábado',
};

export default function TrainingDay() {
  const { day = '' } = useParams();

  const {
    exercises: allExercises,
    isLoading,
    dayMuscles,
    saveDayMuscles,
    addExercise,
    updateExercise,
    deleteExercise,
    getTodaysWorkout,
    startWorkout,
    updateActiveWorkout,
    logWorkout,
  } = useTraining();
  const { scope: orderScope, ids: exerciseIds, ready: orderReady, save: saveOrder } = useTrainingExerciseOrder(day);

  const [workoutState, setWorkout] = useState<DayWorkout>({ muscles: [], exercises: [] });
  const workout = useMemo(() => ({
    ...workoutState,
    exercises: applyExerciseOrder(workoutState.exercises, exerciseIds),
  }), [workoutState, exerciseIds]);
  const [started, setStarted] = useState(false);
  const [completedToday, setCompletedToday] = useState(false);
  const [restoredDay, setRestoredDay] = useState<string>();
  const [failedDay, setFailedDay] = useState<string>();
  const [restoreAttempt, setRestoreAttempt] = useState(0);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [activeWorkoutId, setActiveWorkoutId] = useState<string | null>(null);
  const activeWorkoutIdRef = useRef<string | null>(null);
  const workoutRef = useRef<DayWorkout>({ muscles: [], exercises: [] });
  const startedAtRef = useRef<number | null>(null);
  const [result, setResult] = useState<TrainingResult | null>(null);

  useEffect(() => {
    activeWorkoutIdRef.current = activeWorkoutId;
  }, [activeWorkoutId]);

  useEffect(() => {
    workoutRef.current = workout;
  }, [workout]);

  useEffect(() => {
    const dayEx = allExercises.filter(e => e.day_of_week === day);
    const currentMuscles = dayMuscles[day] || [];
    setWorkout(prev => {
      return {
        muscles: currentMuscles,
        exercises: dayEx.map(e => {
          const prevEx = prev.exercises.find(p => p.id === e.id);
          return {
            ...e,
            sets: e.sets.map((s, i) => ({
              ...s,
              reps: started ? (prevEx?.sets[i]?.reps ?? s.reps) : s.reps,
              weight: started ? (prevEx?.sets[i]?.weight ?? s.weight) : s.weight,
              done: started ? (prevEx?.sets[i]?.done || false) : false
            }))
          };
        })
      };
    });
  }, [allExercises, dayMuscles, day, started]);

  useEffect(() => {
    setStarted(false);
    setCompletedToday(false);
    setRestoredDay(undefined);
    setFailedDay(undefined);
    setActiveWorkoutId(null);
    startedAtRef.current = null;
  }, [day]);

  useEffect(() => {
    if (!isLoading) setHasLoaded(true);
  }, [isLoading]);

  useEffect(() => {
    if (!day) return;

    let cancelled = false;

    const restoreTodaysWorkout = async () => {
      const todayLog = await getTodaysWorkout(day);
      if (cancelled) return;
      setRestoredDay(day);
      if (!todayLog) return;

      if (todayLog.status === 'success') {
        setCompletedToday(true);
        setStarted(false);
        setActiveWorkoutId(null);
        return;
      }

      if (todayLog.status !== 'in-progress') return;

      const parsedStartedAt = todayLog.details.started_at
        ? Date.parse(todayLog.details.started_at)
        : Date.parse(todayLog.created_at || '');
      startedAtRef.current = Number.isFinite(parsedStartedAt) ? parsedStartedAt : Date.now();
      setActiveWorkoutId(todayLog.id);
      setStarted(true);
      setWorkout((prev) => mergeWorkoutDetails(prev, todayLog.details));
    };

    void restoreTodaysWorkout().catch(() => {
      if (!cancelled) setFailedDay(day);
    });

    return () => {
      cancelled = true;
    };
  }, [allExercises, day, getTodaysWorkout, restoreAttempt]);

  const finishWorkout = async (variant: 'success' | 'early-end') => {
    const details = buildWorkoutDetails(variant, workout, day, startedAtRef.current);
    const exercisesTotal = details.summary.exercises_total;
    const exercisesDone = details.summary.exercises_done;
    const durationMin = details.duration_min;

    try {
      await logWorkout(variant, day, details, activeWorkoutIdRef.current);
    } catch {
      toast.error('Não foi possível salvar o treino. Tente concluir novamente.');
      return;
    }

    // Reset done checks, keep reps/weight/info
    setWorkout(resetChecks(workout));
    setStarted(false);
    if (variant === 'success') {
      setCompletedToday(true);
    }
    setActiveWorkoutId(null);
    startedAtRef.current = null;
    setResult({ variant, exercisesDone, exercisesTotal, durationMin });
  };

  const handleStartToggle = () => {
    if (started) {
      finishWorkout('early-end');
    } else if (completedToday) {
      return;
    } else {
      startedAtRef.current = Date.now();
      setStarted(true);
      const details = buildWorkoutDetails('in-progress', workout, day, startedAtRef.current);
      startWorkout(day, details).then((id) => {
        if (id) {
          setActiveWorkoutId(id);
          updateActiveWorkout(id, buildWorkoutDetails('in-progress', workoutRef.current, day, startedAtRef.current));
        } else {
          setStarted(false);
          setCompletedToday(true);
          startedAtRef.current = null;
        }
      });
    }
  };

  const handleSaveMuscles = async (ids: MuscleId[]) => {
    const next = { ...workout, muscles: ids };
    setWorkout(next);
    if (started && activeWorkoutIdRef.current) {
      updateActiveWorkout(activeWorkoutIdRef.current, buildWorkoutDetails('in-progress', next, day, startedAtRef.current));
    }
    await saveDayMuscles(day, ids);
  };

  const handleAddExercise = async (draft: ExerciseDraft) => {
    await addExercise(day, draft);
  };

  const handleUpdateExercise = async (updated: Exercise) => {
    // update local UI immediately
    const next = {
      ...workout,
      exercises: workout.exercises.map((e) => (e.id === updated.id ? updated : e)),
    };
    setWorkout(next);
    if (!started) {
      updateExercise(updated.id, updated);
    } else if (activeWorkoutIdRef.current) {
      updateActiveWorkout(activeWorkoutIdRef.current, buildWorkoutDetails('in-progress', next, day, startedAtRef.current));
    }
  };

  const handleDeleteExercise = async (id: string) => {
    await deleteExercise(id);
  };

  const selectedMuscles = useMemo(
    () => MUSCLES.filter((m) => workout.muscles.includes(m.id)),
    [workout.muscles],
  );

  const totalSets = workout.exercises.reduce((s, e) => s + e.sets.length, 0);
  const doneSets = workout.exercises.reduce(
    (s, e) => s + e.sets.filter((x) => x.done).length,
    0,
  );
  const progress = completedToday ? 100 : totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
  const allComplete = totalSets > 0 && doneSets === totalSets;

  // Auto-finish (success) when the user marks the last set while started.
  useEffect(() => {
    if (started && allComplete) {
      finishWorkout('success');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, allComplete]);

  return (
    <TrainingDayView
      key={day}
      dayLabel={DAY_LABELS[day] || day}
      loading={(isLoading && !hasLoaded) || (!!day && restoredDay !== day)}
      readError={failedDay === day}
      onRetry={() => {
        setFailedDay(undefined);
        setRestoreAttempt(attempt => attempt + 1);
      }}
      started={started} completedToday={completedToday} progress={progress}
      exercises={workout.exercises} muscles={workout.muscles} selectedMuscles={selectedMuscles}
      orderScope={orderScope} orderReady={orderReady} saveOrder={saveOrder}
      result={result} onCloseResult={() => setResult(null)}
      handleStartToggle={handleStartToggle} handleSaveMuscles={handleSaveMuscles}
      handleAddExercise={handleAddExercise} handleUpdateExercise={handleUpdateExercise} handleDeleteExercise={handleDeleteExercise}
    />
  );
}
