import { WorkoutResultDialog } from '@/components/training/WorkoutResultDialog';
export function NutritionRewardDialog({ open, onClose, meals = 0 }: { open: boolean; onClose: () => void; meals?: number }) {
  return <WorkoutResultDialog open={open} onClose={onClose} activity="diet" variant="success" exercisesDone={meals} exercisesTotal={meals} durationMin={0} />;
}
