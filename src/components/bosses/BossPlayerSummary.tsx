import { ScrollText, User } from 'lucide-react';
import { BossBattleResults, type BossBattleResult } from '@/components/bosses/BossBattleResults';
import { PageState } from '@/components/layout/PageState';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const CLASS_LABELS: Record<string, string> = {
  warrior: 'Guerreiro',
  mage: 'Mago',
  healer: 'Curandeiro',
  rogue: 'Ladino',
  paladin: 'Paladino',
};

interface Props {
  name: string;
  avatar?: string | null;
  level: number;
  userClass?: string | null;
  wins: number;
  losses: number;
  history: BossBattleResult[];
}

export function BossPlayerSummary({ name, avatar, level, userClass, wins, losses, history }: Props) {
  const rawClass = userClass || (typeof window !== 'undefined' ? localStorage.getItem('user_class') : '') || '';
  const classLabel = CLASS_LABELS[rawClass] || rawClass || 'Aventureiro';
  return (
    <Card className="flex flex-wrap items-center gap-3">
      <Avatar>
        {avatar && !avatar.includes('placeholder.svg') && <AvatarImage src={avatar} alt="" />}
        <AvatarFallback><User aria-hidden="true" className="size-6" /></AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 space-y-1">
        <p className="break-words font-bold">{name}</p>
        <p className="break-words text-sm tabular-nums text-muted-foreground">
          {classLabel} · Nível {level.toLocaleString('pt-BR')}
        </p>
        <p className="text-sm tabular-nums text-muted-foreground">
          {wins.toLocaleString('pt-BR')} {wins === 1 ? 'vitória' : 'vitórias'} · {losses.toLocaleString('pt-BR')} {losses === 1 ? 'derrota' : 'derrotas'} no total
        </p>
      </div>
      <ResponsiveDialog
        title="Histórico de batalhas"
        scrollBody
        trigger={
          <Button type="button" variant="outline" size="icon" className="shrink-0" aria-label="Ver histórico de batalhas">
            <ScrollText aria-hidden="true" />
          </Button>
        }
      >
        {history.length === 0 ? (
          <PageState state="empty" title="Nenhuma batalha concluída ainda" />
        ) : (
          <BossBattleResults results={history} />
        )}
      </ResponsiveDialog>
    </Card>
  );
}
