import { describe, expect, it } from 'vitest';
import { emptyMissionFilters, filterDailyMissions, getTodayMissions, missionTimeGroup } from './dailyMissionFilters';
import type { Mission } from '@/types/game';

const base: Mission = { id: 'a', name: 'A', description: '', type: 'main', attribute: 'mental', status: 'active', progress: 0, difficulty: 3, xpReward: 20, dailyAction: 'Ação' };

describe('daily mission filters', () => {
  it.each([
    ['04:59', 'night'], ['05:00', 'morning'], ['11:59', 'morning'], ['12:00', 'afternoon'],
    ['17:59', 'afternoon'], ['18:00', 'night'], ['23:59', 'night'], [undefined, 'none'], ['', 'none'], ['25:00', 'none'], ['08:30:00', 'none'],
  ] as const)('classifies %s as %s', (time, expected) => expect(missionTimeGroup(time)).toBe(expected));

  it('uses OR within groups and AND between groups, including unknown areas and invalid difficulty', () => {
    const missions: Mission[] = [
      { ...base, id: 'a', dailyTime: '05:00', difficulty: 1 },
      { ...base, id: 'b', dailyTime: '12:00', difficulty: 2, attribute: 'physical' },
      { ...base, id: 'c', dailyTime: '18:00', difficulty: 9 },
    ];
    expect(filterDailyMissions(missions, { time: ['morning', 'afternoon'], difficulty: [1, 2], area: ['mental'] }).map(m => m.id)).toEqual(['a']);
    expect(filterDailyMissions(missions, { ...emptyMissionFilters(), difficulty: [1, 2] }).map(m => m.id)).toEqual(['a', 'b']);
    expect(filterDailyMissions(missions, emptyMissionFilters())).toHaveLength(3);
    const unknown = { ...base, attribute: '' };
    expect(filterDailyMissions([unknown], { ...emptyMissionFilters(), area: ['other'] })).toEqual([unknown]);
  });

  it('selects active scheduled daily actions and removes only completed dates', () => {
    const today = new Date(2026, 11, 7, 12);
    const missions: Mission[] = [base, { ...base, id: 'done', completedDates: ['2026-12-07'] },
      { ...base, id: 'other', weekDays: ['ter'] }, { ...base, id: 'none', dailyAction: undefined }, { ...base, id: 'finished', status: 'completed' }];
    const result = getTodayMissions(missions, today);
    expect(result.scheduled.map(m => m.id)).toEqual(['a', 'done']);
    expect(result.pending.map(m => m.id)).toEqual(['a']);
  });
});
