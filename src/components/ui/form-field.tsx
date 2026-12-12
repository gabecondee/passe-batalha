import { CircleAlert } from 'lucide-react';
import { useId, type ReactNode } from 'react';
import { Label } from '@/components/ui/label';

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
  children: (props: FieldControlProps) => ReactNode;
}

export function FormField({ id, label, hint, error, optional, children }: FormFieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const labelId = `${controlId}-label`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;

  return (
    <div className="space-y-2">
      <Label id={labelId} htmlFor={controlId}>{label}{optional && <span className="text-muted-foreground"> (opcional)</span>}</Label>
      {children({
        id: controlId,
        'aria-labelledby': labelId,
        'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
        'aria-invalid': error ? true : undefined,
      })}
      {hint && <p id={hintId} className="text-sm text-muted-foreground">{hint}</p>}
      {error && <p id={errorId} className="flex items-start gap-2 text-sm text-destructive">
        <CircleAlert aria-hidden="true" className="size-4 shrink-0" />{error}
      </p>}
    </div>
  );
}
