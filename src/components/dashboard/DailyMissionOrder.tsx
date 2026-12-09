import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Reorder, useDragControls } from 'framer-motion';
import { ArrowDown, ArrowUp, GripVertical } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { DailyMissionRow } from './DailyMissionRow';
import type { Mission } from '@/types/game';

function mergeVisibleOrder(saved: string[], visible: string[]): string[] {
  const visibleSet = new Set(visible);
  let index = 0;
  const result = saved.map(id => visibleSet.has(id) ? visible[index++] : id);
  return [...result, ...visible.slice(index)];
}

function SortableMission({ mission, index, count, move, pending, onComplete, expanded, onToggle, disabled, finishDrag, reordering }: {
  mission: Mission; index: number; count: number; move: (id: string, offset: number) => void;
  pending: boolean; onComplete: (id: string) => Promise<boolean>;
  expanded: boolean; onToggle: (id: string) => void; disabled: boolean; finishDrag: () => void; reordering: boolean;
}) {
  const controls = useDragControls();
  const contents = <>
      {reordering && <div className="flex shrink-0 items-center">
        <span aria-hidden="true" onPointerDown={event => { if (!disabled) controls.start(event); }}
          className="flex size-11 touch-none cursor-grab items-center justify-center rounded-md text-muted-foreground active:cursor-grabbing">
          <GripVertical className="size-4" />
        </span>
      </div>}
      <div className="min-w-0 flex-1">
        <DailyMissionRow mission={mission} pending={pending} onComplete={onComplete} expanded={expanded} onToggle={onToggle} reordering={reordering} />
      </div>
      {reordering && <div className="flex shrink-0 flex-col items-center">
        <button type="button" aria-label={`Subir missão ${mission.name}`} disabled={disabled || index === 0}
          onClick={() => move(mission.id, -1)} className="flex size-11 items-center justify-center rounded text-muted-foreground disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-ring">
          <ArrowUp aria-hidden="true" className="size-4" />
        </button>
        <button type="button" aria-label={`Descer missão ${mission.name}`} disabled={disabled || index === count - 1}
          onClick={() => move(mission.id, 1)} className="flex size-11 items-center justify-center rounded text-muted-foreground disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-ring">
          <ArrowDown aria-hidden="true" className="size-4" />
        </button>
      </div>}
    </>;
  const className = 'flex items-center gap-1 border-t border-border/50';
  return reordering
    ? <Reorder.Item value={mission.id} dragListener={false} dragControls={controls} onDragEnd={finishDrag} className={className}>{contents}</Reorder.Item>
    : <li className={className}>{contents}</li>;
}

export function DailyMissionOrder({ missions, userId, pending, onComplete, expandedMissionId, onToggle, reordering = false, onOrderReady }: {
  missions: Mission[]; userId: string; pending: boolean; onComplete: (id: string) => Promise<boolean>;
  expandedMissionId: string | null; onToggle: (id: string) => void;
  reordering?: boolean; onOrderReady?: (ready: boolean) => void;
}) {
  const cache = useQueryClient();
  const queryKey = ['mission-daily-order', userId];
  const order = useQuery({
    queryKey,
    enabled: !!userId,
    queryFn: async ({ signal }) => {
      const { data, error } = await supabase.from('mission_daily_orders').select('mission_ids')
        .eq('user_id', userId).abortSignal(signal).maybeSingle();
      if (error) throw error;
      return data?.mission_ids ?? [];
    },
  });
  const [preview, setPreview] = useState<string[] | null>(null);
  const previewRef = useRef<string[] | null>(null);
  const saved = preview ?? order.data ?? [];
  const save = useMutation({
    mutationFn: async (missionIds: string[]) => {
      const { error } = await supabase.from('mission_daily_orders').upsert({ user_id: userId, mission_ids: missionIds });
      if (error) throw error;
      return missionIds;
    },
    onSuccess: missionIds => { cache.setQueryData(queryKey, missionIds); },
    onError: () => { toast.error('Não foi possível salvar a ordem. Tente novamente.'); },
    onSettled: () => { previewRef.current = null; setPreview(null); void cache.invalidateQueries({ queryKey }); },
  });
  const disabled = !userId || !order.isSuccess || save.isPending;
  useEffect(() => { onOrderReady?.(!disabled); }, [disabled, onOrderReady]);
  const byId = new Map(missions.map(mission => [mission.id, mission]));
  const ids = [...saved.filter(id => byId.has(id)), ...missions.map(mission => mission.id).filter(id => !saved.includes(id))];

  function reorder(next: string[]) {
    if (disabled) return;
    const updated = mergeVisibleOrder(previewRef.current ?? saved, next);
    previewRef.current = updated;
    setPreview(updated);
  }

  function finishDrag() {
    if (previewRef.current && !disabled) save.mutate(previewRef.current);
  }

  function move(id: string, offset: number) {
    const index = ids.indexOf(id);
    const destination = index + offset;
    if (index < 0 || destination < 0 || destination >= ids.length) return;
    const next = [...ids];
    [next[index], next[destination]] = [next[destination], next[index]];
    const updated = mergeVisibleOrder(saved, next);
    previewRef.current = updated;
    setPreview(updated);
    save.mutate(updated);
  }

  return (
    <>
    {order.isPending && <p role="status" className="text-xs text-muted-foreground">Carregando ordem das missões…</p>}
    {order.isError && <p role="alert" className="text-xs text-destructive">Não foi possível carregar a ordem. <button type="button" className="underline" onClick={() => void order.refetch()}>Tentar novamente</button></p>}
    <Reorder.Group axis="y" values={ids} onReorder={reorder} aria-label="Ordenar missões diárias">
      {ids.map((id, index) => {
        const mission = byId.get(id);
        if (!mission) return null;
        return <SortableMission key={id} mission={mission} index={index} count={ids.length} move={move}
          pending={pending} onComplete={onComplete} expanded={expandedMissionId === id} onToggle={onToggle}
          disabled={disabled} finishDrag={finishDrag} reordering={reordering} />;
      })}
    </Reorder.Group>
    </>
  );
}
