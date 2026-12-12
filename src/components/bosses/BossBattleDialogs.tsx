import { AlertTriangle, Check, X } from 'lucide-react';
import { useRef, useState, type MouseEventHandler, type ReactElement } from 'react';
import { createPortal } from 'react-dom';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { BattleDay } from '@/contexts/BossContext';
import { useDesktop } from '@/hooks/useDesktop';

export function BossPrimaryAction({ label, onClick }: { label: string; onClick: MouseEventHandler<HTMLButtonElement> }) {
  const desktop = useDesktop();
  if (desktop || typeof document === 'undefined') {
    return <Button type="button" aria-haspopup="dialog" onClick={onClick}>{label}</Button>;
  }

  // Keep the mobile action anchored to the viewport while MainLayout animates.
  return createPortal(
    <Button
      type="button"
      size="lg"
      aria-haspopup="dialog"
      className="fixed inset-x-4 bottom-16 z-40 mb-[env(safe-area-inset-bottom)]"
      onClick={onClick}
    >
      {label}
    </Button>,
    document.body,
  );
}

export function BossStartDialog({ label, duration, onStart }: { label: string; duration: number; onStart: () => void }) {
  const [open, setOpen] = useState(false);
  const origin = useRef<HTMLButtonElement>(null);

  return (
    <>
      <BossPrimaryAction label={label} onClick={event => { origin.current = event.currentTarget; setOpen(true); }} />
      <ResponsiveDialog
        title="Preparar-se para a batalha"
        open={open}
        onOpenChange={setOpen}
        onCloseAutoFocus={event => {
          event.preventDefault();
          origin.current?.focus();
        }}
        closeLabel="Cancelar"
        scrollBody
        actions={<Button type="button" onClick={() => { setOpen(false); onStart(); }}>Iniciar batalha</Button>}
      >
        <div className="space-y-3 text-sm">
          <p>Esta batalha se baseia em princípios da psicologia, da neurociência e da terapia cognitivo-comportamental (TCC). Procure acompanhamento profissional quando necessário.</p>
          <p>A campanha propõe desenvolver autoconsciência, disciplina e regulação emocional ao lidar com um hábito, vício ou problema.</p>
          <p>Ao longo de {duration.toLocaleString('pt-BR')} dias, os golpes foram planejados para:</p>
          <ul className="list-disc space-y-1 pl-6">
            <li>Identificar e enfraquecer gatilhos automáticos.</li>
            <li>Fortalecer a capacidade de autocontrole.</li>
            <li>Desenvolver novos padrões de pensamento e comportamento.</li>
            <li>Criar fontes mais saudáveis de recompensa e satisfação.</li>
            <li>Aumentar a clareza mental e a consciência emocional.</li>
          </ul>
          <Card className="flex items-start gap-2">
            <AlertTriangle aria-hidden="true" className="size-4 shrink-0 text-warning" />
            <p>Após iniciar o combate, você só poderá enfrentar outro chefão quando esta batalha terminar em vitória ou derrota.</p>
          </Card>
        </div>
      </ResponsiveDialog>
    </>
  );
}

interface BossDayDialogProps {
  day: BattleDay | null;
  canRecord: boolean;
  missed: boolean;
  pendingResult: boolean | null;
  onClose: () => void;
  restoreFocus: () => void;
  onRecord: (success: boolean) => void;
}

export function BossDayDialog({ day, canRecord, missed, pendingResult, onClose, restoreFocus, onRecord }: BossDayDialogProps) {
  const saving = pendingResult !== null;
  const completed = day?.status === 'success';
  const failed = missed || day?.status === 'fail';

  return (
    <ResponsiveDialog
      title={day ? `Dia ${day.day}` : 'Ação do dia'}
      description="Ação do dia"
      open={day !== null}
      onOpenChange={open => { if (!open) onClose(); }}
      onCloseAutoFocus={event => {
        event.preventDefault();
        restoreFocus();
      }}
      closeDisabled={saving}
      scrollBody
      actions={canRecord && (
        <>
          <Button type="button" variant="outline" disabled={saving} loading={pendingResult === false} onClick={() => onRecord(false)}>Registrar falha</Button>
          <Button type="button" disabled={saving} loading={pendingResult === true} onClick={() => onRecord(true)}>Concluir ação</Button>
        </>
      )}
    >
      <div className="space-y-3">
        <p className="break-words">{day?.action}</p>
        {completed && <Badge variant="success"><Check aria-hidden="true" /> Concluída</Badge>}
        {failed && <Badge variant="destructive"><X aria-hidden="true" /> Falha</Badge>}
        {saving && <p role="status" className="text-sm text-muted-foreground">Salvando…</p>}
      </div>
    </ResponsiveDialog>
  );
}

interface BossConfirmDialogProps {
  label: string;
  description: string;
  trigger: ReactElement;
  onConfirm: () => void;
}

export function BossConfirmDialog({ label, description, trigger, onConfirm }: BossConfirmDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent className="rounded-2xl border-border bg-card shadow-overlay motion-reduce:animate-none">
        <AlertDialogHeader>
          <AlertDialogTitle>{label}?</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction className={buttonVariants({ variant: 'destructive' })} onClick={onConfirm}>{label}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
