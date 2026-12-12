import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { cn } from '@/lib/utils';

export const Avatar = forwardRef<ElementRef<typeof AvatarPrimitive.Root>, ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>>(
  ({ className, ...props }, ref) => (
    <AvatarPrimitive.Root ref={ref} {...props} className={cn('relative inline-flex size-11 shrink-0 overflow-hidden rounded-full bg-muted', className)} />
  ),
);
Avatar.displayName = 'Avatar';

export const AvatarImage = forwardRef<ElementRef<typeof AvatarPrimitive.Image>, ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>>(
  ({ className, ...props }, ref) => <AvatarPrimitive.Image ref={ref} {...props} className={cn('size-full object-cover', className)} />,
);
AvatarImage.displayName = 'AvatarImage';

export const AvatarFallback = forwardRef<ElementRef<typeof AvatarPrimitive.Fallback>, ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>>(
  ({ className, ...props }, ref) => (
    <AvatarPrimitive.Fallback ref={ref} {...props} className={cn('grid size-full place-items-center rounded-full text-sm font-semibold', className)} />
  ),
);
AvatarFallback.displayName = 'AvatarFallback';
