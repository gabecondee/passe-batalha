import { BookOpen } from 'lucide-react';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { Card, CardTitle } from '@/components/ui/card';
import { useDesktop } from '@/hooks/useDesktop';
import type { Boss, BossAbility } from '@/types/boss';

interface Props {
  boss: Boss;
  displayName: string;
  subtitle?: string;
}

function distributeXp(total: number, areas: string[]) {
  if (areas.length === 0) return [];
  if (areas.length === 2) {
    const first = Math.round(total * 0.3);
    return [first, total - first];
  }

  const base = Math.floor(total / areas.length);
  const rest = total - base * areas.length;
  return areas.map((_, index) => base + (index < rest ? 1 : 0));
}

function BattleXp({ label, total, areas, sign }: { label: string; total: number; areas: string[]; sign: '+' | '−' }) {
  const parts = distributeXp(total, areas);
  return (
    <div className="space-y-1">
      <dt className="font-semibold">{label}</dt>
      <dd className="space-y-1 tabular-nums">
        <p>{sign}{total.toLocaleString('pt-BR')} XP</p>
        {areas.length > 0 && (
          <ul className="space-y-1 text-sm text-muted-foreground">
            {areas.map((area, index) => (
              <li key={area + index}>{sign}{parts[index].toLocaleString('pt-BR')} XP em {area}</li>
            ))}
          </ul>
        )}
      </dd>
    </div>
  );
}

function BestiaryTraits({ title, traits }: { title: string; traits: BossAbility[] }) {
  return (
    <Card asChild className="space-y-3">
      <section>
        <CardTitle>{title}</CardTitle>
        <ul className="space-y-3">
          {traits.map(({ name, description }, index) => (
            <li key={name + index} className="space-y-1">
              <p className="break-words font-semibold">{name}</p>
              <p className="break-words text-sm text-muted-foreground">{description}</p>
            </li>
          ))}
        </ul>
      </section>
    </Card>
  );
}

export function BossBestiaryDialog({ boss, displayName, subtitle }: Props) {
  const desktop = useDesktop();
  const penaltyAreas = boss.rules?.penaltyAreas ?? [boss.attributeArea || 'Mental'];
  const rewardAreas = boss.rules?.rewardAreas ?? [boss.attributeArea || 'Mental'];
  const penaltyPoints = boss.rules?.penaltyPoints ?? boss.penaltyXp ?? 100;
  const rewardXp = boss.rules?.rewardXp ?? boss.xpReward ?? 300;
  const description = boss.description?.trim();
  const firstSentence = description?.split(/(?<=[.!?])\s+/)[0].toLocaleLowerCase('pt-BR');
  const subtitleText = subtitle?.trim();
  const subtitleKey = subtitleText?.toLocaleLowerCase('pt-BR');
  const showSubtitle = subtitleKey && subtitleKey !== firstSentence
    && subtitleKey !== description?.toLocaleLowerCase('pt-BR')
    && subtitleKey !== displayName.trim().toLocaleLowerCase('pt-BR');

  return (
    <ResponsiveDialog
      title={displayName}
      description={showSubtitle ? subtitleText : undefined}
      scrollBody
      trigger={
        <Button
          type="button"
          variant={desktop ? 'outline' : 'ghost'}
          className={desktop ? undefined : 'px-1 text-muted-foreground'}
        >
          <BookOpen aria-hidden="true" /> Consultar bestiário
        </Button>
      }
    >
      <div className="space-y-4">
        <Card asChild className="space-y-3">
          <section>
            <CardTitle>Regras da batalha</CardTitle>
            <dl className="grid gap-3 sm:grid-cols-2">
              <BattleXp label="Penalidade" total={penaltyPoints} areas={penaltyAreas} sign="−" />
              <BattleXp label="Recompensa" total={rewardXp} areas={rewardAreas} sign="+" />
            </dl>
          </section>
        </Card>

        {!!boss.abilities?.length && <BestiaryTraits title="Habilidades" traits={boss.abilities} />}
        {!!boss.weaknesses?.length && <BestiaryTraits title="Fraquezas" traits={boss.weaknesses} />}

        {(boss.description || boss.origin) && (
          <Card asChild className="space-y-3">
            <section>
              <CardTitle>História</CardTitle>
              {boss.description && <p className="break-words text-sm text-muted-foreground">{boss.description}</p>}
              {boss.origin && (
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold">Origem</h4>
                  <p className="break-words text-sm text-muted-foreground">“{boss.origin}”</p>
                </div>
              )}
            </section>
          </Card>
        )}
      </div>
    </ResponsiveDialog>
  );
}
