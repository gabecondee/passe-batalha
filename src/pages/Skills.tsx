import { useState } from 'react';
import { ChartNoAxesCombined, HelpCircle, Lightbulb } from 'lucide-react';
import { SkillsRadar } from '@/components/dashboard/SkillsRadar';
import { FilterChips } from '@/components/layout/FilterChips';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { AddSkillDialog } from '@/components/skills/AddSkillDialog';
import { SkillList } from '@/components/skills/SkillList';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useGame } from '@/contexts/GameContext';
import { AREA_CONFIG, AREA_IDS } from '@/lib/areaConfig';
import type { AttributeType } from '@/types/game';

const areaOptions = [
  { value: 'all', label: 'Todas' },
  ...AREA_IDS.map(area => ({ value: area, label: AREA_CONFIG[area].label })),
] satisfies { value: AttributeType | 'all'; label: string }[];

const areaDescriptions: Record<AttributeType, string> = {
  physical: 'Fortaleça seu corpo e melhore seu desempenho.',
  mental: 'Desenvolva sua mente e amplie seu conhecimento.',
  spiritual: 'Aprofunde sua fé e fortaleça seu propósito.',
  professional: 'Desenvolva sua carreira e aumente sua produtividade.',
  financial: 'Organize suas finanças e construa riqueza.',
};

export default function Skills() {
  const { skills, attributes, addSkill, deleteSkill } = useGame();
  const [area, setArea] = useState<AttributeType | 'all'>('all');
  const activeArea = area === 'all' ? undefined : area;
  const visibleSkills = activeArea ? skills.filter(skill => skill.attribute === activeArea) : skills;

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6 pb-16 md:pb-0">
        <PageHeader
          title="Habilidades"
          description="Desenvolva suas habilidades ao cumprir missões ou crie suas próprias habilidades."
          actions={<AddSkillDialog key={area} initialArea={activeArea} onAddSkill={addSkill} />}
        />

        <ResponsiveDialog
          title="Progresso por área"
          closeLabel="Voltar à lista"
          trigger={
            <Button type="button" variant="outline">
              <ChartNoAxesCombined aria-hidden="true" />
              Ver progresso por área
            </Button>
          }
        >
          <SkillsRadar attributes={attributes} />
        </ResponsiveDialog>

        <div className="space-y-3">
          <FilterChips
            label="Filtrar habilidades por área"
            options={areaOptions}
            value={[area]}
            onChange={selection => setArea(selection.at(-1) ?? 'all')}
          />
          {activeArea && <p className="text-sm text-muted-foreground">{areaDescriptions[activeArea]}</p>}
          <SkillList
            skills={visibleSkills}
            areaLabel={activeArea && AREA_CONFIG[activeArea].label}
            onDeleteSkill={deleteSkill}
          />
        </div>

        <Card className="flex items-center gap-3">
          <Lightbulb aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
          <p className="flex-1 text-sm text-muted-foreground">Use as habilidades para escolher o que desenvolver em cada área.</p>
          <ResponsiveDialog
            title="Como funcionam as habilidades?"
            trigger={
              <Button type="button" variant="ghost" size="icon" className="shrink-0" aria-label="Abrir ajuda sobre habilidades">
                <HelpCircle aria-hidden="true" />
              </Button>
            }
          >
            <div className="space-y-3 text-sm">
              <p>Suas habilidades evoluem automaticamente com as missões, os hábitos e as ações que você realiza no aplicativo.</p>
              <p>Você pode criar habilidades personalizadas em cada área. Os pontos vêm das suas atividades e não podem ser alterados manualmente.</p>
              <p>Conclua missões na área correspondente para desenvolver suas habilidades.</p>
            </div>
          </ResponsiveDialog>
        </Card>
      </div>
    </MainLayout>
  );
}
