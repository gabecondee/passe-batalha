import * as ProgressPrimitive from '@radix-ui/react-progress';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { cn } from '@/lib/utils';

export const Progress = forwardRef<ElementRef<typeof ProgressPrimitive.Root>, ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>>(
  ({ className, max = 100, value, ...props }, ref) => {
    const limit = Number.isFinite(max) && max > 0 ? max : 100;
    const current = typeof value === 'number' && Number.isFinite(value) ? Math.min(limit, Math.max(0, value)) : null;
    return (
      <ProgressPrimitive.Root ref={ref} {...props} className={cn('h-2 overflow-hidden rounded-full bg-muted', className)} max={limit} value={current}>
        <ProgressPrimitive.Indicator
          className="h-full rounded-full bg-primary motion-safe:transition-all motion-safe:duration-400 motion-safe:ease-out"
          style={{ width: current === null ? '0%' : `${current / limit * 100}%` }}
        />
      </ProgressPrimitive.Root>
    );
  },
);
Progress.displayName = 'Progress';
