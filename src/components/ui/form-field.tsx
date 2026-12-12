import { CircleAlert } from 'lucide-react';
import { useId, type ReactNode } from 'react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface FieldControlProps {
  id: string;
  'aria-labelledby': string;
  'aria-describedby'?: string;
  'aria-invalid'?: true;
}

interface FormFieldProps {
  id?: string;
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  inline?: boolean;
  children: (props: FieldControlProps) => ReactNode;
}

export function FormField({ id, label, hint, error, optional, inline, children }: FormFieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const labelId = `${controlId}-label`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;

  return (
    <div className={inline ? 'flex flex-wrap items-center gap-x-3 gap-y-1' : 'space-y-2'}>
      <Label id={labelId} htmlFor={controlId} className={cn(inline && 'min-h-11 min-w-0 flex-1 cursor-pointer content-center leading-normal')}>
        {label}{optional && <span className="text-muted-foreground"> (opcional)</span>}
      </Label>
      {children({
        id: controlId,
        'aria-labelledby': labelId,
        'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
        'aria-invalid': error ? true : undefined,
      })}
      {hint && <p id={hintId} className={cn('text-sm text-muted-foreground', inline && 'basis-full')}>{hint}</p>}
      {error && <p id={errorId} className={cn('flex items-start gap-2 text-sm text-destructive', inline && 'basis-full')}>
        <CircleAlert aria-hidden="true" className="size-4 shrink-0" />{error}
      </p>}
    </div>
  );
}
