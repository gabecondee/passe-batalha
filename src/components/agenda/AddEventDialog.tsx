import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

import { Plus, Trash2, CalendarIcon } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { AgendaCategory, AgendaEvent, AgendaRecurrence } from '@/types/agenda';
import { useAgenda } from '@/hooks/useAgenda';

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
  editing?: AgendaEvent | null;
  trigger?: React.ReactNode;
  defaultDate?: Date;
  googleConnected?: boolean;
  /** Controlled open state (optional). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function AddEventDialog({
  onCreate,
  onUpdate,
  onDelete,
  editing,
  trigger,
  defaultDate,
  googleConnected = false,
  open: controlledOpen,
  onOpenChange,
}: AddEventDialogProps) {
  const { categoriesList } = useAgenda();
  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);
  const open = isControlled ? controlledOpen! : internalOpen;
  const setOpen = (v: boolean) => {
    if (!isControlled) setInternalOpen(v);
    onOpenChange?.(v);
  };

  const isEditing = Boolean(editing);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<AgendaCategory>('personal');
  const [date, setDate] = useState(format(defaultDate ?? new Date(), 'yyyy-MM-dd'));
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');
  const [recurrence, setRecurrence] = useState<AgendaRecurrence>('none');
  const [syncWithGoogle, setSyncWithGoogle] = useState(false);
  const [saving, setSaving] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [dialogElement, setDialogElement] = useState<HTMLDivElement | null>(null);
  const attachDialog = useCallback((element: HTMLDivElement | null) => {
    dialogRef.current = element;
    setDialogElement(element);
  }, []);

  useLayoutEffect(() => {
    const viewport = window.visualViewport;
    if (!open || !viewport || !dialogElement) return;
    const fitViewport = () => {
      dialogElement.style.setProperty('--event-viewport-height', `${viewport.height}px`);
      dialogElement.style.setProperty('--event-viewport-top', `${viewport.offsetTop}px`);
    };
    fitViewport();
    viewport.addEventListener('resize', fitViewport);
    viewport.addEventListener('scroll', fitViewport);
    return () => {
      viewport.removeEventListener('resize', fitViewport);
      viewport.removeEventListener('scroll', fitViewport);
    };
  }, [dialogElement, open]);

  // Hydrate fields when opening for edit, or reset defaults when creating.
  useEffect(() => {
    if (!open) return;
    if (editing) {
      setName(editing.name);
      setCategory(editing.category);
      setDate(editing.date);
      setTime(editing.time ? editing.time.slice(0, 5) : '');
      setDescription(editing.description ?? '');
      setRecurrence(editing.recurrence);
      setSyncWithGoogle(Boolean(editing.googleCalendarId));
    } else if (defaultDate) {
      setDate(format(defaultDate, 'yyyy-MM-dd'));
      setSyncWithGoogle(googleConnected);
    } else {
      setSyncWithGoogle(googleConnected);
    }
  }, [open, editing, defaultDate, googleConnected]);

  const reset = () => {
    setName('');
    setCategory('personal');
    setDate(format(defaultDate ?? new Date(), 'yyyy-MM-dd'));
    setTime('');
    setDescription('');
    setRecurrence('none');
    setSyncWithGoogle(googleConnected);
  };

  const handleSave = async () => {
    if (!name.trim()) {
      toast.error('Dê um nome ao evento.');
      return;
    }
    if (!date) {
      toast.error('Selecione uma data.');
      return;
    }
    setSaving(true);
    try {
      const payload: AgendaEventInput = {
        name: name.trim(),
        category,
        date,
        time: time || undefined,
        description: description.trim() || undefined,
        recurrence,
        syncWithGoogle: googleConnected && syncWithGoogle,
      };
      if (isEditing && editing && onUpdate) {
        await onUpdate(editing.id, payload);
        toast.success('✅ Evento atualizado!');
      } else {
        await onCreate(payload);
        toast.success('📅 Evento adicionado à sua agenda!');
      }
      reset();
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao salvar evento');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!editing || !onDelete) return;
    try {
      await onDelete(editing.id);
      toast.success('Evento excluído com sucesso');
      reset();
      setOpen(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Erro ao excluir');
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) reset(); }}>
      {trigger !== undefined || !isControlled ? (
        <DialogTrigger asChild>
          {trigger ?? (
            <Button className="rounded-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-wider">
              <Plus className="mr-1 h-4 w-4" /> Adicionar
            </Button>
          )}
        </DialogTrigger>
      ) : null}
      <DialogContent ref={attachDialog}
        className="!grid left-3 right-3 top-[calc(var(--event-viewport-top,0px)_+_var(--event-viewport-height,100dvh)/2)] mx-auto w-auto max-w-lg max-h-[calc(var(--event-viewport-height,100dvh)_-_1.5rem)] translate-x-0 grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden rounded-xl bg-card p-0 transition-none data-[state=open]:animate-none data-[state=closed]:animate-none"
        onOpenAutoFocus={(event) => {
          if (window.matchMedia('(pointer: coarse)').matches) {
            event.preventDefault();
            dialogRef.current?.focus();
          }
        }}>
        <DialogHeader className="shrink-0 px-4 pb-3 pt-4 text-left sm:px-5">
          <DialogTitle className="pr-8 text-lg font-medium text-foreground/85">
            {isEditing ? 'Editar evento' : 'Criar evento'}
          </DialogTitle>
          <DialogDescription className="sr-only">Informe os dados do compromisso.</DialogDescription>
        </DialogHeader>
        <div className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto] overflow-hidden">
          <div className="min-h-0 space-y-4 overflow-y-auto overscroll-contain px-4 pb-4 sm:px-5">
          <div className="space-y-2">
            <Label className="block text-sm font-normal text-muted-foreground" htmlFor="evt-name">Nome do evento</Label>
            <Input id="evt-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex: Treino de peito" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="evt-category" className="block text-sm font-normal text-muted-foreground">Categoria</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as AgendaCategory)}>
              <SelectTrigger id="evt-category"><SelectValue /></SelectTrigger>
              <SelectContent>
                {categoriesList.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    <span className="mr-2">{c.icon}</span>{c.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
            <div className="min-w-0 space-y-2 flex flex-col">
              <Label className="block text-sm font-normal text-muted-foreground" htmlFor="evt-date">Data</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="evt-date"
                    type="button"
                    variant="outline"
                    className={cn(
                      "w-full justify-start px-2 text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(parseISO(date), "dd/MM/yyyy", { locale: ptBR }) : <span>Selecione</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0 z-[100]" align="start">
                  <Calendar
                    mode="single"
                    captionLayout="dropdown-buttons"
                    fromYear={new Date().getFullYear() - 5}
                    toYear={new Date().getFullYear() + 10}
                    selected={date ? parseISO(date) : undefined}
                    onSelect={(d) => d && setDate(format(d, 'yyyy-MM-dd'))}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label className="block text-sm font-normal text-muted-foreground" htmlFor="evt-time">Horário</Label>
              <Input id="evt-time" type="time" step={60} className="min-w-0 px-2 [color-scheme:dark]" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="evt-recurrence" className="block text-sm font-normal text-muted-foreground">Recorrência</Label>
            <Select value={recurrence} onValueChange={(v) => setRecurrence(v as AgendaRecurrence)}>
              <SelectTrigger id="evt-recurrence"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Não repetir</SelectItem>
                <SelectItem value="daily">Diário</SelectItem>
                <SelectItem value="weekly">Semanal</SelectItem>
                <SelectItem value="monthly">Mensal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="block text-sm font-normal text-muted-foreground" htmlFor="evt-desc">Descrição (opcional)</Label>
            <Textarea id="evt-desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="resize-none" />
          </div>

          {googleConnected && !isEditing && (
            <label className="flex items-center gap-2 rounded-md border border-border/60 bg-background/60 px-3 py-2 text-sm">
              <Checkbox
                checked={syncWithGoogle}
                onCheckedChange={(checked) => setSyncWithGoogle(checked === true)}
              />
              <span>Adicionar também ao Google Agenda</span>
            </label>
          )}

          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-border/60 px-4 py-3 sm:px-5">
          <Button
            onClick={handleSave}
            disabled={saving}
            className="ml-auto"
          >
            {saving ? 'Salvando…' : isEditing ? 'Salvar alterações' : 'Criar evento'}
          </Button>

          {isEditing && onDelete && (
            <Button
              onClick={handleDelete}
              variant="outline"
              className="border-destructive/60 text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="mr-2 h-4 w-4" /> Excluir evento
            </Button>
          )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
