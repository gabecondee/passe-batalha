import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { emit, useBusEvent } from '@/lib/eventBus';
import { toast } from 'sonner';

export interface DailyMeal {
  id: string; name: string; time: string | null;
  kcal: number; carbs: number; protein: number; fat: number;
}
export interface NutritionDay { day: string; meals: DailyMeal[]; completed: string[]; water: number[] }
function record(v: unknown): v is Record<string, unknown> { return typeof v === 'object' && v !== null; }
export function parseNutritionDay(v: unknown): NutritionDay {
  if (!record(v) || typeof v.day !== 'string' || !Array.isArray(v.meals) || !Array.isArray(v.completed)
    || !v.completed.every(x => typeof x === 'string') || !Array.isArray(v.water)
    || !v.water.every(x => Number.isInteger(x) && x >= 0 && x < 200)) throw new Error('Registro diário inválido');
  const meals = v.meals.map((m: unknown): DailyMeal => {
    if (!record(m) || typeof m.id !== 'string' || typeof m.name !== 'string'
      || (m.time !== null && typeof m.time !== 'string') || typeof m.kcal !== 'number'
      || typeof m.carbs !== 'number' || typeof m.protein !== 'number' || typeof m.fat !== 'number') throw new Error('Refeição inválida');
    return { id: m.id, name: m.name, time: typeof m.time === 'string' ? m.time : null, kcal: m.kcal, carbs: m.carbs, protein: m.protein, fat: m.fat };
  });
  return { day: v.day, meals, completed: v.completed, water: v.water };
}
export function useNutritionDay() {
  const { user } = useAuth();
  const [state, setState] = useState<{ owner: string; value: NutritionDay } | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [reward, setReward] = useState(false);
  const owner = useRef(user?.id); owner.current = user?.id;
  const busy = useRef<string | null>(null);
  const run = useCallback(async (action = 'read', meal?: string, slot?: number, checked = true) => {
    if (!user || busy.current === user.id) return;
    busy.current = user.id; setPending(true);
    try {
      const { data, error: failure } = await supabase.rpc('update_nutrition_day', {
        p_action: action, p_meal: meal, p_slot: slot, p_checked: checked,
      });
      if (failure) throw failure;
      if (!record(data)) throw new Error('Resposta inválida');
      const value = parseNutritionDay(data.day);
      if (owner.current !== user.id) return;
      setState({ owner: user.id, value }); setError('');
      if (data.awarded === true) { setReward(true); emit({ type: 'xp:refresh' }); }
      if (action !== 'read') {
        emit({ type: 'nutrition:changed', userId: user.id });
        if (action === 'meal' && checked) emit({ type: 'meal:logged', date: value.day });
      }
    } catch {
      if (owner.current === user.id) {
        setError('Não foi possível carregar ou salvar o registro diário. Tente novamente.');
        if (action !== 'read') toast.error('Não foi possível salvar. Tente novamente.');
      }
    } finally { if (busy.current === user.id) { busy.current = null; setPending(false); } }
  }, [user]);
  useEffect(() => {
    setState(null); setReward(false); setError('');
    void run();
    const refresh = () => { void run(); };
    const timer = window.setInterval(refresh, 60_000);
    window.addEventListener('focus', refresh);
    return () => { window.clearInterval(timer); window.removeEventListener('focus', refresh); };
  }, [run]);
  useBusEvent(useCallback(e => { if (e.type === 'nutrition:changed' && e.userId === user?.id) void run(); }, [run, user?.id]));
  return { day: state?.owner === user?.id ? state?.value : undefined, pending, error, reward,
    closeReward: () => setReward(false), refresh: () => run(),
    checkMeal: (id: string, checked: boolean) => run('meal', id, undefined, checked),
    checkWater: (slot: number, checked: boolean) => run('water_range', undefined, slot, checked) };
}
