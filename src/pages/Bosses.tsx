import { useState } from 'react';
import { Plus } from 'lucide-react';
import { BossBattleResults, type BossBattleResult } from '@/components/bosses/BossBattleResults';
import { BossListItem } from '@/components/bosses/BossListItem';
import { BossPlayerSummary } from '@/components/bosses/BossPlayerSummary';
import { BossQuizDialog } from '@/components/bosses/BossQuizDialog';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useBoss } from '@/contexts/BossContext';
import { useGame } from '@/contexts/GameContext';

const VIEWS = [
  { value: 'all', label: 'Todos' },
  { value: 'active', label: 'Em batalha' },
  { value: 'lost', label: 'Derrotas' },
] as const;

export default function Bosses() {
  const { user } = useGame();
  const { bosses, battles, getBattle, getTodayBossAction, recordDayAction, deleteBoss } = useBoss();
  const [view, setView] = useState<(typeof VIEWS)[number]['value']>('all');
  const [quizOpen, setQuizOpen] = useState(false);
  const entries = bosses.map(boss => ({
    boss,
    battle: getBattle(boss.id),
    locked: boss.requiredLevel !== undefined && user.level < boss.requiredLevel,
  }));
  const active = entries.filter(({ battle }) => battle.status === 'active');
  const visible = view === 'all' ? entries : active;
  const history = Object.values(battles).flatMap(({ bossId, startedAt, status }): BossBattleResult[] => {
    if (status !== 'won' && status !== 'lost') return [];
    const entry = entries.find(item => item.boss.id === bossId);
    return [{
      bossId,
      startedAt,
      status,
      name: entry?.boss.name ?? 'Chefão',
    }];
  }).sort((a, b) => (b.startedAt || '').localeCompare(a.startedAt || ''));
  const lost = history.filter(result => result.status === 'lost').map(result => {
    const entry = entries.find(item => item.boss.id === result.bossId);
    return entry && !entry.locked
      ? { ...result, detailPath: '/bosses/' + encodeURIComponent(result.bossId) }
      : result;
  });
  const counts = { all: entries.length, active: active.length, lost: lost.length };

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6 pb-16 md:pb-0">
        <PageHeader
          title="Chefões"
          actions={
            <BossQuizDialog
              open={quizOpen}
              onOpenChange={setQuizOpen}
              trigger={
                <Button type="button" size="lg" className="fixed inset-x-4 bottom-16 z-40 mb-[env(safe-area-inset-bottom)] md:static md:mb-0 md:h-11">
                  <Plus aria-hidden="true" /> Criar chefão
                </Button>
              }
            />
          }
        />

        <BossPlayerSummary
          name={user.name}
          avatar={user.avatar}
          level={user.level}
          userClass={user.userClass}
          wins={entries.reduce((total, { battle }) => total + (battle.wins || 0), 0)}
          losses={entries.reduce((total, { battle }) => total + (battle.losses || 0), 0)}
          history={history}
        />

        <Tabs
          value={view}
          onValueChange={value => {
            const next = VIEWS.find(option => option.value === value);
            if (next) setView(next.value);
          }}
          className="space-y-3"
        >
          <TabsList aria-label="Situação dos chefões" className="grid h-auto w-full grid-cols-3 gap-1 rounded-lg">
            {VIEWS.map(({ value, label }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="min-h-11 min-w-0 flex-col gap-1 whitespace-normal rounded-lg px-1 py-2 text-xs data-[state=active]:bg-card data-[state=active]:shadow-none motion-reduce:transition-none sm:flex-row sm:gap-2 sm:text-sm"
              >
                {label}
                <Badge className="bg-background py-0 tabular-nums">
                  {counts[value].toLocaleString('pt-BR')}
                </Badge>
              </TabsTrigger>
            ))}
          </TabsList>
          {VIEWS.filter(option => option.value !== 'lost').map(({ value }) => (
            <TabsContent key={value} value={value}>
              {value === view && (visible.length > 0 ? (
                <PageState state="content">
                  <ul aria-label="Lista de chefões" className="space-y-3">
                    {visible.map(({ boss, battle, locked }) => (
                      <BossListItem
                        key={boss.id}
                        boss={boss}
                        locked={locked}
                        inBattle={battle.status === 'active'}
                        todayAction={getTodayBossAction(boss.id)}
                        onRecord={recordDayAction}
                        onDelete={deleteBoss}
                      />
                    ))}
                  </ul>
                </PageState>
              ) : entries.length > 0 ? (
                <PageState
                  state="empty"
                  title="Nenhum chefão em batalha"
                  action={<Button type="button" variant="outline" onClick={() => setView('all')}>Ver todos os chefões</Button>}
                />
              ) : (
                <PageState state="content">
                  <p className="py-4 text-sm text-muted-foreground">Ainda não há chefões para exibir.</p>
                </PageState>
              ))}
            </TabsContent>
          ))}
          <TabsContent value="lost">
            {lost.length > 0 ? (
              <PageState state="content">
                <BossBattleResults results={lost} showOutcome={false} />
              </PageState>
            ) : (
              <PageState state="empty" title="Nenhuma batalha perdida no histórico" />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
