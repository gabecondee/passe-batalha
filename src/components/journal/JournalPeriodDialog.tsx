import { useState, type FormEvent } from 'react';
import { parseISO } from 'date-fns';
import { Check } from 'lucide-react';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface JournalDateRange {
  start: string;
  end: string;
}

interface JournalPeriodDialogProps {
  active: boolean;
  range: JournalDateRange;
  onApply: (range: JournalDateRange) => void;
}

const formId = 'journal-period-form';

export function JournalPeriodDialog({ active, range, onApply }: JournalPeriodDialogProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(range);
  const [submitted, setSubmitted] = useState(false);

  const invalidOrder = Boolean(draft.start && draft.end && parseISO(draft.start) > parseISO(draft.end));
  const startError = submitted && !draft.start ? 'Informe a data de início.' : undefined;
  const endError = !submitted ? undefined : !draft.end
    ? 'Informe a data de fim.'
    : invalidOrder ? 'A data de fim deve ser igual ou posterior à de início.' : undefined;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!draft.start || !draft.end || invalidOrder) return;
    onApply(draft);
    setOpen(false);
  }

  return (
    <ResponsiveDialog
      title="Período personalizado"
      trigger={(
        <Button
          type="button"
          variant="outline"
          className={cn('rounded-full', active && 'bg-primary/10 text-foreground hover:bg-primary/20')}
          aria-label="Personalizar período"
          aria-pressed={active}
        >
          {active && <Check aria-hidden="true" />} Personalizar
        </Button>
      )}
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) {
          setDraft(range);
          setSubmitted(false);
        }
        setOpen(nextOpen);
      }}
      closeLabel="Cancelar"
      scrollBody
      actions={<Button type="submit" form={formId}>Aplicar período</Button>}
    >
      <form id={formId} onSubmit={submit} noValidate className="grid gap-4 md:grid-cols-2">
        <FormField label="Data inicial" error={startError}>
          {(control) => <Input {...control} type="date" required value={draft.start} onChange={(event) => setDraft({ ...draft, start: event.target.value })} />}
        </FormField>
        <FormField label="Data final" error={endError}>
          {(control) => <Input {...control} type="date" required value={draft.end} onChange={(event) => setDraft({ ...draft, end: event.target.value })} />}
        </FormField>
      </form>
    </ResponsiveDialog>
  );
}
