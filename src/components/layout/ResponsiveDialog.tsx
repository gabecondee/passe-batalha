import { useState, useSyncExternalStore, type ReactElement, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';

const DESKTOP = '(min-width: 768px)';

function subscribe(callback: () => void) {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

function isDesktop() {
  return window.matchMedia(DESKTOP).matches;
}

interface ResponsiveDialogProps {
  title: string;
  description?: string;
  trigger: ReactElement;
  children: ReactNode;
  actions?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeLabel?: string;
}

export function ResponsiveDialog({ title, description, trigger, children, actions, open, onOpenChange, closeLabel = 'Fechar' }: ResponsiveDialogProps) {
  const desktop = useSyncExternalStore(subscribe, isDesktop, () => false);
  const [presentation, setPresentation] = useState<'dialog' | 'drawer' | null>(null);
  const isOpen = open ?? presentation !== null;
  const useDialog = isOpen && presentation ? presentation === 'dialog' : desktop;
  const Root = useDialog ? Dialog : Drawer;
  const Trigger = useDialog ? DialogTrigger : DrawerTrigger;
  const Content = useDialog ? DialogContent : DrawerContent;
  const Title = useDialog ? DialogTitle : DrawerTitle;
  const Description = useDialog ? DialogDescription : DrawerDescription;
  const Close = useDialog ? DialogClose : DrawerClose;

  function handleOpenChange(open: boolean) {
    setPresentation(open ? (desktop ? 'dialog' : 'drawer') : null);
    onOpenChange?.(open);
  }

  return (
    <Root open={isOpen} onOpenChange={handleOpenChange}>
      <Trigger asChild>{trigger}</Trigger>
      <Content {...(description ? {} : { 'aria-describedby': undefined })}>
        <div className="space-y-2 pr-12">
          <Title className="text-lg font-bold">{title}</Title>
          {description && <Description className="text-sm text-muted-foreground">{description}</Description>}
        </div>
        <div className="py-3">{children}</div>
        <footer className="sticky bottom-0 flex flex-wrap justify-end gap-2 border-t border-border bg-card py-3">
          <Close asChild><Button type="button" variant="ghost">{closeLabel}</Button></Close>
          {actions}
        </footer>
      </Content>
    </Root>
  );
}
