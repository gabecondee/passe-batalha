import { Link } from 'react-router-dom';
import { CharacterCard } from '@/components/dashboard/CharacterCard';
import { AreaIcon } from '@/components/game/AreaIcon';
import { StatTile } from '@/components/game/StatTile';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageSection } from '@/components/layout/PageSection';
import { PageState } from '@/components/layout/PageState';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useGame } from '@/contexts/GameContext';

const formatNumber = new Intl.NumberFormat('pt-BR');

function calculateAge(birthDateStr?: string) {
  if (!birthDateStr) return null;
  const cleanDate = birthDateStr.slice(0, 10);
  const today = new Date();
  const birth = new Date(cleanDate + 'T00:00:00');
  if (isNaN(birth.getTime())) return null;
  let age = today.getFullYear() - birth.getFullYear();
  const monthDifference = today.getMonth() - birth.getMonth();
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birth.getDate())) age--;
  return age >= 0 ? age : null;
}

export default function Profile() {
  const { user, attributes, missions, skills, missionsLoading, missionsError, refreshMissions } = useGame();

  const completedMissions = missions.filter(mission => mission.status === 'completed').length;
  const unlockedSkills = skills.filter(skill => skill.unlocked).length;
  const missionCount = <StatTile label="Missões concluídas" value={completedMissions} compact />;

  const age = calculateAge(user.birthDate);
  const genderLabel = user.gender === 'male' ? 'Masculino' : user.gender === 'female' ? 'Feminino' : user.gender === 'other' ? 'Outro' : 'Não informado';
  const bioStats = [
    { label: 'Sexo', value: genderLabel },
    { label: 'Idade', value: age !== null ? `${formatNumber.format(age)} anos` : 'Não informada' },
    { label: 'Peso', value: user.weight ? `${formatNumber.format(user.weight)} kg` : 'Não informado' },
    { label: 'Altura', value: user.height ? `${formatNumber.format(user.height)} cm` : 'Não informada' },
  ];

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6 pb-16 md:pb-0">
        <div data-tour-id="tour-profile-header">
          <PageHeader
            title="Perfil"
            actions={
              <Button asChild size="lg" className="fixed inset-x-4 bottom-20 z-40 mb-[env(safe-area-inset-bottom)] md:static md:mb-0 md:h-11">
                <Link to="/settings/profile">Editar perfil</Link>
              </Button>
            }
          />
        </div>

        <CharacterCard user={user} />

        <div className="grid gap-3 sm:grid-cols-2" data-tour-id="tour-profile-stats">
          <div>
            {missionsError ? (
              <PageState state="error" title="Não foi possível atualizar as missões" onRetry={() => void refreshMissions()}>
                {missions.length > 0 && missionCount}
              </PageState>
            ) : missionsLoading ? (
              <PageState state="loading" label="Carregando missões concluídas" />
            ) : (
              <PageState state="content">{missionCount}</PageState>
            )}
          </div>
          <StatTile label="Habilidades desbloqueadas" value={unlockedSkills} compact />
        </div>

        <PageSection title="Dados pessoais">
          <Card>
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {bioStats.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-semibold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </PageSection>

        <PageSection title="Atributos" description="O total de XP inclui a avaliação inicial.">
          {attributes.length === 0 ? (
            <PageState state="empty" title="Nenhum atributo disponível" />
          ) : (
            <PageState state="content">
              <Card>
                <ul className="space-y-4">
                  {attributes.map(attribute => {
                    const progress = attribute.xpToNextLevel > 0
                      ? Math.min(100, (attribute.currentXP / attribute.xpToNextLevel) * 100)
                      : 100;
                    return (
                      <li key={attribute.type} className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <AreaIcon area={attribute.type} decorative />
                            <span className="font-semibold">{attribute.name}</span>
                          </div>
                          <span className="text-sm text-muted-foreground">Nível {formatNumber.format(attribute.level)}</span>
                        </div>
                        <Progress aria-label={`Progresso de ${attribute.name}`} value={progress} />
                        <p className="text-sm text-muted-foreground tabular-nums">{formatNumber.format(attribute.xp)} XP de atributos</p>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </PageState>
          )}
        </PageSection>
      </div>
    </MainLayout>
  );
}
