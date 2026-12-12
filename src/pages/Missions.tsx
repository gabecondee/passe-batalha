import { useState } from 'react';
import { Info, Plus } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { DifficultyPips } from '@/components/game/DifficultyPips';
import { FilterChips } from '@/components/layout/FilterChips';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { CreateMissionDialog } from '@/components/missions/CreateMissionDialog';
import { MissionListRow } from '@/components/missions/MissionListRow';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useGame } from '@/contexts/GameContext';
import { AREA_CONFIG, AREA_IDS } from '@/lib/areaConfig';
import { MISSION_DIFFICULTIES } from '@/lib/missionDifficultyConfig';
import { getMissionState, isMissionActive, MISSION_ACTIVE_LIMITS, type MissionViewState } from '@/lib/missionStatus';

const AREA_OPTIONS = [
  { value: 'all', label: 'Todas' },
  ...AREA_IDS.map(area => ({ value: area, label: AREA_CONFIG[area].label })),
] as const;

const STATUS_OPTIONS: readonly { value: 'all' | MissionViewState; label: string }[] = [
  { value: 'active', label: 'Ativas' },
  { value: 'all', label: 'Todas' },
  { value: 'completed', label: 'Concluídas' },
  { value: 'failed', label: 'Fracassadas' },
];

export default function Missions() {
  const [searchParams, setSearchParams] = useSearchParams();
  const area = AREA_IDS.find(value => value === searchParams.get('area'));
  const [status, setStatus] = useState<(typeof STATUS_OPTIONS)[number]['value']>('active');
  const { missions, createMission, editMission, deleteMission, missionsLoading, missionsError, refreshMissions } = useGame();
  const now = new Date();
  const mainMissions = missions.filter(mission => mission.type === 'main' || !mission.type);
  const areaMissions = mainMissions
    .filter(mission => !area || mission.attribute === area)
    .map(mission => ({ mission, state: getMissionState(mission, now) }));
  const visibleMissions = status === 'all' ? areaMissions : areaMissions.filter(item => item.state === status);
  const counts = { all: areaMissions.length, active: 0, completed: 0, failed: 0 };
  for (const { state } of areaMissions) counts[state]++;
  const showCounts = !missionsLoading && (!missionsError || missions.length > 0);

  const activeByDifficulty: Record<number, number> = {};
  for (const mission of missions) {
    if (isMissionActive(mission, now)) {
      activeByDifficulty[mission.difficulty] = (activeByDifficulty[mission.difficulty] ?? 0) + 1;
    }
  }

  const list = (
    <ul className="space-y-3" aria-label="Lista de missões">
      {visibleMissions.map(({ mission, state }) => (
        <MissionListRow key={mission.id} mission={mission} state={state} onEdit={editMission} onDelete={deleteMission} />
      ))}
    </ul>
  );
  const hasMissions = mainMissions.length > 0;

  function clearFilters() {
    setStatus('all');
    if (area) {
      setSearchParams(previous => {
        const next = new URLSearchParams(previous);
        next.delete('area');
        return next;
      });
    }
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6 pb-16 md:pb-0">
        <PageHeader
          title="Missões"
          actions={
            <CreateMissionDialog
              key={area ?? 'all'}
              defaultAttribute={area}
              onCreate={createMission}
              customTrigger={
                <Button type="button" size="lg" className="fixed inset-x-4 bottom-16 z-40 mb-[env(safe-area-inset-bottom)] md:static md:mb-0 md:h-11">
                  <Plus aria-hidden="true" /> Criar missão
                </Button>
              }
            />
          }
        />

        <ResponsiveDialog
          title="Limites de missões"
          description="O limite de missões ativas vale para todas as áreas."
          trigger={
            <Button type="button" variant="outline" disabled={missionsLoading || (!!missionsError && missions.length === 0)}>
              <Info aria-hidden="true" /> Ver limites de missões
            </Button>
          }
        >
          <ul className="space-y-3">
            {MISSION_DIFFICULTIES.map(({ level, description }) => {
              const used = activeByDifficulty[level] ?? 0;
              const limit = MISSION_ACTIVE_LIMITS[level];
              return (
                <li key={level} className="flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-1">
                    <DifficultyPips level={level} />
                    <p className="text-sm text-muted-foreground">{description}</p>
                  </div>
                  <p className="text-sm font-semibold tabular-nums">
                    {limit === null ? `${used} · sem limite` : `${used} / ${limit}`}
                  </p>
                </li>
              );
            })}
          </ul>
        </ResponsiveDialog>

        <Tabs value={status} onValueChange={value => {
          const option = STATUS_OPTIONS.find(item => item.value === value);
          if (option) setStatus(option.value);
        }} className="space-y-3">
          <TabsList aria-label="Situação das missões" className="grid h-auto w-full grid-cols-4 gap-1 rounded-lg">
            {STATUS_OPTIONS.map(({ value, label }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="min-h-11 min-w-0 flex-col gap-1 whitespace-normal rounded-lg px-1 py-2 text-xs hover:text-foreground data-[state=active]:bg-card data-[state=active]:shadow-none motion-reduce:transition-none sm:flex-row sm:gap-2 sm:text-sm"
              >
                <span>{label}</span>
                {showCounts && <Badge className="bg-background py-0 tabular-nums">{counts[value]}</Badge>}
              </TabsTrigger>
            ))}
          </TabsList>
          <FilterChips
            label="Filtrar missões por área"
            options={AREA_OPTIONS}
            value={[area ?? 'all']}
            onChange={selection => {
              const selected = selection.at(-1);
              setSearchParams(previous => {
                const next = new URLSearchParams(previous);
                if (selected && selected !== 'all') next.set('area', selected);
                else next.delete('area');
                return next;
              });
            }}
          />

          {STATUS_OPTIONS.map(({ value }) => (
            <TabsContent key={value} value={value}>
              {value === status && (missionsError ? (
                <PageState state="error" title="Não foi possível carregar as missões"
                  onRetry={() => void refreshMissions()}>
                  {visibleMissions.length > 0 && list}
                </PageState>
              ) : missionsLoading ? (
                <PageState state="loading" label="Carregando missões" />
              ) : visibleMissions.length === 0 ? (
                <PageState
                  state="empty"
                  title={hasMissions ? 'Nenhuma missão neste recorte' : 'Você ainda não tem missões'}
                  description={hasMissions ? 'Troque os filtros para ver outras missões.' : 'Use “Criar missão” para definir seu primeiro objetivo.'}
                  action={hasMissions ? <Button type="button" variant="outline" onClick={clearFilters}>Ver todas as missões</Button> : undefined}
                />
              ) : (
                <PageState state="content">{list}</PageState>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </MainLayout>
  );
}
