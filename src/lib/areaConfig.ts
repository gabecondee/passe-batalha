import { Brain, Briefcase, Coins, Dumbbell, Sparkles, Target, type LucideIcon } from 'lucide-react';
import type { AttributeType } from '@/types/game';

type AreaToken = '--area-fisica' | '--area-mental' | '--area-espiritual' | '--area-profissional' | '--area-financeira';

interface AreaConfig {
  id: AttributeType | 'other';
  label: string;
  icon: LucideIcon;
  token: AreaToken | null;
  color: string;
  bg: string;
  tileBg: string;
  border: string;
}

// The class fields support screens that still compose their own area indicators.
export const AREA_CONFIG = {
  physical: { id: 'physical', label: 'Física', icon: Dumbbell, token: '--area-fisica', color: 'text-area-fisica', bg: 'bg-area-fisica/10', tileBg: 'bg-area-fisica/10', border: 'border-border' },
  mental: { id: 'mental', label: 'Mental', icon: Brain, token: '--area-mental', color: 'text-area-mental', bg: 'bg-area-mental/10', tileBg: 'bg-area-mental/10', border: 'border-border' },
  spiritual: { id: 'spiritual', label: 'Espiritual', icon: Sparkles, token: '--area-espiritual', color: 'text-area-espiritual', bg: 'bg-area-espiritual/10', tileBg: 'bg-area-espiritual/10', border: 'border-border' },
  professional: { id: 'professional', label: 'Profissional', icon: Briefcase, token: '--area-profissional', color: 'text-area-profissional', bg: 'bg-area-profissional/10', tileBg: 'bg-area-profissional/10', border: 'border-border' },
  financial: { id: 'financial', label: 'Financeira', icon: Coins, token: '--area-financeira', color: 'text-area-financeira', bg: 'bg-area-financeira/10', tileBg: 'bg-area-financeira/10', border: 'border-border' },
} satisfies Record<AttributeType, AreaConfig>;

export const AREA_IDS: AttributeType[] = ['physical', 'mental', 'spiritual', 'professional', 'financial'];
export const OTHER_AREA = {
  id: 'other', label: 'Outra', icon: Target, token: null,
  color: 'text-muted-foreground', bg: 'bg-muted', tileBg: 'bg-muted', border: 'border-border',
} satisfies AreaConfig;

export function getAreaConfig(value: string) {
  const id = AREA_IDS.find(area => area === value);
  return id ? AREA_CONFIG[id] : OTHER_AREA;
}
