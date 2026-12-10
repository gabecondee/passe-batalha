import { isMissionActive } from '@/lib/missionStatus';
import type { Mission } from '@/types/game';

export function getMissionCounts(missions: Mission[], now = new Date()) {
  const byDifficulty: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const byArea: Record<string, number> = {};
  for (const mission of missions) {
    if (!isMissionActive(mission, now)) continue;
    byDifficulty[mission.difficulty] = (byDifficulty[mission.difficulty] ?? 0) + 1;
    byArea[mission.attribute] = (byArea[mission.attribute] ?? 0) + 1;
  }
  return { byDifficulty, byArea };
}
