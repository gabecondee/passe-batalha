import { useEffect, useId, useRef, useState, type ComponentProps, type FormEvent, type ReactElement } from 'react';
import { format, parseISO } from 'date-fns';
import { CalendarDays, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { AGENDA_CATEGORIES, type AgendaCategory, type AgendaCategoryMeta, type AgendaEvent, type AgendaRecurrence } from '@/types/agenda';

export interface AgendaEventInput {
  name: string;
  category: AgendaCategory;
  date: string;
  time?: string;
  description?: string;
  recurrence: AgendaRecurrence;
  syncWithGoogle?: boolean;
}

interface AddEventDialogProps {
  onCreate: (data: AgendaEventInput) => void | Promise<void>;
  onUpdate?: (id: string, data: AgendaEventInput) => void | Promise<void>;
  onDelete?: (id: string) => void | Promise<void>;
  categories?: AgendaCategoryMeta[];
  editing?: AgendaEvent | null;
  trigger?: ReactElement;
  defaultDate?: Date;
  googleConnected?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onCloseAutoFocus?: ComponentProps<typeof ResponsiveDialog>['onCloseAutoFocus'];
}

const recurrences = [
  { value: 'none', label: 'Não repetir' },
  { value: 'daily', label: 'Diário' },
  { value: 'weekly', label: 'Semanal' },
  { value: 'monthly', label: 'Mensal' },
] as const;

function eventDraft(editing: AgendaEvent | null | undefined, defaultDate: Date | undefined, googleConnected: boolean) {
  return {
    name: editing?.name ?? '',
    category: editing?.category ?? 'personal' as const,
    date: editing?.date ?? format(defaultDate ?? new Date(), 'yyyy-MM-dd'),
    time: editing?.time?.slice(0, 5) ?? '',
    description: editing?.description ?? '',
    recurrence: editing?.recurrence ?? 'none' as const,
    syncWithGoogle: editing ? Boolean(editing.googleCalendarId) : googleConnected,
  };
}

export function AddEventDialog({
  onCreate, onUpdate, onDelete, categories = Object.values(AGENDA_CATEGORIES), editing, trigger,
  defaultDate, googleConnected = false, open: controlledOpen, onOpenChange, onCloseAutoFocus,
}: AddEventDialogProps) {
  const formId = useId();
  const deleteTrigger = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const [draft, setDraft] = useState(() => eventDraft(editing, defaultDate, googleConnected));
  const [validation, setValidation] = useState(false);
  const [error, setError] = useState<string>();
  const [pending, setPending] = useState<'save' | 'delete'>();
  const nameError = validation && !draft.name.trim() ? 'Informe o nome do evento.' : undefined;
  const dateError = validation && !draft.date ? 'Selecione uma data.' : undefined;

  useEffect(() => {
    const opened = open && !wasOpen.current;
    wasOpen.current = open;
    if (!open) return;

    if (opened || editing) {
      setDraft(eventDraft(editing, defaultDate, googleConnected));
      setValidation(false);
      setError(undefined);
    } else {
      setDraft(previous => ({
        ...previous,
        date: defaultDate ? format(defaultDate, 'yyyy-MM-dd') : previous.date,
        syncWithGoogle: googleConnected,
      }));
    }
  }, [open, editing, defaultDate, googleConnected]);

  function setOpen(value: boolean) {
    if (controlledOpen === undefined) setInternalOpen(value);
    onOpenChange?.(value);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setValidation(true);
    if (!draft.name.trim() || !draft.date) return;

    setPending('save');
    setError(undefined);
    try {
      const payload: AgendaEventInput = {
        ...draft,
        name: draft.name.trim(),
        time: draft.time || undefined,
        description: draft.description.trim() || undefined,
        syncWithGoogle: googleConnected && draft.syncWithGoogle,
      };
      if (editing && onUpdate) {
        await onUpdate(editing.id, payload);
        toast.success('Evento atualizado.');
      } else {
        await onCreate(payload);
        toast.success('Evento criado.');
      }
      setOpen(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível salvar o evento. Tente novamente.');
    } finally {
      setPending(undefined);
    }
  }

  async function handleDelete() {
    if (!editing || !onDelete || pending) return;

    setPending('delete');
    setError(undefined);
    try {
      await onDelete(editing.id);
      toast.success('Evento excluído.');
      setOpen(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Não foi possível excluir o evento. Tente novamente.');
    } finally {
      setPending(undefined);
    }
  }

  const currentYear = new Date().getFullYear();
  return (
    <ResponsiveDialog
      title={editing ? 'Editar evento' : 'Criar evento'}
      description="Informe os dados do compromisso."
      open={open}
      onOpenChange={setOpen}
      onCloseAutoFocus={onCloseAutoFocus}
      trigger={trigger ?? (controlledOpen === undefined ? (
        <Button type="button"><Plus aria-hidden="true" /> Criar evento</Button>
      ) : undefined)}
      closeLabel="Cancelar"
      closeDisabled={!!pending}
      scrollBody
      feedback={error && <p role="alert" className="w-full text-sm text-destructive">{error}</p>}
      actions={
        <>
          {editing && onDelete && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button ref={deleteTrigger} type="button" variant="outline" className="text-destructive" loading={pending === 'delete'} disabled={!!pending}>
                  <Trash2 aria-hidden="true" /> Excluir evento
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent
                className="shadow-overlay data-[state=closed]:hidden motion-reduce:animate-none"
                onCloseAutoFocus={event => {
                  const target = deleteTrigger.current;
                  event.preventDefault();
                  if (target?.isConnected && !target.disabled) target.focus();
                }}
              >
                <AlertDialogHeader>
                  <AlertDialogTitle>Excluir evento?</AlertDialogTitle>
                  <AlertDialogDescription>O evento “{editing.name}” será excluído da sua agenda.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancelar</AlertDialogCancel>
                  <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={() => void handleDelete()}>
                    Excluir
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
          <Button type="submit" form={formId} loading={pending === 'save'} disabled={!!pending}>
            {editing ? 'Salvar alterações' : 'Criar evento'}
          </Button>
        </>
      }
    >
      <form id={formId} className="space-y-4" onSubmit={handleSave} noValidate>
        <FormField label="Nome do evento" error={nameError}>
          {props => <Input {...props} required value={draft.name} placeholder="Ex.: Consulta"
            onChange={event => setDraft(previous => ({ ...previous, name: event.target.value }))} />}
        </FormField>

        <FormField label="Categoria">
          {props => (
            <Select value={draft.category} onValueChange={value => {
              const category = categories.find(option => option.id === value);
              if (category) setDraft(previous => ({ ...previous, category: category.id }));
            }}>
              <SelectTrigger {...props}><SelectValue /></SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category.id} value={category.id}>
                    <span aria-hidden="true" className="mr-2">{category.icon}</span>{category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </FormField>

        <div className="grid gap-3 md:grid-cols-2">
          <FormField label="Data" error={dateError}>
            {props => (
              <Popover>
                <PopoverTrigger asChild>
                  <Button {...props} type="button" variant="outline" className="w-full justify-start">
                    <CalendarDays aria-hidden="true" /> {draft.date ? format(parseISO(draft.date), 'dd/MM/yyyy') : 'Selecionar data'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 shadow-overlay data-[state=closed]:hidden motion-reduce:animate-none" align="start">
                  <Calendar
                    mode="single"
                    captionLayout="dropdown-buttons"
                    fromYear={currentYear - 5}
                    toYear={currentYear + 10}
                    selected={draft.date ? parseISO(draft.date) : undefined}
                    defaultMonth={draft.date ? parseISO(draft.date) : undefined}
                    onSelect={date => date && setDraft(previous => ({ ...previous, date: format(date, 'yyyy-MM-dd') }))}
                    touchTargets
                    className="p-2"
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            )}
          </FormField>
          <FormField label="Horário" optional>
            {props => <Input {...props} type="time" step={60} value={draft.time}
              onChange={event => setDraft(previous => ({ ...previous, time: event.target.value }))} />}
          </FormField>
        </div>

        <FormField label="Recorrência">
          {props => (
            <Select value={draft.recurrence} onValueChange={value => {
              const recurrence = recurrences.find(option => option.value === value);
              if (recurrence) setDraft(previous => ({ ...previous, recurrence: recurrence.value }));
            }}>
              <SelectTrigger {...props}><SelectValue /></SelectTrigger>
              <SelectContent>
                {recurrences.map(option => <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>)}
              </SelectContent>
            </Select>
          )}
        </FormField>

        <FormField label="Descrição" optional>
          {props => <Textarea {...props} rows={3} className="resize-none" value={draft.description}
            onChange={event => setDraft(previous => ({ ...previous, description: event.target.value }))} />}
        </FormField>

        {googleConnected && !editing && (
          <FormField label="Adicionar também ao Google Agenda" inline>
            {props => (
              <Switch {...props} checked={draft.syncWithGoogle}
                onCheckedChange={checked => setDraft(previous => ({ ...previous, syncWithGoogle: checked }))} />
            )}
          </FormField>
        )}
      </form>
    </ResponsiveDialog>
  );
}
