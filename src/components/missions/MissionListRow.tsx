import { differenceInCalendarDays, format, isValid, parseISO } from 'date-fns';
import { Pencil, Trash2, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AreaBadge } from '@/components/game/AreaBadge';
import { DifficultyPips } from '@/components/game/DifficultyPips';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import type { MissionViewState } from '@/lib/missionStatus';
import type { EditMissionData } from '@/services/missionPersistence';
import type { Mission } from '@/types/game';
import { CreateMissionDialog } from './CreateMissionDialog';

const STATUS = {
  active: { label: 'Ativa', variant: 'neutral' },
  completed: { label: 'Concluída', variant: 'success' },
  failed: { label: 'Fracassada', variant: 'destructive' },
} as const;

interface MissionListRowProps {
  mission: Mission;
  state: MissionViewState;
  onEdit: (original: Mission, data: EditMissionData) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

function deadlineLabel(mission: Mission, state: MissionViewState) {
  if (!mission.deadline) return state === 'active' ? 'Sem prazo' : null;
  const deadline = parseISO(mission.deadline);
  if (!isValid(deadline)) return null;
  if (state !== 'active') return `${STATUS[state].label} em ${format(deadline, 'dd/MM')}`;

  const days = differenceInCalendarDays(deadline, new Date());
  if (days <= 0) return 'Expira hoje';
  return days === 1 ? 'Expira em 1 dia' : `Expira em ${days} dias`;
}

export function MissionListRow({ mission, state, onEdit, onDelete }: MissionListRowProps) {
  const { label, variant } = STATUS[state];
  const description = mission.description.trim();
  const showDescription = description
    && description.toLocaleLowerCase('pt-BR') !== mission.name.trim().toLocaleLowerCase('pt-BR');
  const deadline = deadlineLabel(mission, state);

  return (
    <li>
      <Card className="relative flex flex-wrap items-start gap-3 hover:bg-muted/60">
        <Link
          to={`/missions/${encodeURIComponent(mission.id)}`}
          aria-label={`Ver missão: ${mission.name}`}
          className="absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        />
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <AreaBadge area={mission.attribute} />
            <Badge variant={variant}>{label}</Badge>
          </div>
          <CardTitle className="break-words">{mission.name}</CardTitle>
          {showDescription && <p className="break-words text-sm text-muted-foreground">{description}</p>}
          <div className="flex flex-wrap items-center gap-2">
            <DifficultyPips level={mission.difficulty} />
            {deadline && <span className="text-sm text-muted-foreground">{deadline}</span>}
            <span className="inline-flex items-center gap-1 text-sm font-semibold tabular-nums text-primary-text">
              <Zap aria-hidden="true" className="size-4" /> +{mission.xpReward.toLocaleString('pt-BR')} XP
            </span>
          </div>
        </div>
        <div className="relative flex items-center">
          {state === 'active' && (
            <CreateMissionDialog edit={{ mission, onSave: onEdit }} customTrigger={
              <Button type="button" variant="ghost" size="icon" aria-label={`Editar missão: ${mission.name}`}>
                <Pencil aria-hidden="true" />
              </Button>
            } />
          )}
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" variant="ghost" size="icon" aria-label={`Excluir missão: ${mission.name}`}>
                <Trash2 aria-hidden="true" />
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent className="w-full max-w-sm rounded-2xl bg-card shadow-overlay motion-reduce:animate-none">
              <AlertDialogHeader>
                <AlertDialogTitle>Excluir missão?</AlertDialogTitle>
                <AlertDialogDescription className="break-words">
                  A missão <strong className="font-semibold text-foreground">“{mission.name}”</strong> será excluída permanentemente.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel className="mt-0">Cancelar</AlertDialogCancel>
                <AlertDialogAction className={buttonVariants({ variant: 'destructive' })}
                  onClick={() => void onDelete(mission.id)}>
                  Excluir
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </Card>
    </li>
  );
}
