import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { Drawer as DrawerPrimitive } from 'vaul';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Drawer({ autoFocus = true, ...props }: ComponentPropsWithoutRef<typeof DrawerPrimitive.Root>) {
  return <DrawerPrimitive.Root {...props} autoFocus={autoFocus} />;
}
export const DrawerTrigger = DrawerPrimitive.Trigger;
export const DrawerClose = DrawerPrimitive.Close;
export const DrawerTitle = DrawerPrimitive.Title;
export const DrawerDescription = DrawerPrimitive.Description;

export const DrawerContent = forwardRef<
  ElementRef<typeof DrawerPrimitive.Content>,
  ComponentPropsWithoutRef<typeof DrawerPrimitive.Content> & { closeDisabled?: boolean }
>(
  ({ className, children, closeDisabled, ...props }, ref) => (
    <DrawerPrimitive.Portal>
      <DrawerPrimitive.Overlay className="fixed inset-0 z-50 bg-background/80 motion-reduce:animate-none motion-reduce:transition-none" />
      <DrawerPrimitive.Content ref={ref} {...props} className={cn(
        'fixed inset-x-0 bottom-0 z-50 flex max-h-dvh flex-col overflow-y-auto rounded-t-2xl border border-border bg-card p-4 shadow-overlay motion-reduce:animate-none motion-reduce:transition-none',
        className,
      )}>
        <DrawerPrimitive.Handle className="mx-auto mb-3 shrink-0 data-[vaul-handle]:bg-muted-foreground" />
        <DrawerPrimitive.Close asChild>
          <Button type="button" variant="ghost" size="icon" className="absolute right-2 top-2" aria-label="Fechar" disabled={closeDisabled}>
            <X aria-hidden="true" />
          </Button>
        </DrawerPrimitive.Close>
        {children}
      </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
  ),
);
DrawerContent.displayName = 'DrawerContent';
