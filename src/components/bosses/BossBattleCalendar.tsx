import { Check, X } from 'lucide-react';
import { PageSection } from '@/components/layout/PageSection';
import { Button } from '@/components/ui/button';
import { getBattleDayDateKey, getCalendarStartOffset } from '@/contexts/BossContext';
import type { BattleDay, BossBattle } from '@/contexts/BossContext';

const weekdays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

interface BossBattleCalendarProps {
  battle: BossBattle;
  currentDay: number;
  eligibleDay?: number;
  onSelect: (day: BattleDay, trigger: HTMLButtonElement) => void;
}

export function BossBattleCalendar({ battle, currentDay, eligibleDay, onSelect }: BossBattleCalendarProps) {
  const offset = getCalendarStartOffset(battle.startedAt);

  return (
    <PageSection title="Golpes" description="Selecione um dia para consultar a ação e o resultado.">
      <p className="flex flex-wrap gap-3 text-sm text-muted-foreground">
        <span className="flex items-center gap-1"><Check aria-hidden="true" className="size-4 text-success" /> Concluída</span>
        <span className="flex items-center gap-1"><X aria-hidden="true" className="size-4 text-destructive" /> Falha</span>
      </p>
      <div className="grid grid-cols-7 gap-1">
        {weekdays.map(day => <abbr key={day} title={day} className="text-center text-xs font-semibold no-underline">{day.slice(0, 3)}</abbr>)}
        {Array.from({ length: offset }, (_, index) => <span key={index} aria-hidden="true" />)}
        {battle.days.map(day => {
          const number = Number(day.day);
          const isToday = battle.status === 'active' && number === currentDay;
          const isMissed = battle.status === 'active' && day.status === 'pending' && number < currentDay;
          const status = isMissed ? 'fail' : day.status;
          const canRecord = number === eligibleDay && status === 'pending';
          const dateKey = getBattleDayDateKey(battle.startedAt, number);
          const date = dateKey ? dateKey.slice(5).split('-').reverse().join('/') : '';
          const label = status === 'success' ? 'concluída' : status === 'fail' ? 'falha' : canRecord ? 'disponível' : 'pendente';

          return (
            <Button
              key={day.day}
              type="button"
              size="icon"
              variant={isToday ? 'secondary' : 'outline'}
              className="w-full flex-col gap-1 px-0 text-xs tabular-nums"
              disabled={status === 'pending' && !canRecord}
              aria-label={`Dia ${number}${date ? `, ${date}` : ''}, ${label}`}
              aria-current={isToday ? 'date' : undefined}
              aria-haspopup={status !== 'pending' || canRecord ? 'dialog' : undefined}
              onClick={event => onSelect(day, event.currentTarget)}
            >
              {number}
              {status === 'success' && <Check aria-hidden="true" className="text-success" />}
              {status === 'fail' && <X aria-hidden="true" className="text-destructive" />}
              {status === 'pending' && date && <span className="text-xs">{date}</span>}
            </Button>
          );
        })}
      </div>
    </PageSection>
  );
}
