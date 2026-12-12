import { useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { BossBattleCalendar } from '@/components/bosses/BossBattleCalendar';
import { BossConfirmDialog, BossDayDialog, BossPrimaryAction, BossStartDialog } from '@/components/bosses/BossBattleDialogs';
import { BossBestiaryDialog } from '@/components/bosses/BossBestiaryDialog';
import { BossOverview } from '@/components/bosses/BossOverview';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getBattleDayForDate, useBoss, type BattleDay } from '@/contexts/BossContext';
import type { Boss } from '@/types/boss';

const maxFailsByDifficulty = { legendary: 1, epic: 3, rare: 5, uncommon: 7, common: 10 };
const formatNumber = new Intl.NumberFormat('pt-BR');

function BossCampaign({ boss }: { boss: Boss }) {
  const navigate = useNavigate();
  const { getBattle, getProgress, getTodayBossAction, startBattle, recordDayAction, abandonBattle, deleteBoss } = useBoss();
  const [selectedDay, setSelectedDay] = useState<BattleDay | null>(null);
  const [pendingResult, setPendingResult] = useState<boolean | null>(null);
  const dialogOrigin = useRef<HTMLButtonElement>(null);
  const headerFocus = useRef<HTMLDivElement>(null);
  const battle = getBattle(boss.id);
  const active = battle.status === 'active';
  const finished = battle.status === 'won' || battle.status === 'lost';
  const currentDay = active
    ? Math.min(getBattleDayForDate(battle.startedAt, battle.durationDays), battle.durationDays)
    : battle.currentDay;
  const todayAction = getTodayBossAction(boss.id);
  const eligibleDay = todayAction ? Number(todayAction.day) : undefined;
  const selectedNumber = selectedDay ? Number(selectedDay.day) : undefined;
  const selectedEntry = selectedDay && (battle.days.find(day => Number(day.day) === selectedNumber) ?? selectedDay);
  const canRecord = selectedEntry?.status === 'pending' && selectedNumber === eligibleDay;
  const missed = active && selectedEntry?.status === 'pending' && Number(selectedEntry.day) < currentDay;
  const isCustom = boss.id.startsWith('boss-custom-');
  const nameMatch = boss.name.match(/^(.*?)\s*[-–:]\s*(.+)$/);
  const displayName = (nameMatch?.[1] ?? boss.name).trim();
  const subtitle = boss.subtitle || nameMatch?.[2].trim() || (isCustom ? boss.description?.split(/(?<=[.!?])\s+/)[0].trim() : '') || '';
  const penaltyXp = boss.rules?.penaltyPoints ?? Math.round(boss.xpReward * 0.4);
  const duration = boss.durationDays ?? battle.durationDays ?? 30;
  const maxFails = boss.rules?.maxFails ?? maxFailsByDifficulty[boss.difficulty] ?? Math.ceil(duration * 0.3);
  const startLabel = battle.status === 'won' ? 'Lutar novamente' : battle.status === 'lost' ? 'Tentar novamente' : 'Entrar em batalha';

  function selectDay(day: BattleDay, trigger: HTMLButtonElement) {
    dialogOrigin.current = trigger;
    setSelectedDay(day);
  }

  async function recordDay(success: boolean) {
    if (!canRecord || selectedNumber === undefined || pendingResult !== null) return;

    setPendingResult(success);
    try {
      if (await recordDayAction(boss.id, selectedNumber, success)) setSelectedDay(null);
    } finally {
      setPendingResult(null);
    }
  }

  function restoreDayFocus() {
    const target = dialogOrigin.current;
    if (target?.isConnected && !target.disabled) {
      target.focus();
    } else {
      headerFocus.current?.focus();
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 pb-16 md:pb-0">
      <div ref={headerFocus} tabIndex={-1} className="space-y-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <PageHeader
          title={displayName}
          description={subtitle || undefined}
          backTo="/bosses"
          actions={(
            <div className="flex flex-wrap gap-2 pl-12 md:flex-nowrap md:pl-0">
              <BossBestiaryDialog boss={boss} displayName={displayName} subtitle={subtitle} />
              {!active ? (
                <BossStartDialog label={startLabel} duration={boss.durationDays ?? 30} onStart={() => startBattle(boss.id)} />
              ) : todayAction && (
                <BossPrimaryAction
                  label="Registrar ação de hoje"
                  onClick={event => selectDay(todayAction, event.currentTarget)}
                />
              )}
            </div>
          )}
        />
        {active && (
          <div className="flex flex-wrap gap-2">
            <Badge>Em batalha</Badge>
            {!todayAction && <Badge>Ação de hoje indisponível</Badge>}
          </div>
        )}
      </div>

      <PageState state="content">
        <BossOverview
          boss={boss}
          displayName={displayName}
          health={Math.max(0, 100 - getProgress(boss.id))}
          duration={duration}
          maxFails={maxFails}
          penaltyXp={penaltyXp}
          wins={battle.wins}
          losses={battle.losses}
        />
        {(active || finished) && (
          <BossBattleCalendar battle={battle} currentDay={currentDay} eligibleDay={eligibleDay} onSelect={selectDay} />
        )}
        {finished && (
          <div className="space-y-2">
            <Badge variant={battle.status === 'won' ? 'success' : 'destructive'}>{battle.status === 'won' ? 'Vitória' : 'Derrota'}</Badge>
            <p className="text-sm">
              {battle.status === 'won'
                ? `Você ganhou ${formatNumber.format(boss.xpReward)} XP.`
                : `Você perdeu ${formatNumber.format(penaltyXp)} pontos.`}
            </p>
          </div>
        )}
        <BossDayDialog
          day={selectedEntry}
          canRecord={canRecord}
          missed={missed}
          pendingResult={pendingResult}
          onClose={() => setSelectedDay(null)}
          restoreFocus={restoreDayFocus}
          onRecord={recordDay}
        />
        {(active || isCustom) && (
          <div className="flex flex-wrap gap-2">
            {active && (
              <BossConfirmDialog
                label="Abandonar batalha"
                description="Abandonar esta batalha contará como derrota. Você perderá o progresso desta campanha."
                trigger={<Button type="button" variant="outline">Abandonar batalha</Button>}
                onConfirm={() => abandonBattle(boss.id)}
              />
            )}
            {isCustom && (
              <BossConfirmDialog
                label="Excluir chefão"
                description="O chefão será excluído permanentemente."
                trigger={<Button type="button" variant="ghost" className="text-destructive"><Trash2 aria-hidden="true" /> Excluir chefão</Button>}
                onConfirm={() => { deleteBoss(boss.id); navigate('/bosses'); }}
              />
            )}
          </div>
        )}
      </PageState>
    </div>
  );
}

export default function BossDetail() {
  const { id } = useParams<{ id: string }>();
  const { bosses } = useBoss();
  const boss = bosses.find(item => item.id === id);

  return (
    <MainLayout>
      {boss ? (
        <BossCampaign key={boss.id} boss={boss} />
      ) : (
        <div className="mx-auto max-w-3xl space-y-6">
          <PageHeader title="Detalhe do chefão" backTo="/bosses" />
          <PageState state="empty" title="Detalhe indisponível" description="Volte à coleção para consultar os chefões disponíveis." />
        </div>
      )}
    </MainLayout>
  );
}
