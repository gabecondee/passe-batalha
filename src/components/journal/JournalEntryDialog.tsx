import { useEffect, useId, useState, type FormEvent } from 'react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { countWords, JOURNAL_CATEGORIES, type JournalCategory, type JournalEntry } from '@/hooks/useJournal';

interface JournalEntryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: { title: string; category: JournalCategory; content: string; date: string }) => void;
  onCloseAutoFocus: (event: Event) => void;
  entry?: JournalEntry | null;
}

const categories = Object.values(JOURNAL_CATEGORIES);

export function JournalEntryDialog({ open, onOpenChange, onSave, onCloseAutoFocus, entry }: JournalEntryDialogProps) {
  const formId = useId();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<JournalCategory>('reflexao');
  const [content, setContent] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setTitle(entry?.title ?? '');
      setCategory(entry?.category ?? 'reflexao');
      setContent(entry?.content ?? '');
      setDate(entry?.date ?? format(new Date(), 'yyyy-MM-dd'));
      setSubmitted(false);
    }
  }, [open, entry]);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (!title.trim() || !content.trim()) return;
    onSave({ title: title.trim(), category, content, date });
    onOpenChange(false);
    toast.success(entry ? 'Registro atualizado' : 'Registro salvo');
  }

  const words = countWords(content);

  return (
    <ResponsiveDialog
      title={entry ? 'Editar registro' : 'Novo registro'}
      open={open}
      onOpenChange={onOpenChange}
      onCloseAutoFocus={onCloseAutoFocus}
      closeLabel="Cancelar"
      scrollBody
      actions={<Button type="submit" form={formId}>Salvar registro</Button>}
    >
      <form id={formId} onSubmit={handleSave} noValidate className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <FormField label="Título" error={submitted && !title.trim() ? 'Dê um título ao registro.' : undefined}>
            {(control) => <Input {...control} required value={title} onChange={(event) => setTitle(event.target.value)} maxLength={120} />}
          </FormField>

          <FormField label="Categoria">
            {(control) => (
              <Select value={category} onValueChange={(value) => {
                const selected = categories.find((item) => item.id === value);
                if (selected) setCategory(selected.id);
              }}>
                <SelectTrigger {...control}><SelectValue placeholder="Selecione a categoria" /></SelectTrigger>
                <SelectContent>
                  {categories.map((item) => <SelectItem key={item.id} value={item.id}>{item.label}</SelectItem>)}
                </SelectContent>
              </Select>
            )}
          </FormField>
        </div>

        <FormField
          label="Texto"
          hint={words > 0 ? `${words.toLocaleString('pt-BR')} ${words === 1 ? 'palavra' : 'palavras'}` : undefined}
          error={submitted && !content.trim() ? 'Escreva algum conteúdo.' : undefined}
        >
          {(control) => <Textarea {...control} required rows={6} value={content} onChange={(event) => setContent(event.target.value)} />}
        </FormField>

        <FormField label="Data">
          {(control) => <Input {...control} type="date" value={date} onChange={(event) => setDate(event.target.value)} />}
        </FormField>
      </form>
    </ResponsiveDialog>
  );
}
