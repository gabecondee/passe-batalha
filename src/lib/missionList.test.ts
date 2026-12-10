import { describe, expect, it } from 'vitest';
import { getMissionCounts } from './missionList';
import { isMissionActive } from './missionStatus';
import type { Mission } from '@/types/game';

const base: Mission = { id: 'a', name: 'A', description: '', type: 'main', attribute: 'mental', status: 'active', progress: 0, difficulty: 3, xpReward: 20 };
describe('getMissionCounts', () => {
  it('matches the existing counters for active, expired and terminal missions of every type', () => {
    const now = new Date(2026, 11, 8, 12);
    const missions: Mission[] = [base, { ...base, id: 'b', type: 'boss', attribute: 'physical', difficulty: 5 },
      { ...base, id: 'c', status: 'completed' }, { ...base, id: 'd', status: 'failed' },
      { ...base, id: 'e', deadline: '2026-12-07' }, { ...base, id: 'f', status: 'in_progress', difficulty: 5 }];
    const counts = getMissionCounts(missions, now);
    for (const difficulty of [1, 2, 3, 4, 5]) expect(counts.byDifficulty[difficulty]).toBe(missions.filter(m => m.difficulty === difficulty && isMissionActive(m, now)).length);
    for (const area of ['mental', 'physical']) expect(counts.byArea[area]).toBe(missions.filter(m => m.attribute === area && isMissionActive(m, now)).length);
  });
});
