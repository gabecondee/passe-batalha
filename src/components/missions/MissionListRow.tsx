import { format, isValid } from 'date-fns';
import { Link } from 'react-router-dom';
import { getAreaConfig } from '@/lib/areaConfig';
import { MISSION_DIFFICULTIES } from '@/lib/missionDifficultyConfig';
import { parseMissionDate } from '@/lib/missionRewards';
import { cn } from '@/lib/utils';
import type { Mission, WeekDay } from '@/types/game';

const WEEK_DAYS: { id: WeekDay; label: string }[] = [
  { id: 'seg', label: 'Seg' }, { id: 'ter', label: 'Ter' }, { id: 'qua', label: 'Qua' },
  { id: 'qui', label: 'Qui' }, { id: 'sex', label: 'Sex' }, { id: 'sab', label: 'Sáb' }, { id: 'dom', label: 'Dom' },
];
export function MissionListRow({ mission, statusLabel }: { mission: Mission; statusLabel?: string }) {
  const area = getAreaConfig(mission.attribute);
  const difficulty = MISSION_DIFFICULTIES.find(item => item.level === mission.difficulty);
  const deadline = mission.deadline ? parseMissionDate(mission.deadline) : null;
  const frequency = mission.weekDays?.length ? WEEK_DAYS.filter(day => mission.weekDays?.includes(day.id)).map(day => day.label).join(', ') : 'Todos os dias';
  return <li className="border-t border-border/50">
    <Link to={`/missions/${encodeURIComponent(mission.id)}`} aria-label={`Ver missão: ${mission.name}`} className="flex min-h-14 min-w-0 items-center gap-2 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <span aria-hidden="true" className={cn('grid size-7 shrink-0 place-items-center rounded-lg', area.tileBg, area.color)}><area.icon className="size-4" /></span>
      <span className="sr-only">Área {area.label}</span>
      <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{mission.name}</p><p className="truncate text-xs text-muted-foreground">{frequency} · {deadline && isValid(deadline) ? `Até ${format(deadline, 'dd/MM/yyyy')}` : 'Sem prazo'}</p></div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        {statusLabel && <span className="text-xs text-muted-foreground">{statusLabel}</span>}
        <span className={cn('rounded-full border border-current px-2 py-0.5 text-[10px]', difficulty?.color ?? 'text-muted-foreground')}>{difficulty?.label ?? '—'}</span>
      </div>
    </Link>
  </li>;
}
