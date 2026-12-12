import { useEffect, useId, useState, type ComponentProps } from 'react';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';

interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onSave: (name: string, time: string) => void;
  initialName?: string;
  initialTime?: string;
  onCloseAutoFocus?: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

const suggestions = ['Café da manhã', 'Almoço', 'Jantar', 'Pré-treino', 'Pós-treino', 'Lanche'];

export function MealDialog({ open, onOpenChange, onSave, initialName, initialTime, onCloseAutoFocus }: Props) {
  const [name, setName] = useState(initialName ?? '');
  const [time, setTime] = useState(initialTime ?? '08:00');

  useEffect(() => {
    if (open) {
      setName(initialName ?? '');
      setTime(initialTime ?? '08:00');
    }
  }, [open, initialName, initialTime]);

  const submit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSave(trimmed, time);
    onOpenChange(false);
  };

  const formId = useId();
  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={onCloseAutoFocus}
      title={initialName ? 'Editar refeição' : 'Nova refeição'}
      closeLabel="Cancelar"
      scrollBody
      actions={
        <Button type="submit" form={formId} disabled={!name.trim()}>
          {initialName ? 'Salvar alterações' : 'Criar refeição'}
        </Button>
      }
    >
      <form id={formId} className="space-y-4" onSubmit={event => {
        event.preventDefault();
        submit();
      }}>
        <FormField label="Nome da refeição">
          {field => <Input {...field} value={name} onChange={event => setName(event.target.value)} placeholder="Ex.: Café da manhã" />}
        </FormField>
        <div className="flex flex-wrap gap-2">
          {suggestions.map(suggestion => (
            <Button key={suggestion} type="button" variant="outline" onClick={() => setName(suggestion)}>
              {suggestion}
            </Button>
          ))}
        </div>
        <FormField label="Horário">
          {field => <Input {...field} type="time" value={time} onChange={event => setTime(event.target.value)} />}
        </FormField>
      </form>
    </ResponsiveDialog>
  );
}
