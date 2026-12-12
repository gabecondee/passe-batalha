import * as SwitchPrimitive from '@radix-ui/react-switch';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { cn } from '@/lib/utils';

export const Switch = forwardRef<ElementRef<typeof SwitchPrimitive.Root>, ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>>(
  ({ className, ...props }, ref) => (
    <SwitchPrimitive.Root ref={ref} {...props} className={cn(
      'peer group inline-flex h-11 w-12 shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50',
      className,
    )}>
      <span className="flex h-6 w-12 items-center rounded-full border border-input bg-muted px-1 group-data-[state=checked]:bg-primary group-aria-[invalid=true]:border-destructive">
        <SwitchPrimitive.Thumb className="size-4 rounded-full bg-foreground motion-safe:transition-transform data-[state=checked]:translate-x-6 data-[state=checked]:bg-primary-foreground" />
      </span>
    </SwitchPrimitive.Root>
  ),
);
Switch.displayName = 'Switch';
