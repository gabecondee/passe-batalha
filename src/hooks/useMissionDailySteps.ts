import { useEffect, useRef } from 'react';
import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toISODate, weekDayOf } from '@/lib/missionRewards';
import { isMissionActive } from '@/lib/missionStatus';
import type { Mission } from '@/types/game';

type DailyStep = { id: string; label: string; checked: boolean };

export function useMissionDailySteps(mission: Mission, onComplete: () => Promise<boolean>, autoComplete = false) {
  const { user } = useAuth();
  const userId = user?.id;
  const activeUser = useRef<string>();
  useEffect(() => {
    activeUser.current = userId;
    return () => { activeUser.current = undefined; };
  }, [userId]);
  const now = new Date();
  const date = toISODate(now);
  const completedToday = mission.completedDates?.includes(date);
  const scheduledToday = !mission.weekDays?.length || mission.weekDays.includes(weekDayOf(now));
  const canCheck = !!mission.dailyAction && isMissionActive(mission, now) && scheduledToday && !completedToday;
  const cache = useQueryClient();
  const queryKey = ['mission-daily-steps', userId, mission.id, date];
  const stepQuery = queryOptions({
    queryKey,
    queryFn: async ({ signal }): Promise<DailyStep[]> => {
      const { data, error } = await supabase.rpc('read_mission_daily_steps', { p_mission_id: mission.id, p_day: date })
        .abortSignal(signal);
      if (error) throw error;
      return data;
    },
  });
  const steps = useQuery({ ...stepQuery, enabled: !!userId });

  async function finishToday() {
    if (toISODate(new Date()) !== date) {
      toast.info('O dia mudou. Reabra a missão para concluir a ação de hoje.');
      return;
    }
    if (canCheck && userId && activeUser.current === userId) await onComplete();
  }

  const update = useMutation({
    mutationFn: async ({ stepId, checked }: { stepId: string; checked: boolean }) => {
      if (!canCheck || toISODate(new Date()) !== date) throw new Error('O dia mudou. Reabra a missão.');
      const { error } = await supabase.rpc('set_mission_daily_step_check', {
        p_mission_id: mission.id, p_step_id: stepId, p_day: date, p_checked: checked,
      });
      if (error) throw error;
    },
    onSettled: async (_data, error, { stepId, checked }) => {
      if (!autoComplete || error || !checked) {
        await cache.invalidateQueries({ queryKey });
        return;
      }
      // Only finish after reading the saved checklist for this attempt.
      await cache.cancelQueries({ queryKey, exact: true });
      await cache.invalidateQueries({ queryKey, refetchType: 'none' });
      const confirmed = await cache.fetchQuery(stepQuery).catch(() => undefined);
      if (confirmed?.some(step => step.id === stepId) && confirmed.every(step => step.checked)) {
        await finishToday();
      }
    },
  });

  const dailySteps = user ? steps.data ?? [] : [];
  const checkedCount = dailySteps.filter(step => step.checked).length;
  function complete() {
    if (!update.isPending) void finishToday();
  }

  return { dailySteps, checkedCount, steps, update, canCheck, completedToday, scheduledToday, complete, hasUser: !!user };
}
