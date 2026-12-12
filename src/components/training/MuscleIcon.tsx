import { MuscleId } from '@/lib/workoutStorage';
import chest from '@/assets/muscles/chest.webp';
import back from '@/assets/muscles/back.webp';
import shoulders from '@/assets/muscles/shoulders.webp';
import trapezius from '@/assets/muscles/trapezius.webp';
import biceps from '@/assets/muscles/biceps.webp';
import triceps from '@/assets/muscles/triceps.webp';
import forearms from '@/assets/muscles/forearms.webp';
import abs from '@/assets/muscles/abs.webp';
import glutes from '@/assets/muscles/glutes.webp';
import quads from '@/assets/muscles/quads.webp';
import hamstrings from '@/assets/muscles/hamstrings.webp';
import adductors from '@/assets/muscles/adductors.webp';
import abductors from '@/assets/muscles/abductors.webp';
import calves from '@/assets/muscles/calves.webp';
import cardio from '@/assets/muscles/cardio.webp';
import full_body from '@/assets/muscles/full_body.webp';
import { cn } from '@/lib/utils';

const IMAGES: Record<MuscleId, string> = {
  chest,
  back,
  shoulders,
  trapezius,
  biceps,
  triceps,
  forearms,
  abs,
  glutes,
  quads,
  hamstrings,
  adductors,
  abductors,
  calves,
  cardio,
  full_body,
};

interface MuscleIconProps {
  id: MuscleId;
  className?: string;
}

export function MuscleIcon({ id, className }: MuscleIconProps) {
  return (
    <img
      src={IMAGES[id]}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      width={256}
      height={256}
      draggable={false}
      className={cn('object-contain', className)}
    />
  );
}
