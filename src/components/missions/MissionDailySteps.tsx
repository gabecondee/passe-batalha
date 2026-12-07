import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toISODate, weekDayOf } from '@/lib/missionRewards';
import { isMissionActive } from '@/lib/missionStatus';
import type { Mission } from '@/types/game';

type DailyStep = { id: string; label: string; checked: boolean };

export function MissionDailySteps({ mission, pendingCompletion, onComplete }: {
  mission: Mission;
  pendingCompletion: boolean;
  onComplete: () => Promise<boolean>;
}) {
  const { user } = useAuth();
  const now = new Date();
  const date = toISODate(now);
  const completedToday = mission.completedDates?.includes(date);
  const scheduledToday = !mission.weekDays?.length || mission.weekDays.includes(weekDayOf(now));
  const canCheck = !!mission.dailyAction && isMissionActive(mission, now) && scheduledToday && !completedToday;
  const cache = useQueryClient();
  const queryKey = ['mission-daily-steps', user?.id, mission.id, date];
  const steps = useQuery({
    queryKey,
    enabled: !!user,
    queryFn: async ({ signal }): Promise<DailyStep[]> => {
      const { data, error } = await supabase.rpc('read_mission_daily_steps', { p_mission_id: mission.id, p_day: date })
        .abortSignal(signal);
      if (error) throw error;
      return data;
    },
  });
  const update = useMutation({
    mutationFn: async ({ stepId, checked }: { stepId: string; checked: boolean }) => {
      if (!canCheck || toISODate(new Date()) !== date) throw new Error('O dia mudou. Reabra a missão.');
      const { error } = await supabase.rpc('set_mission_daily_step_check', {
        p_mission_id: mission.id, p_step_id: stepId, p_day: date, p_checked: checked,
      });
      if (error) throw error;
    },
    onSettled: async () => { await cache.invalidateQueries({ queryKey }); },
  });

  if (!user) return null;
  if (steps.isPending) return <p role="status" className="text-xs text-muted-foreground">Carregando etapas…</p>;
  if (steps.isError) return (
    <p role="alert" className="text-xs text-destructive">
      Não foi possível carregar as etapas. <button type="button" className="underline" onClick={() => void steps.refetch()}>Tentar novamente</button>
    </p>
  );
  if (!steps.data.length) return null;

  return (
    <section className="space-y-2">
      <h3 className="font-display text-sm uppercase tracking-wider">Etapas do dia</h3>
      <ul className="space-y-1">
        {steps.data.map(step => (
          <li key={step.id}>
            <label className="flex min-h-10 items-center gap-3 rounded-lg border border-border bg-background/60 px-3 py-2 text-sm">
              <Checkbox checked={step.checked} disabled={!canCheck || pendingCompletion || update.isPending}
                onCheckedChange={checked => update.mutate({ stepId: step.id, checked: checked === true })} />
              <span className="min-w-0 break-words">{step.label}</span>
            </label>
          </li>
        ))}
      </ul>
      {update.isError && <p role="alert" className="text-xs text-destructive">Não foi possível salvar a etapa. Tente novamente.</p>}
      {completedToday && <p className="text-xs text-muted-foreground">Ação diária concluída hoje.</p>}
      {!scheduledToday && <p className="text-xs text-muted-foreground">Hoje está fora da frequência desta missão.</p>}
      {canCheck && (
        <Button type="button" variant="outline" size="sm" disabled={pendingCompletion || update.isPending} onClick={() => {
          if (toISODate(new Date()) !== date) {
            toast.info('O dia mudou. Reabra a missão para concluir a ação de hoje.');
            return;
          }
          void onComplete();
        }}>
          Concluir ação diária
        </Button>
      )}
    </section>
  );
}
