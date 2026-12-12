import { useRef, useState, useSyncExternalStore, type ComponentProps, type ReactElement, type ReactNode } from 'react';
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
  trigger?: ReactElement;
  children: ReactNode;
  actions?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onCloseAutoFocus?: ComponentProps<typeof DialogContent>['onCloseAutoFocus'];
  closeLabel?: string;
  closeDisabled?: boolean;
  scrollBody?: boolean;
  feedback?: ReactNode;
}

export function ResponsiveDialog({
  title, description, trigger, children, actions, open, onOpenChange, onCloseAutoFocus,
  closeLabel = 'Fechar', closeDisabled = false, scrollBody = false, feedback,
}: ResponsiveDialogProps) {
  const desktop = useSyncExternalStore(subscribe, isDesktop, () => false);
  const heading = useRef<HTMLDivElement>(null);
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
    if (!open && closeDisabled) return;
    setPresentation(open ? (desktop ? 'dialog' : 'drawer') : null);
    onOpenChange?.(open);
  }

  return (
    <Root open={isOpen} onOpenChange={handleOpenChange} {...(!useDialog && { dismissible: !closeDisabled })}>
      {trigger && <Trigger asChild>{trigger}</Trigger>}
      <Content
        {...(description ? {} : { 'aria-describedby': undefined })}
        closeDisabled={closeDisabled}
        onCloseAutoFocus={onCloseAutoFocus}
        className={scrollBody ? 'flex min-h-0 flex-col gap-0 overflow-hidden' : undefined}
        onOpenAutoFocus={scrollBody && !useDialog ? event => {
          event.preventDefault();
          heading.current?.focus();
        } : undefined}
      >
        <div ref={heading} tabIndex={scrollBody && !useDialog ? -1 : undefined} className="shrink-0 space-y-2 pr-12">
          <Title className="text-lg font-bold">{title}</Title>
          {description && <Description className="text-sm text-muted-foreground">{description}</Description>}
        </div>
        <div className={scrollBody ? 'min-h-0 flex-1 overflow-y-auto overscroll-contain p-1 py-3' : 'py-3'}>{children}</div>
        <footer className={scrollBody
          ? 'flex shrink-0 flex-wrap justify-end gap-2 border-t border-border bg-card pt-3'
          : 'sticky bottom-0 flex flex-wrap justify-end gap-2 border-t border-border bg-card py-3'}>
          {feedback}
          <Close asChild><Button type="button" variant="ghost" disabled={closeDisabled}>{closeLabel}</Button></Close>
          {actions}
        </footer>
      </Content>
    </Root>
  );
}
