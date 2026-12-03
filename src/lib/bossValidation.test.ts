import { describe, expect, it } from 'vitest';
import { battleDays, battleStatus, bossDifficulty, bossRules, bossTasks } from './bossValidation';

describe('boss JSON contracts', () => {
  it('preserves numeric day labels stored as strings without rewriting history', () => {
    const history = [{ day: '1', action: 'Registrar progresso', status: 'success', completedAt: 'legacy-invalid' }];
    expect(battleDays(history)).toBe(history);
    expect(battleDays(null)).toEqual([]);
  });

  it('rejects malformed history rather than persisting an invented empty history', () => {
    expect(() => battleDays({ day: 1 })).toThrow();
    expect(() => battleDays([{ day: 'invalid', action: 'Ação', status: 'pending' }])).toThrow();
    expect(() => battleDays([{ day: 1, action: 'Ação', status: 'unknown' }])).toThrow();
  });

  it('validates enum values and reward rules without inventing rewards', () => {
    expect(battleStatus('active')).toBe('active');
    expect(bossDifficulty('rare')).toBe('rare');
    expect(() => bossDifficulty('impossible')).toThrow();
    expect(() => bossRules({ rewardXp: 300 })).toThrow();
    const rules = { penaltyAreas: ['Mental'], penaltyPoints: 0, rewardAreas: ['Mental'], rewardXp: 0, maxFails: 0 };
    expect(bossRules(rules)).toEqual(rules);
  });

  it('accepts textual AI day labels, which are normalized by campaign position', () => {
    expect(bossTasks([{ day: 'Dia 1', action: 'Ação diária' }])).toEqual([{ day: 'Dia 1', action: 'Ação diária' }]);
  });
});
