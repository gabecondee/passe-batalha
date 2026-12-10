import { Diamond, Flame, Leaf, Skull, Star } from 'lucide-react';

export const MISSION_DIFFICULTIES = [
  { level: 5, label: 'Insana', short: 'Insana', description: 'Confrontam diretamente seus hábitos atuais', icon: Skull, color: 'text-red-400' },
  { level: 4, label: 'Difícil', short: 'Difícil', description: 'Oferecem bastante resistência mental', icon: Flame, color: 'text-orange-400' },
  { level: 3, label: 'Média', short: 'Média', description: 'Necessitam de mais esforço conscientemente', icon: Star, color: 'text-yellow-400' },
  { level: 2, label: 'Fácil', short: 'Fácil', description: 'Exigem pouco esforço mental do jogador', icon: Leaf, color: 'text-emerald-400' },
  { level: 1, label: 'Muito fácil', short: 'M. fácil', description: 'Tarefas mais simples que são feitas sem nenhum esforço', icon: Diamond, color: 'text-cyan-400' },
];
