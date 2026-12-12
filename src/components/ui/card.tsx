import { Slot } from '@radix-ui/react-slot';
import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';

type CardProps = ComponentPropsWithoutRef<'div'> & { variant?: 'default' | 'interactive'; asChild?: boolean };

export function Card({ asChild, variant = 'default', className, ...props }: CardProps) {
  const Component = asChild ? Slot : 'div';
  return <Component {...props} className={cn(
    'rounded-2xl border border-border bg-card p-4 text-card-foreground md:p-5',
    variant === 'interactive' && 'block hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
    className,
  )} />;
}

export function CardHeader({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div {...props} className={cn('space-y-1 pb-3', className)} />;
}

export function CardTitle({ className, ...props }: ComponentPropsWithoutRef<'h3'>) {
  return <h3 {...props} className={cn('text-base font-bold', className)} />;
}

export function CardContent(props: ComponentPropsWithoutRef<'div'>) {
  return <div {...props} />;
}

export function CardFooter({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div {...props} className={cn('flex flex-wrap items-center gap-2 pt-3', className)} />;
}
