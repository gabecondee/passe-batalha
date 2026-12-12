import { useState } from 'react';
import { Lock, Skull, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DifficultyPips } from '@/components/game/DifficultyPips';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import type { BattleDay } from '@/contexts/BossContext';
import { localImageUrl } from '@/lib/localImages';
import { difficultyLabels, type Boss, type BossDifficulty } from '@/types/boss';

const DIFFICULTY_LEVEL: Record<BossDifficulty, number> = {
  common: 1, uncommon: 2, rare: 3, epic: 4, legendary: 5,
};

interface Props {
  boss: Boss;
  locked: boolean;
  inBattle: boolean;
  todayAction: BattleDay | null;
  onRecord: (bossId: string, day: number, success: boolean) => Promise<boolean>;
  onDelete: (bossId: string) => void;
}

export function BossListItem({ boss, locked, inBattle, todayAction, onRecord, onDelete }: Props) {
  const [selectedAction, setSelectedAction] = useState<BattleDay | null>(null);
  const [actionOpen, setActionOpen] = useState(false);
  const nameParts = boss.name.match(/^(.*?)\s*[-–:]\s*(.+)$/);
  const name = (nameParts?.[1] ?? boss.name).trim();
  const subtitle = boss.subtitle || nameParts?.[2].trim()
    || (boss.id.startsWith('boss-custom-') ? boss.description?.split(/(?<=[.!?])\s+/)[0].trim() : '');

  function record(success: boolean) {
    if (!selectedAction) return;
    // The battle provider displays the confirmation and retry dialog.
    setActionOpen(false);
    void onRecord(boss.id, Number(selectedAction.day), success);
  }

  return (
    <li>
      {locked ? (
        <Card className="flex items-center gap-3">
          <Lock aria-hidden="true" className="size-6 shrink-0 text-muted-foreground" />
          <div>
            <CardTitle>Chefão bloqueado</CardTitle>
            <p className="text-sm text-muted-foreground">Requer nível {boss.requiredLevel}</p>
          </div>
        </Card>
      ) : (
        <Card className="relative flex flex-wrap items-start gap-3 hover:bg-muted/60">
          <Link
            to={'/bosses/' + encodeURIComponent(boss.id)}
            aria-label={'Ver chefão: ' + name}
            className="absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
          <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-lg bg-muted sm:size-24">
            {boss.portrait ? (
              <img
                src={localImageUrl(boss.portrait)}
                alt=""
                className="size-full object-cover"
                loading="lazy"
                onError={event => {
                  const fallback = localImageUrl('/images/bosses/boss-morthzul.jpg');
                  if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback;
                }}
              />
            ) : <Skull aria-hidden="true" className="size-6 text-muted-foreground" />}
          </div>
          <div className="min-w-0 flex-1 space-y-1">
            <CardTitle className="break-words">{name}</CardTitle>
            {subtitle && <p className="break-words text-sm text-muted-foreground">{subtitle}</p>}
            <p className="break-words text-sm text-muted-foreground">{boss.class}</p>
            <DifficultyPips level={DIFFICULTY_LEVEL[boss.difficulty] ?? 1} label={difficultyLabels[boss.difficulty]} />
            <p className="text-sm tabular-nums text-foreground">+{boss.xpReward.toLocaleString('pt-BR')} XP em {boss.attributeArea}</p>
            {(inBattle || boss.defeated) && (
              <div className="flex flex-wrap gap-1">
                {inBattle && <Badge>Em batalha</Badge>}
                {boss.defeated && <Badge variant="success">Derrotado</Badge>}
              </div>
            )}
          </div>
          {!boss.isSystem && (
            <div className="relative">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button type="button" variant="ghost" size="icon" aria-label={'Excluir chefão: ' + name}>
                    <Trash2 aria-hidden="true" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="max-w-sm rounded-2xl bg-card shadow-overlay motion-reduce:animate-none">
                  <AlertDialogHeader>
                    <AlertDialogTitle>Excluir chefão?</AlertDialogTitle>
                    <AlertDialogDescription className="break-words">
                      O chefão <strong>“{name}”</strong> será excluído permanentemente.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel className="mt-0">Cancelar</AlertDialogCancel>
                    <AlertDialogAction className={buttonVariants({ variant: 'destructive' })} onClick={() => onDelete(boss.id)}>
                      Excluir
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}
          {(todayAction || actionOpen) && (
            <div className="relative w-full">
              <ResponsiveDialog
                title="Ação de hoje"
                description={selectedAction ? name + ' · Dia ' + selectedAction.day : undefined}
                open={actionOpen}
                onOpenChange={open => {
                  if (open) setSelectedAction(todayAction);
                  setActionOpen(open);
                }}
                scrollBody
                closeLabel="Cancelar"
                trigger={<Button type="button" variant="outline" className="w-full sm:w-auto">Registrar ação de hoje</Button>}
                actions={selectedAction && (
                  <>
                    <Button type="button" variant="outline" onClick={() => record(false)}>Registrar falha</Button>
                    <Button type="button" onClick={() => record(true)}>Concluir ação</Button>
                  </>
                )}
              >
                <p className="break-words">{selectedAction?.action}</p>
              </ResponsiveDialog>
            </div>
          )}
        </Card>
      )}
    </li>
  );
}
