import { Minus, Plus } from 'lucide-react';
import { useId } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

interface NumberStepperProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  label: string;
  disabled?: boolean;
}

export function NumberStepper({ value, onChange, min, max, step = 1, unit, label, disabled }: NumberStepperProps) {
  const labelId = useId();
  const amount = Number.isFinite(step) && step > 0 ? step : 1;

  function adjust(direction: -1 | 1) {
    const next = Number((value + direction * amount).toPrecision(15));
    onChange(Math.min(max, Math.max(min, next)));
  }

  return (
    <div role="group" aria-labelledby={labelId} className="space-y-2">
      <Label asChild><span id={labelId}>{label}</span></Label>
      <div className="inline-flex items-center gap-2 rounded-lg border border-input p-1">
        <Button type="button" variant="ghost" size="icon" aria-label={`Diminuir ${label}`} disabled={disabled || value <= min} onClick={() => adjust(-1)}>
          <Minus aria-hidden="true" />
        </Button>
        <output aria-live="polite" className="min-w-12 px-2 text-center text-base font-semibold tabular-nums">
          {value.toLocaleString('pt-BR')}{unit && ` ${unit}`}
        </output>
        <Button type="button" variant="ghost" size="icon" aria-label={`Aumentar ${label}`} disabled={disabled || value >= max} onClick={() => adjust(1)}>
          <Plus aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
