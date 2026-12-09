import { useEffect, useState } from 'react';
import { ListOrdered, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { AREA_CONFIG, AREA_IDS, OTHER_AREA } from '@/lib/areaConfig';
import { countMissionFilters, emptyMissionFilters, type MissionFilters, type TimeGroup } from '@/lib/dailyMissionFilters';
import { cn } from '@/lib/utils';

const TIMES: { id: TimeGroup; label: string }[] = [
  { id: 'morning', label: 'Manhã' }, { id: 'afternoon', label: 'Tarde' },
  { id: 'night', label: 'Noite' }, { id: 'none', label: 'Sem horário' },
];
const DIFFICULTIES = ['Muito fácil', 'Fácil', 'Média', 'Difícil', 'Insana'];
const AREAS = [...AREA_IDS.map(id => AREA_CONFIG[id]), OTHER_AREA];

function FilterContents({ filters, onChange, count, close }: {
  filters: MissionFilters; onChange: (filters: MissionFilters) => void; count: number; close: () => void;
}) {
  function toggle<T>(values: T[], value: T): T[] { return values.includes(value) ? values.filter(item => item !== value) : [...values, value]; }
  const chip = (active: boolean) => cn('min-h-11 rounded-full border px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
    active ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-400' : 'border-border text-muted-foreground');
  return <div className="space-y-4">
    <fieldset><legend className="mb-2 text-xs font-medium uppercase text-muted-foreground">Horário</legend><div className="flex flex-wrap gap-2">
      {TIMES.map(option => <button type="button" key={option.id} aria-pressed={filters.time.includes(option.id)} className={chip(filters.time.includes(option.id))}
        onClick={() => onChange({ ...filters, time: toggle(filters.time, option.id) })}>{option.label}</button>)}
    </div></fieldset>
    <fieldset><legend className="mb-2 text-xs font-medium uppercase text-muted-foreground">Dificuldade</legend><div className="flex flex-wrap gap-2">
      {DIFFICULTIES.map((label, index) => <button type="button" key={label} aria-pressed={filters.difficulty.includes(index + 1)} className={chip(filters.difficulty.includes(index + 1))}
        onClick={() => onChange({ ...filters, difficulty: toggle(filters.difficulty, index + 1) })}>{label}</button>)}
    </div></fieldset>
    <fieldset><legend className="mb-2 text-xs font-medium uppercase text-muted-foreground">Área</legend><div className="flex flex-wrap gap-2">
      {AREAS.map(area => <button type="button" key={area.id} aria-pressed={filters.area.includes(area.id)} className={cn(chip(filters.area.includes(area.id)), 'inline-flex items-center gap-1.5')}
        onClick={() => onChange({ ...filters, area: toggle(filters.area, area.id) })}><area.icon aria-hidden="true" className={cn('size-4', area.color)} />{area.label === 'Outra' ? 'Outra' : area.label.toLocaleLowerCase('pt-BR').replace(/^./, c => c.toLocaleUpperCase('pt-BR'))}</button>)}
    </div></fieldset>
    <div className="flex justify-end gap-2 border-t border-border/60 pt-3">
      <Button type="button" variant="outline" onClick={() => onChange(emptyMissionFilters())}>Limpar</Button>
      <Button type="button" onClick={close}>Ver {count} {count === 1 ? 'missão' : 'missões'}</Button>
    </div>
  </div>;
}

export function DailyMissionFilters({ filters, onChange, count, reordering, onReorder, orderReady }: {
  filters: MissionFilters; onChange: (filters: MissionFilters) => void; count: number; reordering: boolean; onReorder: () => void; orderReady: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [desktop, setDesktop] = useState(() => window.matchMedia('(min-width: 768px)').matches);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const update = () => { setDesktop(media.matches); setOpen(false); };
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);
  const active = countMissionFilters(filters);
  const trigger = <Button type="button" variant="ghost" className="min-h-11 px-2 text-xs"><SlidersHorizontal aria-hidden="true" className="size-4" /> Filtrar{active > 0 && <span>({active})</span>}</Button>;
  const contents = <FilterContents filters={filters} onChange={onChange} count={count} close={() => setOpen(false)} />;
  return <div className="space-y-1">
    <div className="flex items-center justify-between gap-2">
      {reordering ? <span /> : desktop ? (
        <Popover modal open={open} onOpenChange={setOpen}><PopoverTrigger asChild>{trigger}</PopoverTrigger>
          <PopoverContent align="start" className="w-80 max-w-[calc(100vw-1.5rem)]"><p className="mb-4 text-sm font-medium">Filtrar missões</p>{contents}</PopoverContent>
        </Popover>
      ) : (
        <Dialog open={open} onOpenChange={setOpen}><DialogTrigger asChild>{trigger}</DialogTrigger>
          <DialogContent className="!bottom-0 !left-0 !top-auto !w-full !max-w-none !translate-x-0 !translate-y-0 !rounded-t-2xl !rounded-b-none !p-4 max-h-[90dvh] overflow-y-auto data-[state=open]:!slide-in-from-bottom data-[state=closed]:!slide-out-to-bottom">
            <div aria-hidden="true" className="mx-auto h-1 w-10 rounded-full bg-muted-foreground/40" />
            <DialogTitle>Filtrar missões</DialogTitle><DialogDescription className="sr-only">Selecione filtros para as missões diárias.</DialogDescription>{contents}
          </DialogContent>
        </Dialog>
      )}
      <span title={active ? 'Limpe os filtros para reordenar' : undefined} aria-describedby={active ? 'mission-reorder-filter-hint' : undefined} tabIndex={active ? 0 : undefined} className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <Button type="button" variant="ghost" className="min-h-11 px-2 text-xs" aria-describedby={active ? 'mission-reorder-filter-hint' : undefined} disabled={active > 0 || (!orderReady && !reordering)} onClick={onReorder}>
          {!reordering && <ListOrdered aria-hidden="true" className="size-4" />}{reordering ? 'Concluir' : 'Reordenar'}
        </Button>
        {active > 0 && <span id="mission-reorder-filter-hint" className="sr-only">Limpe os filtros para reordenar</span>}
      </span>
    </div>
    {active > 0 && <div className="flex flex-wrap items-center gap-1.5 pb-2">
      {filters.time.map(id => <button key={id} type="button" aria-label={`Remover filtro ${TIMES.find(item => item.id === id)?.label}`} onClick={() => onChange({ ...filters, time: filters.time.filter(value => value !== id) })} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-border px-2 text-xs focus-visible:ring-2 focus-visible:ring-ring">{TIMES.find(item => item.id === id)?.label}<X aria-hidden="true" className="size-3" /></button>)}
      {filters.difficulty.map(id => <button key={id} type="button" aria-label={`Remover filtro ${DIFFICULTIES[id - 1]}`} onClick={() => onChange({ ...filters, difficulty: filters.difficulty.filter(value => value !== id) })} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-border px-2 text-xs focus-visible:ring-2 focus-visible:ring-ring">{DIFFICULTIES[id - 1]}<X aria-hidden="true" className="size-3" /></button>)}
      {filters.area.map(id => <button key={id} type="button" aria-label={`Remover filtro ${AREAS.find(area => area.id === id)?.label}`} onClick={() => onChange({ ...filters, area: filters.area.filter(value => value !== id) })} className="inline-flex min-h-11 items-center gap-1 rounded-full border border-border px-2 text-xs focus-visible:ring-2 focus-visible:ring-ring">{AREAS.find(area => area.id === id)?.label}<X aria-hidden="true" className="size-3" /></button>)}
      <button type="button" onClick={() => onChange(emptyMissionFilters())} className="min-h-11 px-2 text-xs underline focus-visible:ring-2 focus-visible:ring-ring">Limpar</button>
    </div>}
  </div>;
}
