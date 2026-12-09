import { useEffect, useState, type ReactNode } from 'react';
import { Info } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

export function MissionLimitsInfo({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [desktop, setDesktop] = useState(() => window.matchMedia('(min-width: 768px)').matches);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const update = () => { setDesktop(media.matches); setOpen(false); };
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);
  const trigger = <button type="button" aria-label="Informações sobre limites de missões" className="grid size-11 place-items-center rounded-md text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><Info aria-hidden="true" className="size-4" /></button>;
  return desktop ? <Popover modal open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild>{trigger}</PopoverTrigger>
    <PopoverContent align="end" className="w-80 max-w-[calc(100vw-1.5rem)]"><h2 className="mb-3 font-medium">Limites por dificuldade</h2>{children}</PopoverContent>
  </Popover> : <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild>{trigger}</DialogTrigger>
    <DialogContent className="!bottom-0 !left-0 !top-auto !w-full !max-w-none !translate-x-0 !translate-y-0 !rounded-t-2xl !rounded-b-none !p-4 max-h-[90dvh] overflow-y-auto data-[state=open]:!slide-in-from-bottom data-[state=closed]:!slide-out-to-bottom">
      <div aria-hidden="true" className="mx-auto h-1 w-10 rounded-full bg-muted-foreground/40" />
      <DialogTitle>Limites por dificuldade</DialogTitle>
      <DialogDescription className="sr-only">Informações sobre o limite de missões ativas.</DialogDescription>
      {children}
    </DialogContent>
  </Dialog>;
}
