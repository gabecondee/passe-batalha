import { addDays, eachDayOfInterval, format, parseISO } from 'date-fns';

export type EnergyPeriod = { start: string; end: string };
export type EnergyEntry = { checkin_date: string; energy_level: number };

export function recentEnergyPeriod(end: string, days: number): EnergyPeriod {
  return { start: format(addDays(parseISO(end), 1 - days), 'yyyy-MM-dd'), end };
}

export function energyPeriodPage(period: EnergyPeriod, page: number): EnergyPeriod {
  const end = addDays(parseISO(period.end), -30 * page);
  const start = addDays(end, -29);
  return { start: start < parseISO(period.start) ? period.start : format(start, 'yyyy-MM-dd'), end: format(end, 'yyyy-MM-dd') };
}

export function energyChartDays(period: EnergyPeriod, entries: EnergyEntry[]) {
  const levels = new Map(entries.map(entry => [entry.checkin_date, entry.energy_level]));
  return eachDayOfInterval({ start: parseISO(period.start), end: parseISO(period.end) }).map(day => {
    const date = format(day, 'yyyy-MM-dd');
    return { day, date, level: levels.get(date) ?? null };
  });
}
