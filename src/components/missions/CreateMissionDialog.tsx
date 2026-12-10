import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { addDays, format } from 'date-fns';
import { CalendarIcon, ChevronDown, Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useGame } from '@/contexts/GameContext';
import { computeTotalReward } from '@/lib/missionRewards';
import { isMissionActive, MISSION_ACTIVE_LIMITS } from '@/lib/missionStatus';
import { cn } from '@/lib/utils';
import { loadEditableMissionSteps, MISSION_STEP_LABEL_LIMIT, MISSION_STEP_LIMIT, type CreateMissionData, type EditMissionData } from '@/services/missionPersistence';
import type { AttributeType, Mission, WeekDay } from '@/types/game';

type CreateMissionDialogProps = {
  defaultAttribute?: AttributeType;
  customTrigger?: ReactNode;
} & (
  | { onCreate: (data: CreateMissionData) => void | Promise<boolean>; edit?: never }
  | { onCreate?: never; edit: { mission: Mission; onSave: (original: Mission, data: EditMissionData) => Promise<boolean> } }
);

const DIFFICULTIES = [
  { level: 1, label: 'Muito fácil' },
  { level: 2, label: 'Fácil' },
  { level: 3, label: 'Média' },
  { level: 4, label: 'Difícil' },
  { level: 5, label: 'Insana' },
];

const WEEK_DAYS: { value: WeekDay; label: string; name: string }[] = [
  { value: 'dom', label: 'Dom', name: 'Domingo' },
  { value: 'seg', label: 'Seg', name: 'Segunda-feira' },
  { value: 'ter', label: 'Ter', name: 'Terça-feira' },
  { value: 'qua', label: 'Qua', name: 'Quarta-feira' },
  { value: 'qui', label: 'Qui', name: 'Quinta-feira' },
  { value: 'sex', label: 'Sex', name: 'Sexta-feira' },
  { value: 'sab', label: 'Sáb', name: 'Sábado' },
];

interface MissionForm {
  objective: string;
  dailyAction: string;
  dailySteps: { id: number; label: string }[];
  dailyTime: string;
  weekDays: WeekDay[];
  deadline?: Date;
  difficulty: number;
}

const INITIAL_FORM: MissionForm = {
  objective: '',
  dailyAction: '',
  dailySteps: [],
  dailyTime: '',
  weekDays: [],
  difficulty: 3,
};

const fieldLabel = 'block text-sm font-normal text-muted-foreground';

export function CreateMissionDialog({ onCreate, edit, defaultAttribute, customTrigger }: CreateMissionDialogProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const original = useRef<Mission>();
  const [originalSteps, setOriginalSteps] = useState<string[]>();
  const [stepsError, setStepsError] = useState(false);
  const [stepsRetry, setStepsRetry] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [dialogElement, setDialogElement] = useState<HTMLDivElement | null>(null);
  const attachDialog = useCallback((element: HTMLDivElement | null) => {
    dialogRef.current = element;
    setDialogElement(element);
  }, []);
  const submitLock = useRef(false);
  const nextStepId = useRef(0);
  const pendingStepFocus = useRef<number>();
  const stepsListRef = useRef<HTMLDivElement>(null);
  const { missions, missionsLoading, missionsError, missionMutationPending } = useGame();
  const editId = edit?.mission.id;

  useEffect(() => {
    if (!open || !editId) return;
    const controller = new AbortController();
    void loadEditableMissionSteps(editId, controller.signal).then(labels => {
      if (controller.signal.aborted) return;
      const dailySteps = labels.map(label => ({ id: ++nextStepId.current, label }));
      setOriginalSteps(labels);
      setForm(previous => ({ ...previous, dailySteps }));
    }).catch(() => {
      if (!controller.signal.aborted) setStepsError(true);
    });
    return () => controller.abort();
  }, [editId, open, stepsRetry]);

  useLayoutEffect(() => {
    const viewport = window.visualViewport;
    const dialog = dialogElement;
    if (!open || !viewport || !dialog) return;

    const fitVisibleViewport = () => {
      dialog.style.setProperty('--mission-viewport-height', `${viewport.height}px`);
      dialog.style.setProperty('--mission-viewport-top', `${viewport.offsetTop}px`);
    };

    fitVisibleViewport();
    viewport.addEventListener('resize', fitVisibleViewport);
    viewport.addEventListener('scroll', fitVisibleViewport);
    return () => {
      viewport.removeEventListener('resize', fitVisibleViewport);
      viewport.removeEventListener('scroll', fitVisibleViewport);
    };
  }, [dialogElement, open]);

  const now = new Date();
  const firstDeadline = addDays(now, 1);
  firstDeadline.setHours(0, 0, 0, 0);
  const limit = MISSION_ACTIVE_LIMITS[form.difficulty];
  const activeCount = missions.filter(mission => mission.difficulty === form.difficulty && isMissionActive(mission, now)).length;
  const limitReached = limit !== null && activeCount >= limit;
  const hasSchedule = !!form.deadline && form.weekDays.length > 0;
  const totalReward = hasSchedule ? computeTotalReward(form.difficulty, now, form.deadline, form.weekDays) : null;
  const scheduleEmpty = totalReward === 0;
  const validFields = edit
    ? !!originalSteps && isMissionActive(edit.mission, now) && (!original.current?.dailyAction || !!form.dailyAction.trim())
    : !!form.dailyAction.trim() && hasSchedule && !scheduleEmpty && !limitReached;
  const canSubmit = !!form.objective.trim() && validFields && !missionsLoading && !missionsError && !missionMutationPending;
  const stepCount = form.dailySteps.filter(step => step.label.trim()).length;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current || !canSubmit) return;

    submitLock.current = true;
    setSubmitting(true);
    try {
      const confirmed = edit && original.current ? await edit.onSave(original.current, {
        objective: form.objective, dailyAction: form.dailyAction, dailyTime: form.dailyTime,
        steps: originalSteps && { original: originalSteps, labels: form.dailySteps.map(step => step.label.trim()).filter(Boolean) },
      }) : await onCreate?.({
        name: form.objective.trim(),
        description: form.objective.trim(),
        type: 'main',
        attribute: defaultAttribute || 'physical',
        xpReward: totalReward ?? 0,
        difficulty: form.difficulty,
        dailyAction: form.dailyAction.trim(),
        dailySteps: form.dailySteps.map(step => step.label.trim()).filter(Boolean),
        dailyTime: form.dailyTime || undefined,
        weekDays: form.weekDays,
        deadline: form.deadline?.toISOString(),
      });

      if (confirmed !== false) {
        setForm(INITIAL_FORM);
        setOpen(false);
      }
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  }

  const timeField = (
    <div className="min-w-0 space-y-2">
      <Label htmlFor={`${id}-time`} className={fieldLabel}>Horário <span className="text-xs">(opcional)</span></Label>
      <Input id={`${id}-time`} type="time" step={60} value={form.dailyTime}
        onChange={event => setForm({ ...form, dailyTime: event.target.value })}
        className="min-w-0 px-2 [color-scheme:dark]" />
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={next => {
      if (submitting) return;
      if (next && edit) {
        original.current = edit.mission;
        setOriginalSteps(undefined);
        setStepsError(false);
        setForm({
          ...INITIAL_FORM,
          objective: edit.mission.description || edit.mission.name,
          dailyAction: edit.mission.dailyAction ?? '',
          dailyTime: edit.mission.dailyTime ?? '',
        });
      }
      setOpen(next);
      if (!next) setCalendarOpen(false);
    }}>
      <DialogTrigger asChild>
        {customTrigger ?? <Button><Plus aria-hidden="true" /> Criar Nova Missão</Button>}
      </DialogTrigger>
      <DialogContent ref={attachDialog}
        className="!grid left-3 right-3 top-[calc(var(--mission-viewport-top,0px)_+_var(--mission-viewport-height,100dvh)/2)] mx-auto w-auto max-w-lg max-h-[calc(var(--mission-viewport-height,100dvh)_-_1.5rem)] translate-x-0 grid-rows-[auto_minmax(0,1fr)] gap-0 overflow-hidden rounded-xl bg-card p-0 transition-none data-[state=open]:animate-none data-[state=closed]:animate-none"
        onOpenAutoFocus={event => {
          if (window.matchMedia('(pointer: coarse)').matches) {
            event.preventDefault();
            dialogRef.current?.focus();
          }
        }}>
        <DialogHeader className="shrink-0 px-4 pb-3 pt-4 text-left sm:px-5">
          <DialogTitle className="pr-8 text-lg font-medium text-foreground/85">{edit ? 'Editar missão' : 'Criar missão'}</DialogTitle>
          <DialogDescription className="sr-only">{edit ? 'Atualize o objetivo, a ação diária ou o horário.' : 'Defina sua ação diária, programação e dificuldade.'}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid min-h-0 grid-rows-[minmax(0,1fr)_auto] overflow-hidden">
          <div className="min-h-0 space-y-4 overflow-y-auto overscroll-contain px-4 pb-4 sm:px-5">
            <div className="space-y-2">
              <Label htmlFor={`${id}-objective`} className={fieldLabel}>Objetivo</Label>
              <Textarea id={`${id}-objective`} rows={2} maxLength={150} required value={form.objective}
                placeholder="Ex.: Criar uma rotina de estudo"
                onChange={event => setForm({ ...form, objective: event.target.value })} className="resize-none" />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${id}-action`} className={fieldLabel}>Ação diária</Label>
              <Input id={`${id}-action`} required={!edit || !!original.current?.dailyAction} value={form.dailyAction} placeholder="Ex.: Estudar inglês por 30 minutos"
                onChange={event => setForm({ ...form, dailyAction: event.target.value })} />
              {edit && !originalSteps ? (stepsError ? (
                <p role="alert" className="text-xs text-destructive">
                  Não foi possível carregar as etapas. <button type="button" className="underline" onClick={() => {
                    setStepsError(false);
                    setStepsRetry(previous => previous + 1);
                  }}>Tentar novamente</button>
                </p>
              ) : <p role="status" className="text-xs text-muted-foreground">Carregando etapas…</p>) : <details className="group">
                <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-sm text-sm text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                  <ChevronDown aria-hidden="true" className="size-4 shrink-0 transition-transform group-open:rotate-180" />
                  Etapas do dia
                  <span className="text-xs">{stepCount ? `(${stepCount})` : '(opcional)'}</span>
                </summary>
                <div className="space-y-2 pt-1">
                  {edit && <p className="text-xs text-muted-foreground">As alterações nas etapas valem a partir do próximo dia programado.</p>}
                  {form.dailySteps.length > 0 && <div ref={stepsListRef} role="group" aria-label="Lista de etapas do dia"
                    className="max-h-[min(8rem,28dvh)] space-y-2 overflow-y-auto p-1">
                    {form.dailySteps.map((step, index) => (
                      <div key={step.id} className="flex items-center gap-2">
                        <Input aria-label={`Etapa ${index + 1}`} placeholder="Ex.: Revisar 10 palavras"
                          maxLength={MISSION_STEP_LABEL_LIMIT} value={step.label} className="min-w-0"
                          ref={input => {
                            if (!input || pendingStepFocus.current !== step.id) return;
                            pendingStepFocus.current = undefined;
                            const list = stepsListRef.current;
                            if (list) list.scrollTop = list.scrollHeight;
                            if (!window.matchMedia('(pointer: coarse)').matches) input.focus({ preventScroll: true });
                          }}
                          onChange={event => {
                            const label = event.target.value;
                            setForm(previous => ({ ...previous, dailySteps: previous.dailySteps.map(item => item.id === step.id ? { ...item, label } : item) }));
                          }} />
                        <Button type="button" variant="ghost" size="icon" className="shrink-0 text-muted-foreground"
                          aria-label={`Remover etapa ${index + 1}`}
                          onClick={() => setForm(previous => ({ ...previous, dailySteps: previous.dailySteps.filter(item => item.id !== step.id) }))}>
                          <X aria-hidden="true" />
                        </Button>
                      </div>
                    ))}
                  </div>}
                  <Button type="button" variant="outline" size="sm" className="w-full" disabled={form.dailySteps.length >= MISSION_STEP_LIMIT}
                    onClick={() => {
                      const step = { id: ++nextStepId.current, label: '' };
                      pendingStepFocus.current = step.id;
                      setForm(previous => ({ ...previous, dailySteps: [...previous.dailySteps, step] }));
                    }}>
                    <Plus aria-hidden="true" /> Adicionar etapa
                  </Button>
                </div>
              </details>}
            </div>

            {edit ? timeField : <>
              <fieldset className="min-w-0 space-y-3 border-t border-border/60 pt-2">
                <legend className="pr-2 text-sm font-medium text-muted-foreground">Programação</legend>
                <div className="space-y-2">
                  <p id={`${id}-days`} className={fieldLabel}>Dias da semana</p>
                  <div role="group" aria-labelledby={`${id}-days`} className="grid grid-cols-4 gap-1.5 min-[360px]:grid-cols-7">
                    {WEEK_DAYS.map(day => {
                      const active = form.weekDays.includes(day.value);
                      return (
                        <button key={day.value} type="button" aria-label={day.name} aria-pressed={active}
                          onClick={() => setForm(previous => ({
                            ...previous,
                            weekDays: previous.weekDays.includes(day.value)
                              ? previous.weekDays.filter(value => value !== day.value)
                              : [...previous.weekDays, day.value],
                          }))}
                          className={cn('h-11 rounded-md border text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                            active ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border bg-background text-muted-foreground hover:text-foreground')}>
                          {day.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-3 min-[360px]:grid-cols-2">
                  <div className="min-w-0 space-y-2">
                    <Label htmlFor={`${id}-deadline`} className={fieldLabel}>Prazo</Label>
                    <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                      <PopoverTrigger asChild>
                        <Button id={`${id}-deadline`} type="button" variant="outline"
                          className={cn('w-full justify-start px-2 font-normal', !form.deadline && 'text-muted-foreground')}>
                          <CalendarIcon aria-hidden="true" />
                          {form.deadline ? format(form.deadline, 'dd/MM/yyyy') : 'Selecionar'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" captionLayout="dropdown-buttons" fromYear={now.getFullYear()} toYear={now.getFullYear() + 10}
                          selected={form.deadline} disabled={{ before: firstDeadline }} initialFocus
                          className="p-3 pointer-events-auto"
                          onSelect={deadline => {
                            if (!deadline) return;
                            setForm(previous => ({ ...previous, deadline }));
                            setCalendarOpen(false);
                          }} />
                      </PopoverContent>
                    </Popover>
                  </div>
                  {timeField}
                </div>
                {scheduleEmpty && <p role="alert" className="text-xs text-destructive">Nenhum dos dias selecionados ocorre até o prazo.</p>}
              </fieldset>

              <div className="space-y-2">
                <Label htmlFor={`${id}-difficulty`} className={fieldLabel}>Dificuldade</Label>
                <Select value={String(form.difficulty)} onValueChange={value => setForm(previous => ({ ...previous, difficulty: Number(value) }))}>
                  <SelectTrigger id={`${id}-difficulty`} aria-describedby={`${id}-mission-limit`}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {DIFFICULTIES.map(option => <SelectItem key={option.level} value={String(option.level)}>{option.label}</SelectItem>)}
                  </SelectContent>
                </Select>
                <p id={`${id}-mission-limit`} aria-live="polite"
                  className={cn('text-xs leading-4', limitReached ? 'text-destructive' : 'text-muted-foreground')}>
                  Missões ativas: {limit === null ? `${activeCount} · sem limite` : `${activeCount}/${limit}`}
                  {limitReached && ' · limite atingido'}
                </p>
              </div>
            </>}
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border/60 px-4 py-3 sm:px-5">
            {!edit && <p aria-live="polite" className="text-xs text-muted-foreground">
              <span className="font-medium tabular-nums text-foreground">{totalReward ?? '—'} XP</span> previstos
            </p>}
            <Button type="submit" className={edit ? 'ml-auto' : undefined} disabled={!canSubmit || submitting}>
              {submitting ? 'Salvando…' : edit ? 'Salvar alterações' : 'Criar Missão'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
