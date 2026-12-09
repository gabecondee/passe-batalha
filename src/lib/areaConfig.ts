import { Brain, Briefcase, Coins, Dumbbell, Sparkles, Target } from 'lucide-react';
import type { AttributeType } from '@/types/game';

export const AREA_CONFIG = {
  physical: { id: 'physical', label: 'FÍSICA', icon: Dumbbell, color: 'text-sky-400', bg: 'bg-sky-400/10', tileBg: 'bg-sky-400/[0.13]', border: 'border-sky-400/30' },
  mental: { id: 'mental', label: 'MENTAL', icon: Brain, color: 'text-violet-400', bg: 'bg-violet-400/10', tileBg: 'bg-violet-400/[0.13]', border: 'border-violet-400/30' },
  spiritual: { id: 'spiritual', label: 'ESPIRITUAL', icon: Sparkles, color: 'text-amber-300', bg: 'bg-amber-300/10', tileBg: 'bg-amber-300/[0.13]', border: 'border-amber-300/30' },
  professional: { id: 'professional', label: 'PROFISSIONAL', icon: Briefcase, color: 'text-emerald-400', bg: 'bg-emerald-400/10', tileBg: 'bg-emerald-400/[0.13]', border: 'border-emerald-400/30' },
  financial: { id: 'financial', label: 'FINANCEIRA', icon: Coins, color: 'text-orange-400', bg: 'bg-orange-400/10', tileBg: 'bg-orange-400/[0.13]', border: 'border-orange-400/30' },
} satisfies Record<AttributeType, { id: AttributeType; label: string; icon: typeof Target; color: string; bg: string; tileBg: string; border: string }>;

export const AREA_IDS: AttributeType[] = ['physical', 'mental', 'spiritual', 'professional', 'financial'];
export const OTHER_AREA = { id: 'other', label: 'Outra', icon: Target, color: 'text-muted-foreground', bg: 'bg-muted', tileBg: 'bg-muted', border: 'border-border' } as const;
export function getAreaConfig(value: string) {
  const id = AREA_IDS.find(area => area === value);
  return id ? AREA_CONFIG[id] : OTHER_AREA;
}
