import { useState, useEffect, useRef, type ReactElement } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { useBoss } from '@/contexts/BossContext';
import { supabase } from '@/integrations/supabase/client';
import { uploadBossPortraitToSupabase } from '@/lib/bossImageStorage';
import type { Boss, BossDifficulty, AttributeArea } from '@/types/boss';
import { BossQuizSteps } from './BossQuizSteps';
import { generatedBoss, isRecord, STEPS, type GeneratedBoss } from './boss-quiz-data';

interface Props {
  trigger: ReactElement;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BossQuizDialog({ trigger, open, onOpenChange }: Props) {
  const navigate = useNavigate();
  const { addBoss, startBattle, hasActiveBattle } = useBoss();
  const [step, setStep] = useState(0); // 0 = problem, 1 = area selection, 2..5 = quiz questions
  const [problem, setProblem] = useState('');
  const [selectedArea, setSelectedArea] = useState<AttributeArea | null>(null);
  const [scores, setScores] = useState<Record<string, 1 | 2 | 3 | 4>>({});
  const [loading, setLoading] = useState(false);
  const isCancelledRef = useRef(false);

  const cancelGeneration = () => {
    isCancelledRef.current = true;
    setLoading(false);
    setStep(0);
    setProblem('');
    setScores({});
  };


  useEffect(() => {
    if (!open) {
      setStep(0);
      setProblem('');
      setSelectedArea(null);
      setScores({});
      setLoading(false);
    }
  }, [open]);

  const totalSteps = STEPS.length + 2; // problem + area + 4 quiz steps

  const handleProblemSubmit = () => {
    if (!problem.trim()) {
      toast.error('Descreva o vício ou problema.');
      return;
    }
    if (hasActiveBattle()) {
      toast.error('Você já possui um chefão em batalha. Finalize ou abandone antes de criar outro.');
      return;
    }
    setStep(1); // Advance to area selection
  };

  const handleAreaSelect = (area: AttributeArea) => {
    setSelectedArea(area);
    setStep(2); // Advance to first quiz question
  };

  const handleOption = async (score: 1 | 2 | 3 | 4) => {
    const quizIdx = step - 2;
    const currentStep = STEPS[quizIdx];
    const newScores = { ...scores, [currentStep.key]: score };
    setScores(newScores);

    if (quizIdx < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      await generateBoss(newScores);
    }
  };

  const generateBoss = async (finalScores: Record<string, 1 | 2 | 3 | 4>) => {
    if (!selectedArea) return;
    isCancelledRef.current = false;
    setLoading(true);
    try {
      const timeScore = finalScores.time || 2;
      const frequencyScore = finalScores.frequency || 2;
      const impactScore = finalScores.impact || 2;
      const attemptsScore = finalScores.attempts || 2;

      const total = timeScore + frequencyScore + impactScore + attemptsScore;

      const classify = (t: number): BossDifficulty => {
        if (t <= 5) return 'common';
        if (t <= 8) return 'uncommon';
        if (t <= 11) return 'rare';
        if (t <= 14) return 'epic';
        return 'legendary';
      };

      const difficulty = classify(total);

      const REWARDS: Record<BossDifficulty, { xp: number; penalty: number; maxFails: number }> = {
        common: { xp: 100, penalty: 50, maxFails: 10 },
        uncommon: { xp: 300, penalty: 100, maxFails: 7 },
        rare: { xp: 600, penalty: 200, maxFails: 5 },
        epic: { xp: 1100, penalty: 350, maxFails: 3 },
        legendary: { xp: 1500, penalty: 500, maxFails: 1 },
      };

      const rewards = REWARDS[difficulty];

      let aiResult: GeneratedBoss | null = null;
      let portraitUrl: string | null = null;

      // Try calling Supabase Edge Function with GPT & Image Gen
      try {
        const { data, error } = await supabase.functions.invoke<unknown>('generate-boss', {
          body: {
            problem,
            attributeArea: selectedArea,
            timeScore,
            frequencyScore,
            impactScore,
            attemptsScore,
          },
        });
        if (!error && data) {
          if (!isRecord(data)) throw new Error('Resposta de geração inválida.');
          aiResult = data.boss == null ? null : generatedBoss(data.boss);
          const portrait = data.portraitUrl || data.portraitDataUrl || null;
          if (typeof portrait === 'string') portraitUrl = portrait;
          else if (portrait == null) portraitUrl = null;
          else throw new Error('Retrato de boss inválido.');
        }
      } catch (err) {
        console.warn('Edge function invoke failed, fallback to client GPT generator', err);
        // Fallback local se a Edge function falhar totalmente
        const prompt = `${problem} ${selectedArea}`;
        
        aiResult = {
          name: `${prompt.split(' ')[0].toUpperCase()}'ZUL`,
          subtitle: `O Devorador de ${selectedArea}`,
          class: problem,
          description: `Um boss gerado como fallback local porque o servidor falhou.`,
          origin: `Nascido do erro 500.`,
          abilities: [
            { name: "Ataque Básico", description: "Causa dano." },
            { name: "Ataque Básico", description: "Causa dano." },
            { name: "Ataque Básico", description: "Causa dano." },
            { name: "Ataque Básico", description: "Causa dano." },
          ],
          weaknesses: [
            { name: "Foco", description: "Manter a atenção." },
            { name: "Foco", description: "Manter a atenção." },
            { name: "Foco", description: "Manter a atenção." },
            { name: "Foco", description: "Manter a atenção." },
          ],
          imagePrompt: "dark fantasy",
          campaign: Array.from({ length: 30 }).map((_, i) => ({
            day: i + 1,
            attackName: "Passo Inicial",
            action: "Ação de fallback"
          }))
        };
      }

      // Se a Edge Function não retornou imagem (porque DALL-E falhou e Pollinations deu 403)
      if (!portraitUrl) {
        // Usa Morth'zul como fallback oficial
        portraitUrl = '/images/bosses/boss-morthzul.jpg';
      }

      const bossId = `boss-custom-${Date.now()}`;

      // Upload imagem para Supabase Storage permanente (se necessário)
      if (isCancelledRef.current) return;
      const permanentPortraitUrl = await uploadBossPortraitToSupabase(portraitUrl, bossId);
      if (isCancelledRef.current) return;

      const capName = problem.trim().toUpperCase();
      const rawAiName = aiResult?.name || `${capName} - A Sombra de ${selectedArea}`;
      const defaultName = aiResult?.subtitle && !rawAiName.includes('-') 
        ? `${rawAiName} - ${aiResult.subtitle}` 
        : rawAiName;

      const defaultDesc = aiResult?.description || `A manifestação sombria de sua luta contra ${problem.trim()}. Ele se alimenta da sua hesitação e consome sua energia na área ${selectedArea}, aguardando o momento em que sua força de vontade fraqueja.`;
      const defaultOrigin = aiResult?.origin || `Nascido dos padrões repetitivos e gatilhos automáticos associados a ${problem.trim()}.`;

      const defaultAbilities = aiResult?.abilities || [
        { name: 'Golpe da Tentação', description: `Tenta induzir uma recaída imediata ligada a ${problem.trim()}.` },
        { name: 'Neblina Mental', description: 'Reduz a clareza sobre seus objetivos e prioridades de longo prazo.' },
        { name: 'Fadiga Ilusória', description: 'Faz você acreditar que está cansado demais para tentar.' },
        { name: 'Racionalização', description: 'Cria desculpas perfeitas para justificar a manutenção do problema.' },
      ];

      const defaultWeaknesses = aiResult?.weaknesses || [
        { name: 'Consciência Ativa', description: 'Monitorar o gatilho quebra a furtividade do chefe.' },
        { name: 'Ação Imediata em 5s', description: 'Tomar uma decisão contrária nos primeiros 5 segundos.' },
        { name: 'Substituição Comportamental', description: 'Trocar o hábito ruim por uma ação saudável anula o ataque.' },
        { name: 'Constância Inabalável', description: 'Cada dia vencido tira camadas de armadura do boss.' },
      ];

      const campaignTasks = aiResult?.campaign?.map(c => ({
        day: c.day,
        action: c.action || `${c.attackName}: Realizar a ação diária contra ${problem.trim()}`,
      })) || Array.from({ length: 30 }).map((_, i) => ({
        day: i + 1,
        action:
          i < 7 ? `Fase 1 (Consciência): Anotar gatilhos e horários em que o impulso de ${problem.trim()} surge.` :
          i < 14 ? `Fase 2 (Redução de Gatilhos): Eliminar ou afastar o principal gatilho do dia relativo a ${problem.trim()}.` :
          i < 21 ? `Fase 3 (Substituição): Aplicar a rotina de substituição assim que notar o impulso.` :
          `Fase 4 (Consolidação): Manter o controle e reforçar o comportamento vitorioso.`,
      }));

      const newBoss: Boss = {
        id: bossId,
        name: defaultName,
        subtitle: aiResult?.subtitle || '',
        class: problem.trim(),
        vice: problem.trim(),
        difficulty,
        attributeArea: selectedArea,
        defeated: false,
        xpReward: rewards.xp,
        penaltyXp: rewards.penalty,
        maxFails: rewards.maxFails,
        isSystem: false,
        portrait: permanentPortraitUrl,
        description: defaultDesc,
        origin: defaultOrigin,
        abilities: defaultAbilities,
        weaknesses: defaultWeaknesses,
        rules: {
          penaltyAreas: [selectedArea],
          penaltyPoints: rewards.penalty,
          rewardXp: rewards.xp,
          rewardAreas: [selectedArea],
          maxFails: rewards.maxFails,
        },
        durationDays: 30,
        dailyTasks: campaignTasks,
      };

      if (isCancelledRef.current) return;
      await addBoss(newBoss);
      if (isCancelledRef.current) return;

      setTimeout(() => {
        startBattle(bossId, 30);
        navigate(`/bosses/${bossId}`);
        onOpenChange(false);
      }, 400);
    } catch (e: unknown) {
      console.error(e);
      toast.error('Falha ao gerar o chefão. Tente novamente.');
      setLoading(false);
    }
  };

  return (
    <ResponsiveDialog
      title="Criar chefão"
      trigger={trigger}
      open={open}
      onOpenChange={onOpenChange}
      closeDisabled={loading}
      closeLabel="Fechar"
      scrollBody
      actions={loading ? (
        <Button type="button" variant="outline" onClick={cancelGeneration}>Cancelar geração</Button>
      ) : step === 0 ? (
        <Button type="submit" form="boss-quiz-problem" disabled={!problem.trim()}>Continuar</Button>
      ) : (
        <Button type="button" variant="outline" onClick={() => setStep(step - 1)}>Voltar</Button>
      )}
    >
      <BossQuizSteps
        step={step}
        totalSteps={totalSteps}
        problem={problem}
        onProblemChange={setProblem}
        onProblemSubmit={handleProblemSubmit}
        onAreaSelect={handleAreaSelect}
        onOption={handleOption}
        loading={loading}
      />
    </ResponsiveDialog>
  );
}
