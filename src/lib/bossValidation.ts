import type { BattleDay, BattleStatus } from '@/contexts/BossContext';
import type { AttributeArea, BossAbility, BossDayTask, BossDifficulty, BossRules } from '@/types/boss';

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function strings(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(item => typeof item === 'string');
}

export function battleDays(value: unknown): BattleDay[] {
  if (value == null) return [];
  if (!Array.isArray(value) || !value.every((day): day is BattleDay => record(day)
    && (typeof day.day === 'number' || (typeof day.day === 'string' && day.day.trim() !== '' && Number.isFinite(Number(day.day)))) && typeof day.action === 'string'
    && ['pending', 'success', 'fail'].includes(String(day.status))
    && (day.completedAt === undefined || typeof day.completedAt === 'string'))) {
    throw new Error('Histórico de batalha inválido.');
  }
  return value;
}

export function battleStatus(value: unknown): BattleStatus {
  if (value === 'idle' || value === 'active' || value === 'won' || value === 'lost') return value;
  throw new Error('Estado de batalha inválido.');
}

export function bossDifficulty(value: unknown): BossDifficulty {
  if (value === 'common' || value === 'uncommon' || value === 'rare' || value === 'epic' || value === 'legendary') return value;
  throw new Error('Dificuldade de boss inválida.');
}

export function attributeArea(value: unknown): AttributeArea {
  if (value === 'Mental' || value === 'Físico' || value === 'Espiritual' || value === 'Profissional' || value === 'Financeiro') return value;
  throw new Error('Área de atributo inválida.');
}

export function bossAbilities(value: unknown): BossAbility[] {
  if (value == null) return [];
  if (!Array.isArray(value) || !value.every((item): item is BossAbility => record(item)
    && typeof item.name === 'string' && typeof item.description === 'string')) {
    throw new Error('Habilidades de boss inválidas.');
  }
  return value;
}

export function bossTasks(value: unknown): BossDayTask[] {
  if (value == null) return [];
  if (!Array.isArray(value) || !value.every((item): item is BossDayTask => record(item)
    && (typeof item.day === 'number' || typeof item.day === 'string') && typeof item.action === 'string')) {
    throw new Error('Tarefas de boss inválidas.');
  }
  return value;
}

function isBossRules(value: unknown): value is BossRules {
  return record(value) && strings(value.penaltyAreas) && strings(value.rewardAreas)
    && typeof value.penaltyPoints === 'number' && typeof value.rewardXp === 'number'
    && (value.maxFails === undefined || typeof value.maxFails === 'number')
    && (value.postVictoryAction === undefined || typeof value.postVictoryAction === 'string');
}

export function bossRules(value: unknown): BossRules {
  if (!isBossRules(value)) throw new Error('Regras de boss inválidas.');
  return value;
}
