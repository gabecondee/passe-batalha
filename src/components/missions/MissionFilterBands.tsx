import { X } from 'lucide-react';
import { MissionLimitsInfo } from './MissionLimitsInfo';
import { AREA_CONFIG, AREA_IDS } from '@/lib/areaConfig';
import { MISSION_DIFFICULTIES } from '@/lib/missionDifficultyConfig';
import { MISSION_ACTIVE_LIMITS } from '@/lib/missionStatus';
import { cn } from '@/lib/utils';

const AREA_SHORT = { physical: 'Física', mental: 'Mental', spiritual: 'Espirit.', professional: 'Profis.', financial: 'Financ.' };
export function MissionFilterBands({ difficulty, areas, setDifficulty, setAreas, counts }: {
  difficulty: number[]; areas: string[]; setDifficulty: (value: number[]) => void; setAreas: (value: string[]) => void;
  counts: { byDifficulty: Record<number, number>; byArea: Record<string, number> };
}) {
  const detail = difficulty.length === 1 ? MISSION_DIFFICULTIES.find(item => item.level === difficulty[0]) : undefined;
  function toggle<T>(values: T[], item: T): T[] { return values.includes(item) ? values.filter(value => value !== item) : [...values, item]; }
  const cell = (selected: boolean, empty: boolean) => cn('min-w-0 min-h-16 rounded-lg border px-0.5 py-1 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    selected ? 'border-primary/50 bg-primary/10' : 'border-border/50 bg-card/40', empty && !selected && 'opacity-60');
  return <div className="space-y-3">
    <section aria-label="Filtrar por dificuldade">
      <div className="flex items-center justify-between"><h2 className="text-xs font-medium uppercase text-muted-foreground">Por dificuldade · Limite</h2>
        <MissionLimitsInfo><p className="mb-3 text-sm text-muted-foreground">Crie suas missões com sabedoria, pois a quantidade é limitada pela dificuldade escolhida.</p>
          <ul className="space-y-3">{MISSION_DIFFICULTIES.map(item => { const used = counts.byDifficulty[item.level] ?? 0; const limit = MISSION_ACTIVE_LIMITS[item.level]; return <li key={item.level} className="flex gap-2 text-sm"><item.icon aria-hidden="true" className={cn('mt-0.5 size-4 shrink-0', item.color)} /><div><p className="font-medium">{item.label} · {used}/{limit ?? '∞'}</p><p className="text-xs text-muted-foreground">{item.description}</p></div></li>; })}</ul>
        </MissionLimitsInfo>
      </div>
      <div className="grid grid-cols-5 gap-1">
        {MISSION_DIFFICULTIES.map(item => { const used = counts.byDifficulty[item.level] ?? 0; const limit = MISSION_ACTIVE_LIMITS[item.level]; const full = limit !== null && used >= limit; const label = `${item.label}: ${used} de ${limit === null ? 'sem limite' : limit} missões${full ? ', limite atingido' : ''}. Filtrar por ${item.label}`;
          return <button key={item.level} type="button" aria-pressed={difficulty.includes(item.level)} aria-label={label} onClick={() => setDifficulty(toggle(difficulty, item.level))} className={cell(difficulty.includes(item.level), used === 0)}>
            <span className="sr-only">{label}</span><item.icon aria-hidden="true" className={cn('mx-auto size-4', item.color)} /><span aria-hidden="true" className={cn('mt-1 block text-xs font-medium tabular-nums', full && item.color)}>{used}/{limit ?? '∞'}</span><span aria-hidden="true" className="block truncate text-[10px] text-muted-foreground">{item.short}</span>
          </button>; })}
      </div>
    </section>
    <section aria-label="Filtrar por área">
      <h2 className="mb-2 text-xs font-medium uppercase text-muted-foreground">Por área · Em andamento</h2>
      <div className="grid grid-cols-5 gap-1">
        {AREA_IDS.map(id => { const area = AREA_CONFIG[id]; const used = counts.byArea[id] ?? 0; const label = `${area.label}: ${used} missões em andamento. Filtrar por ${area.label}`; return <button key={id} type="button" aria-pressed={areas.includes(id)} aria-label={label} onClick={() => setAreas(toggle(areas, id))} className={cell(areas.includes(id), used === 0)}>
          <span className="sr-only">{label}</span><area.icon aria-hidden="true" className={cn('mx-auto size-4', area.color)} /><span aria-hidden="true" className="mt-1 block text-xs font-medium tabular-nums">{used}</span><span aria-hidden="true" className="block truncate text-[10px] text-muted-foreground">{AREA_SHORT[id]}</span>
        </button>; })}
      </div>
    </section>
    <div aria-live="polite">{detail && <p className="text-xs text-muted-foreground">{detail.label} · {detail.description} · {counts.byDifficulty[detail.level] ?? 0}/{MISSION_ACTIVE_LIMITS[detail.level] ?? '∞'}{MISSION_ACTIVE_LIMITS[detail.level] !== null && (counts.byDifficulty[detail.level] ?? 0) >= (MISSION_ACTIVE_LIMITS[detail.level] ?? Infinity) ? ' · limite atingido' : ''}</p>}</div>
    {(difficulty.length > 0 || areas.length > 0) && <div className="flex flex-wrap items-center gap-2">
      {difficulty.map(level => { const label = MISSION_DIFFICULTIES.find(item => item.level === level)?.label; return <button key={level} type="button" aria-label={`Remover filtro ${label}`} onClick={() => setDifficulty(difficulty.filter(item => item !== level))} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-border px-3 text-xs focus-visible:ring-2 focus-visible:ring-ring">{label}<X aria-hidden="true" className="size-3" /></button>; })}
      {areas.map(id => { const area = AREA_IDS.find(value => value === id); if (!area) return null; const label = AREA_CONFIG[area].label.toLocaleLowerCase('pt-BR').replace(/^./, value => value.toLocaleUpperCase('pt-BR')); return <button key={id} type="button" aria-label={`Remover filtro ${label}`} onClick={() => setAreas(areas.filter(item => item !== id))} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-border px-3 text-xs focus-visible:ring-2 focus-visible:ring-ring">{label}<X aria-hidden="true" className="size-3" /></button>; })}
      <button type="button" onClick={() => { setDifficulty([]); setAreas([]); }} className="min-h-11 px-2 text-xs underline focus-visible:ring-2 focus-visible:ring-ring">Limpar</button>
    </div>}
  </div>;
}
