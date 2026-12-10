import { useEffect, useState } from 'react';
import { addDays, format, parseISO } from 'date-fns';
import { GlassWater, SlidersHorizontal } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import type { NutritionDay } from '@/hooks/useNutritionDay';

export function WaterIntake({ day, pending, onCheck }: { day?: NutritionDay; pending: boolean; onCheck: (slot: number, checked: boolean) => void }) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState(7);
  const [rows, setRows] = useState<{ day: string; water: number[] }[]>([]);
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!open || !user || !day) return;
    let active = true;
    setRows([]); setStatus('Carregando...');
    void supabase.from('nutrition_days').select('day,water').eq('user_id', user.id)
      .gte('day', format(addDays(parseISO(day.day), 1 - period), 'yyyy-MM-dd')).lte('day', day.day)
      .then(({ data, error }) => { if (active) { setRows(data ?? []); setStatus(error ? 'Não foi possível carregar o histórico.' : ''); } });
    return () => { active = false; };
  }, [open, period, user, day]);
  const data = Array.from({ length: period }, (_, i) => {
    const date = addDays(parseISO(day?.day ?? format(new Date(), 'yyyy-MM-dd')), i + 1 - period);
    const row = rows.find(r => r.day === format(date, 'yyyy-MM-dd'));
    return { date: format(date, 'dd/MM'), month: format(date, 'MM/yyyy'), litros: row ? row.water.length / 2 : null };
  });
  const chart = period !== 365 ? data : [...new Set(data.map(d => d.month))].map(month => {
    const recorded = data.filter(d => d.month === month && d.litros !== null);
    return { date: month, litros: recorded.length ? Number((recorded.reduce((sum, d) => sum + (d.litros ?? 0), 0) / recorded.length).toFixed(2)) : null };
  });
  const slots = Math.min(200, Math.max(8, Math.max(-1, ...(day?.water ?? [])) + 2));
  return <section className="rounded-3xl border border-border/60 bg-card/70 p-5 space-y-4">
    <div className="flex items-center justify-between"><h2 className="font-display text-primary">Ingestão de Água</h2>
      <button type="button" onClick={() => setOpen(true)} aria-label="Filtrar histórico de ingestão de água" className="p-3"><SlidersHorizontal className="h-5 w-5" /></button></div>
    <p className="text-sm text-muted-foreground">{((day?.water.length ?? 0) / 2).toLocaleString('pt-BR')} L registrados hoje · 500 ml por copo</p>
    <p className="text-xs text-muted-foreground">Selecione um copo para preencher até ele. Para reduzir, toque no primeiro copo que deseja esvaziar.</p>
    <div className="flex flex-wrap gap-2">{Array.from({ length: slots }, (_, slot) => {
      const checked = day?.water.includes(slot) ?? false;
      return <button key={slot} type="button" disabled={pending || !day} aria-pressed={checked}
        aria-label={`Copo ${slot + 1}, 500 ml`} onClick={() => onCheck(slot, !checked)}
        className={`rounded-xl border p-3 disabled:opacity-50 ${checked ? 'border-sky-300 bg-sky-400/20 text-sky-200' : 'border-border text-muted-foreground/40'}`}>
        <GlassWater className={`h-8 w-8 ${checked ? 'fill-sky-300/50' : ''}`} /></button>;
    })}</div>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent>
      <DialogTitle>Histórico de ingestão de água</DialogTitle><DialogDescription>Litros por dia. Na visão anual, média dos dias registrados por mês. Dias sem registro ficam sem barra.</DialogDescription>
      <select aria-label="Período do histórico" value={period} onChange={e => setPeriod(Number(e.target.value))} className="rounded border bg-background p-2">
        <option value={7}>Últimos 7 dias</option><option value={30}>Últimos 30 dias</option><option value={365}>Último ano</option>
      </select>
      {status ? <p role="status">{status}</p> : <div className="h-64"><ResponsiveContainer width="100%" height="100%"><BarChart data={chart}>
        <XAxis dataKey="date" /><YAxis unit=" L" /><Tooltip /><Bar dataKey="litros" name="Litros" fill="#7dd3fc" />
      </BarChart></ResponsiveContainer></div>}
    </DialogContent></Dialog>
  </section>;
}
