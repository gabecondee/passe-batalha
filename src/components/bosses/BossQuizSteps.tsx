import { useEffect, useRef } from 'react';
import { Hourglass, LoaderCircle } from 'lucide-react';
import { AreaIcon } from '@/components/game/AreaIcon';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { AREA_CONFIG } from '@/lib/areaConfig';
import type { AttributeArea } from '@/types/boss';
import { STEPS, type QuizOption } from './boss-quiz-data';

const AREAS = [
  { id: 'spiritual', key: 'Espiritual', hint: 'Valores, vício pessoal, pornografia, despropósito' },
  { id: 'mental', key: 'Mental', hint: 'Redes sociais, ansiedade, distrações, falta de foco' },
  { id: 'professional', key: 'Profissional', hint: 'Procrastinação, metas não cumpridas, carreira' },
  { id: 'physical', key: 'Físico', hint: 'Sedentarismo, má alimentação, falta de sono, álcool' },
  { id: 'financial', key: 'Financeiro', hint: 'Compras impulsivas, dívidas, falta de controle financeiro' },
] as const;

interface Props {
  step: number;
  totalSteps: number;
  problem: string;
  onProblemChange: (problem: string) => void;
  onProblemSubmit: () => void;
  onAreaSelect: (area: AttributeArea) => void;
  onOption: (score: QuizOption['score']) => void;
  loading: boolean;
}

export function BossQuizSteps({
  step, totalSteps, problem, onProblemChange, onProblemSubmit, onAreaSelect, onOption, loading,
}: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const previousStep = useRef(step);
  const question = STEPS[step - 2];

  useEffect(() => {
    if (loading || step > 0) heading.current?.focus();
    else if (previousStep.current !== step) input.current?.focus();
    previousStep.current = step;
  }, [step, loading]);

  if (loading) {
    return (
      <div className="space-y-2 py-6">
        <h3 ref={heading} tabIndex={-1} className="flex items-center gap-2 text-base font-bold">
          <LoaderCircle aria-hidden="true" className="size-5 shrink-0 animate-spin motion-reduce:hidden" />
          <Hourglass aria-hidden="true" className="hidden size-5 shrink-0 motion-reduce:block" />
          Gerando chefão
        </h3>
        <p role="status" className="text-sm text-muted-foreground">Preparando sua batalha de 30 dias.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <p className="text-sm tabular-nums text-muted-foreground">Etapa {step + 1} de {totalSteps}</p>
        <Progress aria-label="Progresso do questionário" value={step + 1} max={totalSteps} />
      </div>
      {step === 0 ? (
        <form id="boss-quiz-problem" onSubmit={event => {
          event.preventDefault();
          onProblemSubmit();
        }}>
          <FormField
            label="Qual problema seu chefão vai representar?"
            hint="Por exemplo, procrastinação, redes sociais, ansiedade ou açúcar."
          >
            {field => (
              <Input {...field} ref={input} maxLength={80} value={problem} onChange={event => onProblemChange(event.target.value)} />
            )}
          </FormField>
        </form>
      ) : step === 1 ? (
        <div className="space-y-2">
          <h3 ref={heading} tabIndex={-1} className="text-base font-bold">Escolha a área do chefão</h3>
          <p className="text-sm text-muted-foreground">Você ganha XP nesta área ao vencer e perde XP se for derrotado.</p>
          {AREAS.map(({ id, key, hint }) => (
            <Button key={key} type="button" variant="outline" className="h-auto min-h-11 w-full justify-start whitespace-normal py-2 text-left"
              onClick={() => onAreaSelect(key)}>
              <AreaIcon area={id} decorative />
              <span>
                <span className="block font-semibold">{AREA_CONFIG[id].label}</span>
                <span className="block text-sm text-muted-foreground">{hint}</span>
              </span>
            </Button>
          ))}
        </div>
      ) : question && (
        <div className="space-y-2">
          <h3 ref={heading} tabIndex={-1} className="text-base font-bold">{question.question}</h3>
          {question.options.map(option => (
            <Button key={option.label} type="button" variant="outline" className="w-full justify-start"
              onClick={() => onOption(option.score)}>
              {option.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
