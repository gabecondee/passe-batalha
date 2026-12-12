import { bossAbilities } from '@/lib/bossValidation';
import type { BossAbility } from '@/types/boss';

export interface GeneratedBoss {
  name?: string;
  subtitle?: string;
  class?: string;
  description?: string;
  origin?: string;
  imagePrompt?: string;
  abilities?: BossAbility[];
  weaknesses?: BossAbility[];
  campaign?: { day: number | string; action?: string; attackName?: string }[];
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function generatedBoss(value: unknown): GeneratedBoss {
  if (!isRecord(value)) throw new Error('Resposta de boss inválida.');
  const text = (key: string): string | undefined => {
    const field = value[key];
    if (field == null) return undefined;
    if (typeof field !== 'string') throw new Error(`Campo de boss inválido: ${key}`);
    return field;
  };
  let campaign: GeneratedBoss['campaign'];
  if (value.campaign != null) {
    if (!Array.isArray(value.campaign)) throw new Error('Campanha de boss inválida.');
    campaign = value.campaign.map(item => {
      if (!isRecord(item) || (typeof item.day !== 'number' && typeof item.day !== 'string')
        || (item.action != null && typeof item.action !== 'string')
        || (item.attackName != null && typeof item.attackName !== 'string')) throw new Error('Dia de campanha inválido.');
      return { day: item.day,
        ...(typeof item.action === 'string' ? { action: item.action } : {}),
        ...(typeof item.attackName === 'string' ? { attackName: item.attackName } : {}) };
    });
  }
  return { name: text('name'), subtitle: text('subtitle'), description: text('description'), origin: text('origin'),
    abilities: value.abilities == null ? undefined : bossAbilities(value.abilities),
    weaknesses: value.weaknesses == null ? undefined : bossAbilities(value.weaknesses), campaign };
}

export interface QuizOption {
  label: string;
  score: 1 | 2 | 3 | 4;
}

interface QuizStep {
  key: 'time' | 'frequency' | 'impact' | 'attempts';
  question: string;
  options: QuizOption[];
}

export const STEPS: QuizStep[] = [
  {
    key: 'time',
    question: 'Há quanto tempo esse problema existe?',
    options: [
      { label: 'Menos de 1 mês', score: 1 },
      { label: '1 a 6 meses', score: 2 },
      { label: '6 meses a 1 ano', score: 3 },
      { label: 'Mais de 1 ano', score: 4 },
    ],
  },
  {
    key: 'frequency',
    question: 'Com que frequência ele afeta sua vida?',
    options: [
      { label: 'Raramente', score: 1 },
      { label: 'Algumas vezes por semana', score: 2 },
      { label: 'Quase todos os dias', score: 3 },
      { label: 'Todos os dias', score: 4 },
    ],
  },
  {
    key: 'impact',
    question: 'O quanto ele prejudica seus resultados?',
    options: [
      { label: 'Pouco', score: 1 },
      { label: 'Moderadamente', score: 2 },
      { label: 'Muito', score: 3 },
      { label: 'Extremamente', score: 4 },
    ],
  },
  {
    key: 'attempts',
    question: 'Você já tentou resolver isso antes?',
    options: [
      { label: 'Nunca', score: 1 },
      { label: 'Uma vez', score: 2 },
      { label: 'Algumas vezes', score: 3 },
      { label: 'Muitas vezes', score: 4 },
    ],
  },
];
