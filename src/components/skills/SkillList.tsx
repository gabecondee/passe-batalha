import { useRef } from 'react';
import { Trash2 } from 'lucide-react';
import { AreaBadge } from '@/components/game/AreaBadge';
import { PageState } from '@/components/layout/PageState';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button, buttonVariants } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Skill } from '@/types/game';

interface SkillListProps {
  skills: readonly Skill[];
  areaLabel?: string;
  onDeleteSkill: (id: string) => void;
}

export function SkillList({ skills, areaLabel, onDeleteSkill }: SkillListProps) {
  const listRegion = useRef<HTMLDivElement>(null);
  const confirmedDeletion = useRef(false);

  return (
    <div ref={listRegion} role="region" aria-label="Lista de habilidades" tabIndex={-1} className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
      {skills.length === 0 ? (
        <PageState
          state="empty"
          title={areaLabel ? `Nenhuma habilidade na área ${areaLabel}` : 'Nenhuma habilidade'}
          description="Crie uma habilidade para acompanhar o que você quer desenvolver."
        />
      ) : (
        <PageState state="content">
          <ul className="space-y-3">
            {skills.map(skill => (
              <li key={skill.id}>
                <Card className="flex items-start gap-3">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-lg bg-muted text-lg">{skill.icon}</span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h2 className="break-words text-base font-bold">{skill.name}</h2>
                    <AreaBadge area={skill.attribute} />
                    {skill.description && <p className="break-words text-sm text-muted-foreground">{skill.description}</p>}
                  </div>
                  {!skill.isDefault && (
                    <AlertDialog onOpenChange={open => { if (open) confirmedDeletion.current = false; }}>
                      <AlertDialogTrigger asChild>
                        <Button type="button" variant="ghost" size="icon" className="shrink-0 text-destructive" aria-label={`Excluir habilidade ${skill.name}`}>
                          <Trash2 aria-hidden="true" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent
                        className="rounded-2xl border-border bg-card shadow-overlay motion-reduce:animate-none"
                        onCloseAutoFocus={event => {
                          if (confirmedDeletion.current) {
                            event.preventDefault();
                            listRegion.current?.focus();
                          }
                        }}
                      >
                        <AlertDialogHeader>
                          <AlertDialogTitle>Excluir habilidade?</AlertDialogTitle>
                          <AlertDialogDescription className="break-words">“{skill.name}” será excluída.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction className={buttonVariants({ variant: 'destructive' })} onClick={() => {
                            confirmedDeletion.current = true;
                            onDeleteSkill(skill.id);
                          }}>
                            Excluir
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </PageState>
      )}
    </div>
  );
}
