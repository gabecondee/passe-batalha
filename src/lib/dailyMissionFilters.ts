import { getAreaConfig } from '@/lib/areaConfig';
import { toISODate, weekDayOf } from '@/lib/missionRewards';
import { isMissionActive } from '@/lib/missionStatus';
import type { Mission } from '@/types/game';

export type TimeGroup = 'morning' | 'afternoon' | 'night' | 'none';
export type MissionFilters = { time: TimeGroup[]; difficulty: number[]; area: string[] };
export const emptyMissionFilters = (): MissionFilters => ({ time: [], difficulty: [], area: [] });

export function missionTimeGroup(value?: string): TimeGroup {
  if (!value || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return 'none';
  const hour = Number(value.slice(0, 2));
  return hour >= 5 && hour < 12 ? 'morning' : hour >= 12 && hour < 18 ? 'afternoon' : 'night';
}

export function getTodayMissions(missions: Mission[], now: Date) {
  const today = toISODate(now);
  const weekday = weekDayOf(now);
  const scheduled = missions.filter(m => !!m.dailyAction && isMissionActive(m, now)
    && (!m.weekDays?.length || m.weekDays.includes(weekday)));
  return { scheduled, pending: scheduled.filter(m => !(m.completedDates ?? []).includes(today)) };
}

export function filterDailyMissions<T extends Pick<Mission, 'dailyTime' | 'difficulty'> & { attribute: string }>(missions: T[], filters: MissionFilters): T[] {
  return missions.filter(m => (!filters.time.length || filters.time.includes(missionTimeGroup(m.dailyTime)))
    && (!filters.difficulty.length || filters.difficulty.includes(m.difficulty))
    && (!filters.area.length || filters.area.includes(getAreaConfig(m.attribute).id)));
}

export function countMissionFilters(filters: MissionFilters) {
  return filters.time.length + filters.difficulty.length + filters.area.length;
}
