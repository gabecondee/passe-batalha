import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import type { EnergyEntry, EnergyPeriod } from '@/lib/energyHistory';

const BATCH_SIZE = 200;

export const energyHistoryKey = (userId?: string) => ['energy-history', userId];

export function useEnergyHistory(period: EnergyPeriod, enabled = true) {
  const { user } = useAuth();
  const userId = user?.id;

  return useQuery({
    queryKey: [...energyHistoryKey(userId), period.start, period.end],
    enabled: enabled && !!userId,
    queryFn: async ({ signal }) => {
      if (!userId) throw new Error('Usuário não autenticado.');
      const entries: EnergyEntry[] = [];
      let lastDate: string | undefined;

      while (true) {
        const query = supabase.from('user_energy_checkins')
          .select('checkin_date, energy_level', { count: 'exact' })
          .eq('user_id', userId)
          .lte('checkin_date', period.end)
          .order('checkin_date')
          .limit(BATCH_SIZE)
          .abortSignal(signal);
        const { data, count, error } = await (lastDate
          ? query.gt('checkin_date', lastDate)
          : query.gte('checkin_date', period.start));

        if (error) throw error;
        entries.push(...data);
        lastDate = data[data.length - 1]?.checkin_date;
        if (!lastDate || count === data.length || lastDate === period.end) return entries;
      }
    },
  });
}
