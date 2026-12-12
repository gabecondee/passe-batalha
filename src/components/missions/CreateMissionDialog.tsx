import { useEffect, useId, useLayoutEffect, useRef, useState, type FormEvent, type ReactElement } from 'react';
import { addDays } from 'date-fns';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { FormField } from '@/components/ui/form-field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useGame } from '@/contexts/GameContext';
import { AREA_CONFIG, AREA_IDS } from '@/lib/areaConfig';
import { MISSION_DIFFICULTIES } from '@/lib/missionDifficultyConfig';
import { computeTotalReward } from '@/lib/missionRewards';
import { isMissionActive, MISSION_ACTIVE_LIMITS } from '@/lib/missionStatus';
import { loadEditableMissionSteps, type CreateMissionData, type EditMissionData } from '@/services/missionPersistence';
import { MissionScheduleFields } from './MissionScheduleFields';
import { MissionStepFields, type MissionStep } from './MissionStepFields';
import { registerMissionSaveFeedback } from './mission-save-feedback';
import type { AttributeType, Mission, WeekDay } from '@/types/game';

type CreateMissionDialogProps = {
  defaultAttribute?: AttributeType;
  customTrigger?: ReactElement;
} & (
  | { onCreate: (data: CreateMissionData) => void | Promise<boolean>; edit?: never }
  | { onCreate?: never; edit: { mission: Mission; onSave: (original: Mission, data: EditMissionData) => Promise<boolean> } }
);

const DIFFICULTIES = [...MISSION_DIFFICULTIES].reverse();

interface MissionForm {
  attribute?: AttributeType;
  objective: string;
  dailyAction: string;
  dailySteps: MissionStep[];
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

export function CreateMissionDialog({ onCreate, edit, defaultAttribute, customTrigger }: CreateMissionDialogProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ ...INITIAL_FORM, attribute: defaultAttribute });
  const original = useRef<Mission>();
  const [originalSteps, setOriginalSteps] = useState<string[]>();
  const [stepsError, setStepsError] = useState(false);
  const [stepsRetry, setStepsRetry] = useState(0);
  const submitLock = useRef(false);
  const nextStepId = useRef(0);
  const saveFeedback = useRef<HTMLDivElement>(null);
  const { missions, missionsLoading, missionsError, missionMutationPending, refreshMissions } = useGame();
  const editId = edit?.mission.id;

  useLayoutEffect(() => {
    if (submitting && saveFeedback.current) {
      return registerMissionSaveFeedback(saveFeedback.current, editId);
    }
  }, [submitting, editId]);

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

  const now = new Date();
  const firstDeadline = addDays(now, 1);
  firstDeadline.setHours(0, 0, 0, 0);
  const limit = MISSION_ACTIVE_LIMITS[form.difficulty];
  const activeCount = missions.filter(mission => mission.difficulty === form.difficulty && isMissionActive(mission, now)).length;
  const limitReached = limit !== null && activeCount >= limit;
  const hasSchedule = !!form.deadline && form.weekDays.length > 0;
  const totalReward = hasSchedule ? computeTotalReward(form.difficulty, now, form.deadline, form.weekDays) : null;
  const scheduleEmpty = totalReward === 0;
  const dailyActionRequired = !edit || !!original.current?.dailyAction;
  const editActive = !edit || isMissionActive(edit.mission, now);
  const blockingReasons: [boolean, string][] = [
    [!!missionsError, 'Não foi possível atualizar as missões.'],
    [missionsLoading, 'Aguarde o carregamento das missões.'],
    [missionMutationPending, 'Aguarde a confirmação da operação em andamento.'],
    [!editActive, 'Apenas missões ativas podem ser editadas.'],
    [!!edit && !originalSteps, stepsError ? 'Recarregue as etapas para salvar.' : 'Aguarde o carregamento das etapas.'],
    [!edit && !form.attribute, 'Selecione uma área.'],
    [!form.objective.trim(), 'Informe o objetivo.'],
    [dailyActionRequired && !form.dailyAction.trim(), 'Informe a ação diária.'],
    [!edit && form.weekDays.length === 0, 'Selecione ao menos um dia da semana.'],
    [!edit && !form.deadline, 'Selecione um prazo.'],
    [!edit && scheduleEmpty, 'Revise os dias da semana e o prazo.'],
    [!edit && limitReached, 'Selecione uma dificuldade com vagas disponíveis.'],
  ];
  const blockingReason = blockingReasons.find(([blocked]) => blocked)?.[1];
  const canSubmit = !blockingReason;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current || !canSubmit) return;
    const { attribute } = form;
    if (!edit && !attribute) return;

    submitLock.current = true;
    setSubmitting(true);
    try {
      const confirmed = edit ? original.current && await edit.onSave(original.current, {
        objective: form.objective, dailyAction: form.dailyAction, dailyTime: form.dailyTime,
        steps: originalSteps && { original: originalSteps, labels: form.dailySteps.map(step => step.label.trim()).filter(Boolean) },
      }) : attribute && await onCreate?.({
        name: form.objective.trim(),
        description: form.objective.trim(),
        type: 'main',
        attribute,
        xpReward: totalReward ?? 0,
        difficulty: form.difficulty,
        dailyAction: form.dailyAction.trim(),
        dailySteps: form.dailySteps.map(step => step.label.trim()).filter(Boolean),
        dailyTime: form.dailyTime || undefined,
        weekDays: form.weekDays,
        deadline: form.deadline?.toISOString(),
      });

      if (confirmed !== false) {
        setForm({ ...INITIAL_FORM, attribute: defaultAttribute });
        setOpen(false);
      }
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  }

  const timeField = (
    <FormField label="Horário" optional>
      {control => (
        <Input {...control} type="time" step={60} value={form.dailyTime}
          onChange={event => setForm({ ...form, dailyTime: event.target.value })} />
      )}
    </FormField>
  );

  function handleOpenChange(next: boolean) {
    if (submitting) return;
    if (next && edit) {
      original.current = edit.mission;
      setOriginalSteps(undefined);
      setStepsError(false);
      setForm({
        ...INITIAL_FORM,
        attribute: edit.mission.attribute,
        objective: edit.mission.description || edit.mission.name,
        dailyAction: edit.mission.dailyAction ?? '',
        dailyTime: edit.mission.dailyTime ?? '',
      });
    }
    setOpen(next);
    if (!next) setCalendarOpen(false);
  }

  const formId = `${id}-form`;
  const title = edit ? 'Editar missão' : 'Criar missão';

  return (
    <ResponsiveDialog
      title={title}
      description={edit ? 'Atualize o objetivo, a ação diária ou o horário.' : 'Defina sua ação diária, programação e dificuldade.'}
      trigger={customTrigger ?? <Button><Plus aria-hidden="true" /> Criar missão</Button>}
      open={open}
      onOpenChange={handleOpenChange}
      closeLabel="Cancelar"
      scrollBody
      closeDisabled={submitting}
      feedback={
        <>
          <div ref={saveFeedback} className="w-full empty:hidden" />
          {!submitting && blockingReason && (
            <div className="flex w-full flex-wrap items-center justify-between gap-2">
              <p role={missionsError ? 'alert' : 'status'} className="text-sm text-muted-foreground">{blockingReason}</p>
              {missionsError && <Button type="button" variant="outline" onClick={() => void refreshMissions()}>Recarregar missões</Button>}
            </div>
          )}
        </>
      }
      actions={
        <Button type="submit" form={formId} disabled={!canSubmit || submitting}>
          {edit ? 'Salvar alterações' : 'Criar missão'}
        </Button>
      }
    >
      <form id={formId} onSubmit={handleSubmit} className="space-y-4">
        {!edit && (
          <FormField label="Área">
            {control => (
              <Select required value={form.attribute ?? ''} onValueChange={value => {
                const attribute = AREA_IDS.find(area => area === value);
                if (attribute) setForm(previous => ({ ...previous, attribute }));
              }}>
                <SelectTrigger {...control}><SelectValue placeholder="Selecione uma área" /></SelectTrigger>
                <SelectContent>
                  {AREA_IDS.map(area => <SelectItem key={area} value={area}>{AREA_CONFIG[area].label}</SelectItem>)}
                </SelectContent>
              </Select>
            )}
          </FormField>
        )}
        <FormField label="Objetivo">
          {control => (
            <Textarea {...control} rows={2} maxLength={150} required value={form.objective}
              placeholder="Ex.: Criar uma rotina de estudo"
              onChange={event => setForm({ ...form, objective: event.target.value })} className="resize-none" />
          )}
        </FormField>
        <FormField label="Ação diária" optional={!dailyActionRequired}>
          {control => (
            <Input {...control} required={dailyActionRequired}
              value={form.dailyAction} placeholder="Ex.: Estudar inglês por 30 minutos"
              onChange={event => setForm({ ...form, dailyAction: event.target.value })} />
          )}
        </FormField>
        {!edit && (
          <MissionScheduleFields
            weekDays={form.weekDays}
            deadline={form.deadline}
            firstDeadline={firstDeadline}
            currentYear={now.getFullYear()}
            calendarOpen={calendarOpen}
            scheduleEmpty={scheduleEmpty}
            onWeekDaysChange={weekDays => setForm(previous => ({ ...previous, weekDays }))}
            onDeadlineChange={deadline => setForm(previous => ({ ...previous, deadline }))}
            onCalendarOpenChange={setCalendarOpen}
          />
        )}
        {!edit && (
          <>
            <FormField
              label="Dificuldade"
              hint={`Missões ativas: ${limit === null ? `${activeCount} · sem limite` : `${activeCount}/${limit}`}`}
              error={limitReached ? 'Limite atingido' : undefined}
            >
              {control => (
                <Select value={String(form.difficulty)} onValueChange={value => setForm(previous => ({ ...previous, difficulty: Number(value) }))}>
                  <SelectTrigger {...control}><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {DIFFICULTIES.map(option => <SelectItem key={option.level} value={String(option.level)}>{option.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              )}
            </FormField>
            <p aria-live="polite" className="text-sm text-muted-foreground">
              <span className="font-semibold tabular-nums text-foreground">{totalReward ?? '—'} XP</span> previstos
            </p>
          </>
        )}
        {edit && timeField}
        {edit && !originalSteps ? (
          stepsError ? (
            <div role="alert" className="space-y-2">
              <p className="text-sm text-destructive">Não foi possível carregar as etapas.</p>
              <Button type="button" variant="outline" onClick={() => {
                setStepsError(false);
                setStepsRetry(previous => previous + 1);
              }}>Recarregar etapas</Button>
            </div>
          ) : <p role="status" className="text-sm text-muted-foreground">Carregando etapas…</p>
        ) : (
          <MissionStepFields
            editing={!!edit}
            steps={form.dailySteps}
            onChange={dailySteps => setForm(previous => ({ ...previous, dailySteps }))}
            newStep={() => ({ id: ++nextStepId.current, label: '' })}
          >
            {!edit && timeField}
          </MissionStepFields>
        )}
      </form>
    </ResponsiveDialog>
  );
}
