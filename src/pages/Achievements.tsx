import { useMemo, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AchievementCard } from '@/components/achievements/AchievementCard';
import { AchievementDetailDialog } from '@/components/achievements/AchievementDetailDialog';
import { FilterChips } from '@/components/layout/FilterChips';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RARITY_META, RARITY_ORDER, type Rarity } from '@/data/achievementsData';
import { useAchievementsData, type AchievementStatus } from '@/hooks/useAchievementsData';

type RarityFilter = Rarity | 'all';

const rarityFilters: readonly { value: RarityFilter; label: string }[] = [
  { value: 'all', label: 'Todas' },
  ...RARITY_ORDER.map(value => ({ value, label: RARITY_META[value].label })),
];

export default function Achievements() {
  const navigate = useNavigate();
  const { achievements, summary } = useAchievementsData();
  const [filter, setFilter] = useState<RarityFilter>('all');
  const [detail, setDetail] = useState<AchievementStatus | null>(null);
  const detailTrigger = useRef<HTMLButtonElement | null>(null);

  const filtered = useMemo(() => {
    const list = filter === 'all' ? achievements : achievements.filter(achievement => achievement.rarity === filter);
    return [...list].sort((a, b) => {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      return RARITY_ORDER.indexOf(a.rarity) - RARITY_ORDER.indexOf(b.rarity);
    });
  }, [achievements, filter]);

  const summaryLabel = `${summary.unlocked.toLocaleString('pt-BR')} de ${summary.total.toLocaleString('pt-BR')} conquistas desbloqueadas`;

  return (
    <MainLayout>
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 md:px-6">
        <Button type="button" variant="ghost" className="self-start" onClick={() => navigate(-1)}>
          <ArrowLeft aria-hidden="true" />
          Voltar
        </Button>
        <PageHeader title="Conquistas" />

        <Card className="space-y-2">
          <p className="text-sm font-semibold tabular-nums">{summaryLabel}</p>
          <Progress
            aria-label="Progresso geral de conquistas"
            getValueLabel={() => summaryLabel}
            value={summary.percent}
          />
        </Card>

        <PageSection title="Filtrar por raridade">
          <FilterChips
            label="Filtrar por raridade"
            options={rarityFilters}
            value={[filter]}
            onChange={values => {
              const nextFilter = values.find(value => value !== filter);
              if (nextFilter) setFilter(nextFilter);
            }}
          />
        </PageSection>

        <PageSection title="Coleção">
          {filtered.length ? (
            <PageState state="content">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {filtered.map(achievement => (
                  <li key={achievement.id} className="grid min-w-0">
                    <AchievementCard
                      achievement={achievement}
                      onOpen={trigger => {
                        detailTrigger.current = trigger;
                        setDetail(achievement);
                      }}
                    />
                  </li>
                ))}
              </ul>
            </PageState>
          ) : (
            <PageState
              state="empty"
              title={filter === 'all' ? 'Nenhuma conquista disponível' : 'Nenhuma conquista nesta raridade'}
              action={filter !== 'all' && (
                <Button variant="outline" onClick={() => setFilter('all')}>Ver todas as conquistas</Button>
              )}
            />
          )}
        </PageSection>

        <AchievementDetailDialog
          achievement={detail}
          onClose={() => setDetail(null)}
          onCloseAutoFocus={event => {
            if (!detailTrigger.current?.isConnected) return;
            event.preventDefault();
            detailTrigger.current.focus();
          }}
        />
      </div>
    </MainLayout>
  );
}
