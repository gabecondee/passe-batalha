import { useRef, type ReactNode } from 'react';
import { ChevronDown, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MISSION_STEP_LABEL_LIMIT, MISSION_STEP_LIMIT } from '@/services/missionPersistence';

export interface MissionStep {
  id: number;
  label: string;
}

interface MissionStepFieldsProps {
  steps: MissionStep[];
  editing: boolean;
  onChange: (steps: MissionStep[]) => void;
  newStep: () => MissionStep;
  children?: ReactNode;
}

export function MissionStepFields({ steps, editing, onChange, newStep, children }: MissionStepFieldsProps) {
  const pendingFocus = useRef<number>();
  const stepCount = steps.filter(step => step.label.trim()).length;

  return (
    <details className="group">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        <ChevronDown aria-hidden="true" className="size-4 shrink-0 motion-safe:transition-transform group-open:rotate-180" />
        {editing ? 'Etapas do dia' : 'Horário e etapas do dia'}
        <span className="text-xs text-muted-foreground">{stepCount ? `(${stepCount})` : '(opcional)'}</span>
      </summary>
      <div className="space-y-3 pt-2">
        {children}
        {editing && <p className="text-sm text-muted-foreground">As alterações nas etapas valem a partir do próximo dia programado.</p>}
        <div role="group" aria-label="Etapas do dia" className="space-y-2">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center gap-2">
              <Input aria-label={`Etapa ${index + 1}`} placeholder="Ex.: Revisar 10 palavras"
                maxLength={MISSION_STEP_LABEL_LIMIT} value={step.label} className="min-w-0"
                ref={input => {
                  if (!input || pendingFocus.current !== step.id) return;
                  pendingFocus.current = undefined;
                  input.scrollIntoView?.({ block: 'nearest' });
                  if (!window.matchMedia('(pointer: coarse)').matches) input.focus({ preventScroll: true });
                }}
                onChange={event => onChange(steps.map(item => item.id === step.id ? { ...item, label: event.target.value } : item))}
              />
              <Button type="button" variant="ghost" size="icon" className="shrink-0"
                aria-label={`Remover etapa ${index + 1}`} onClick={() => onChange(steps.filter(item => item.id !== step.id))}>
                <X aria-hidden="true" />
              </Button>
            </div>
          ))}
          <Button type="button" variant="outline" className="w-full" disabled={steps.length >= MISSION_STEP_LIMIT}
            onClick={() => {
              const step = newStep();
              pendingFocus.current = step.id;
              onChange([...steps, step]);
            }}>
            <Plus aria-hidden="true" /> Adicionar etapa
          </Button>
          {steps.length >= MISSION_STEP_LIMIT && <p className="text-sm text-muted-foreground">Limite de {MISSION_STEP_LIMIT} etapas atingido.</p>}
        </div>
      </div>
    </details>
  );
}
