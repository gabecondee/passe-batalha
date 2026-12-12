import type { DayWorkout, WorkoutLogDetails, WorkoutStatus } from '@/lib/workoutStorage';

export const mergeWorkoutDetails = (base: DayWorkout, details: WorkoutLogDetails): DayWorkout => ({
  muscles: details.muscles?.length ? details.muscles : base.muscles,
  exercises: base.exercises.map((exercise) => {
    const savedExercise = details.exercises.find(
      (item) => item.exercise_id === exercise.id || item.name === exercise.name,
    );

    if (!savedExercise) return exercise;

    return {
      ...exercise,
      sets: exercise.sets.map((set, index) => {
        const savedSet = savedExercise.sets.find((item) => item.index === index + 1);
        if (!savedSet) return set;

        return {
          ...set,
          reps: Number(savedSet.reps) || 0,
          weight: Number(savedSet.weight) || 0,
          done: !!savedSet.done,
        };
      }),
    };
  }),
});

export const resetChecks = (w: DayWorkout): DayWorkout => ({
  ...w,
  exercises: w.exercises.map((e) => ({
    ...e,
    sets: e.sets.map((s) => ({ ...s, done: false })),
  })),
});

export const buildWorkoutDetails = (
  status: WorkoutStatus,
  source: DayWorkout,
  day: string,
  startedAt: number | null,
): WorkoutLogDetails => {
  const exercisesTotal = source.exercises.length;
  const exercisesDone = source.exercises.filter(
    (e) => e.sets.length > 0 && e.sets.every((s) => s.done),
  ).length;
  const setsTotal = source.exercises.reduce((sum, exercise) => sum + exercise.sets.length, 0);
  const setsDone = source.exercises.reduce(
    (sum, exercise) => sum + exercise.sets.filter((set) => set.done).length,
    0,
  );
  const keepAllSets = status === 'in-progress';

  return {
    day,
    muscles: source.muscles,
    started_at: startedAt ? new Date(startedAt).toISOString() : null,
    finished_at: status === 'in-progress' ? null : new Date().toISOString(),
    duration_min: startedAt ? Math.max(1, Math.round((Date.now() - startedAt) / 60000)) : 0,
    status,
    summary: {
      exercises_done: exercisesDone,
      exercises_total: exercisesTotal,
      sets_done: setsDone,
      sets_total: setsTotal,
    },
    exercises: source.exercises
      .map((exercise) => ({
        exercise_id: exercise.id,
        name: exercise.name,
        sets: exercise.sets
          .map((set, index) => ({ set, index }))
          .filter(({ set }) => keepAllSets || set.done)
          .map(({ set, index }) => ({
            index: index + 1,
            reps: Number(set.reps) || 0,
            weight: Number(set.weight) || 0,
            done: set.done,
          })),
      }))
      .filter((exercise) => keepAllSets || exercise.sets.length > 0),
  };
};
