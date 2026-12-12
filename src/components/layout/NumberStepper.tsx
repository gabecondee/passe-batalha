import { Minus, Plus } from 'lucide-react';
import { useId } from 'react';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface NumberStepperBaseProps {
  min: number;
  step?: number;
  label: string;
  disabled?: boolean;
}

type NumberStepperProps = NumberStepperBaseProps & (
  | {
    editable?: false;
    value: number;
    onChange: (value: number) => void;
    max: number;
    unit?: string;
  }
  | {
    editable: true;
    value: string;
    onChange: (value: string) => void;
    max?: number;
    inputStep: number;
    parseAdjustmentValue: (value: string) => number;
    formatAdjustmentValue?: (value: number) => string;
  }
);

export function NumberStepper(props: NumberStepperProps) {
  const { min, max = Infinity, step = 1, label, disabled } = props;
  const labelId = useId();
  const amount = Number.isFinite(step) && step > 0 ? step : 1;
  const editable = 'inputStep' in props;
  const value = editable ? props.parseAdjustmentValue(props.value) || 0 : props.value;

  function adjust(direction: -1 | 1) {
    const next = value + direction * amount;
    const bounded = Math.min(max, Math.max(min, editable ? next : Number(next.toPrecision(15))));
    if (editable) {
      props.onChange(props.formatAdjustmentValue?.(bounded) ?? String(bounded));
    } else {
      props.onChange(bounded);
    }
  }

  const decrease = (
    <Button type="button" variant={editable ? 'outline' : 'ghost'} size="icon" className={editable ? 'shrink-0' : undefined}
      aria-label={`Diminuir ${label}`} disabled={disabled || (!editable && value <= min)} onClick={() => adjust(-1)}>
      <Minus aria-hidden="true" />
    </Button>
  );
  const increase = (
    <Button type="button" variant={editable ? 'outline' : 'ghost'} size="icon" className={editable ? 'shrink-0' : undefined}
      aria-label={`Aumentar ${label}`} disabled={disabled || value >= max} onClick={() => adjust(1)}>
      <Plus aria-hidden="true" />
    </Button>
  );

  if (editable) {
    return (
      <FormField label={label} optional>
        {field => (
          <div className="flex items-center gap-2">
            {decrease}
            <Input
              {...field}
              type="number"
              step={props.inputStep}
              disabled={disabled}
              value={props.value}
              onChange={event => props.onChange(event.target.value)}
              className="number-stepper-input min-w-0 flex-1 text-center tabular-nums"
            />
            {increase}
          </div>
        )}
      </FormField>
    );
  }

  return (
    <div role="group" aria-labelledby={labelId} className="space-y-2">
      <Label asChild><span id={labelId}>{label}</span></Label>
      <div className="inline-flex items-center gap-2 rounded-lg border border-input p-1">
        {decrease}
        <output aria-live="polite" className="min-w-12 px-2 text-center text-base font-semibold tabular-nums">
          {value.toLocaleString('pt-BR')}{props.unit && ` ${props.unit}`}
        </output>
        {increase}
      </div>
    </div>
  );
}
