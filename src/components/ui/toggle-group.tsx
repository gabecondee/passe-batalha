import * as TogglePrimitive from '@radix-ui/react-toggle-group';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { cn } from '@/lib/utils';

export const ToggleGroup = forwardRef<ElementRef<typeof TogglePrimitive.Root>, ComponentPropsWithoutRef<typeof TogglePrimitive.Root>>(
  ({ className, ...props }, ref) => <TogglePrimitive.Root ref={ref} {...props} className={cn('flex flex-wrap items-center gap-1', className)} />,
);
ToggleGroup.displayName = 'ToggleGroup';

export const ToggleGroupItem = forwardRef<ElementRef<typeof TogglePrimitive.Item>, ComponentPropsWithoutRef<typeof TogglePrimitive.Item>>(
  ({ className, ...props }, ref) => (
    <TogglePrimitive.Item ref={ref} {...props} className={cn(
      'inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-sm font-semibold hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 data-[state=on]:bg-primary data-[state=on]:text-primary-foreground',
      className,
    )} />
  ),
);
ToggleGroupItem.displayName = 'ToggleGroupItem';
