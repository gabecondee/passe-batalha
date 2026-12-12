import { Loader2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import type { MissionOperation } from '@/services/missionPersistence';
import { useMissionSaveFeedbackTarget } from './mission-save-feedback';

interface Props {
  state: { saving: boolean; operation: MissionOperation | null; error: string | null; retry: () => void; dismiss: () => void };
}
export function MissionSaveDialog({ state }: Props) {
  const target = useMissionSaveFeedbackTarget(state.operation);
  const failure = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (target && state.error) failure.current?.focus();
  }, [target, state.error]);

  if (target && (state.saving || state.error)) {
    return createPortal(state.saving ? (
      <p role="status" className="text-sm text-muted-foreground">Confirmando a gravação…</p>
    ) : (
      <div ref={failure} tabIndex={-1} className="space-y-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <div role="alert">
          <p className="text-sm font-semibold">Não foi possível confirmar a gravação.</p>
          <p className="text-sm text-muted-foreground">Ao tentar novamente, vamos conferir se a missão já foi salva.</p>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <Button type="button" variant="outline" onClick={state.dismiss}>Cancelar tentativa</Button>
          <Button type="button" onClick={state.retry}>Tentar novamente</Button>
        </div>
      </div>
    ), target);
  }

  return <Dialog open={state.saving || state.error !== null} onOpenChange={open => { if (!open && !state.saving) state.dismiss(); }}>
    <DialogContent className={state.saving ? '[&>button]:hidden' : ''}
      onEscapeKeyDown={event => { if (state.saving) event.preventDefault(); }}
      onPointerDownOutside={event => event.preventDefault()}>
      <DialogHeader>
        <DialogTitle>{state.saving ? 'Salvando missão' : 'Não conseguimos confirmar a ação'}</DialogTitle>
        <DialogDescription>{state.saving
          ? 'Aguarde a confirmação do seu registro.'
          : 'Verifique sua conexão. Ao tentar novamente, vamos conferir se o registro já foi salvo.'}</DialogDescription>
      </DialogHeader>
      {state.saving ? <div role="status" className="flex items-center justify-center gap-3 py-6">
        <Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" /> Confirmando…
      </div> : <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={state.dismiss}>Fechar</Button>
        <Button onClick={state.retry}>Tentar novamente</Button>
      </div>}
    </DialogContent>
  </Dialog>;
}
