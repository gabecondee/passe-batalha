import { AgendaEvent, AgendaCategory } from '@/types/agenda';

import { supabase } from '@/integrations/supabase/client';

export class GoogleCalendarError extends Error {
  constructor(message: string, public code?: string) { super(message); }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function errorDetails(value: unknown): { error?: string; code?: string } {
  if (!isRecord(value)) return {};
  return {
    error: typeof value.error === 'string' ? value.error : undefined,
    code: typeof value.code === 'string' ? value.code : undefined,
  };
}

async function calendarRequest(body: Record<string, unknown>): Promise<unknown> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 30_000);
  let result: Awaited<ReturnType<typeof supabase.functions.invoke>>;
  try {
    result = await supabase.functions.invoke('google-calendar', { body, signal: controller.signal });
  } catch (error) {
    if (controller.signal.aborted) throw new GoogleCalendarError('A solicitação demorou demais. Tente novamente.');
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
  const { data, error } = result;
  if (controller.signal.aborted) throw new GoogleCalendarError('A solicitação demorou demais. Tente novamente.');
  if (error) {
    let details: { error?: string; code?: string } | undefined;
    if (error.context instanceof Response) {
      const response: unknown = await error.context.clone().json().catch(() => undefined);
      details = errorDetails(response);
    }
    throw new GoogleCalendarError(details?.error || 'Não foi possível acessar o Google Agenda. Verifique sua conexão e tente novamente.', details?.code);
  }
  const details = errorDetails(data);
  if (details.error) throw new GoogleCalendarError(details.error, details.code);
  return data;
}

export async function getGoogleConnection(): Promise<{ connected: boolean; needsReconnect: boolean }> {
  const data = await calendarRequest({ action: 'status' });
  if (!isRecord(data) || typeof data.connected !== 'boolean' || typeof data.needsReconnect !== 'boolean') {
    throw new GoogleCalendarError('Resposta inválida ao consultar a conexão com o Google Agenda.');
  }
  return { connected: data.connected, needsReconnect: data.needsReconnect };
}

export async function startGoogleConnection(): Promise<{ authorizationUrl: string }> {
  const data = await calendarRequest({ action: 'connect', origin: window.location.origin });
  if (!isRecord(data) || typeof data.authorizationUrl !== 'string') {
    throw new GoogleCalendarError('Resposta inválida ao iniciar a conexão com o Google Agenda.');
  }
  return { authorizationUrl: data.authorizationUrl };
}

export async function disconnectGoogleConnection(): Promise<void> {
  await calendarRequest({ action: 'disconnect' });
}

// ---------- Category inference ----------

const CATEGORY_RULES: { cat: AgendaCategory; words: string[] }[] = [
  { cat: 'health', words: ['treino', 'academia', 'corrida', 'workout', 'gym', 'run', 'dieta', 'refeição', 'refeicao', 'almoço', 'almoco', 'jantar', 'café', 'cafe', 'meal', 'saúde', 'saude', 'médico', 'medico', 'consulta'] },
  { cat: 'work', words: ['trabalho', 'reunião', 'reuniao', 'call', 'projeto', 'meeting', 'work'] },
  { cat: 'study', words: ['estudo', 'aula', 'curso', 'prova', 'leitura', 'study', 'class'] },
  { cat: 'finance', words: ['financeiro', 'finança', 'financa', 'boleto', 'pagamento', 'fatura', 'banco'] },
  { cat: 'social', words: ['social', 'família', 'familia', 'amigos', 'encontro', 'aniversário', 'aniversario'] },
  { cat: 'personal', words: ['pessoal', 'oração', 'oracao', 'igreja', 'meditação', 'meditacao', 'prayer', 'missão', 'missao'] },
];


export function inferCategory(name: string, description?: string): AgendaCategory {
  const haystack = `${name} ${description ?? ''}`.toLowerCase();
  for (const rule of CATEGORY_RULES) {
    if (rule.words.some((w) => haystack.includes(w))) return rule.cat;
  }
  return 'personal';
}

// ---------- Mapping ----------

interface GoogleEvent {
  id: string;
  summary?: string;
  description?: string;
  start?: { dateTime?: string; date?: string };
  end?: { dateTime?: string; date?: string };
  htmlLink?: string;
  recurrence?: string[];
}

function isGoogleEvent(value: unknown): value is GoogleEvent {
  if (!isRecord(value) || typeof value.id !== 'string') return false;
  const date = (part: unknown) => part === undefined || (isRecord(part)
    && (part.dateTime === undefined || typeof part.dateTime === 'string')
    && (part.date === undefined || typeof part.date === 'string'));
  return ['summary', 'description', 'htmlLink'].every(key => value[key] === undefined || typeof value[key] === 'string')
    && date(value.start) && date(value.end)
    && (value.recurrence === undefined || (Array.isArray(value.recurrence)
      && value.recurrence.every(item => typeof item === 'string')));
}

export function googleToAgenda(g: GoogleEvent): AgendaEvent | null {
  const startIso = g.start?.dateTime ?? g.start?.date;
  if (!startIso) return null;
  const d = new Date(g.start?.dateTime ? startIso : startIso + 'T00:00:00');
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const time = g.start?.dateTime
    ? `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
    : undefined;
  const name = g.summary || '(Sem título)';
  const category = inferCategory(name, g.description);
  const recurrence = g.recurrence?.length ? 'weekly' : 'none';

  return {
    id: `google-${g.id}`,
    name,
    category,
    date,
    time,
    description: g.description,
    recurrence,
    source: 'google',
    googleCalendarId: g.id,
    googleCalendarLink: g.htmlLink,
    completed: false,
    createdAt: new Date().toISOString(),
  };
}

export function agendaToGooglePayload(event: {
  name: string;
  description?: string;
  date: string;
  time?: string;
}): Record<string, unknown> {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (event.time) {
    const startLocal = new Date(`${event.date}T${event.time}:00`);
    const endLocal = new Date(startLocal.getTime() + 60 * 60 * 1000);
    return {
      summary: event.name,
      description: event.description,
      start: { dateTime: startLocal.toISOString(), timeZone: tz },
      end: { dateTime: endLocal.toISOString(), timeZone: tz },
    };
  }
  // all-day
  const start = event.date;
  const endDate = new Date(`${event.date}T00:00:00`);
  endDate.setDate(endDate.getDate() + 1);
  const end = `${endDate.getFullYear()}-${String(endDate.getMonth() + 1).padStart(2, '0')}-${String(endDate.getDate()).padStart(2, '0')}`;
  return {
    summary: event.name,
    description: event.description,
    start: { date: start },
    end: { date: end },
  };
}

// ---------- API ops ----------

export async function listPrimaryEvents(): Promise<AgendaEvent[]> {
  const data = await calendarRequest({ action: 'list' });
  if (!isRecord(data) || (data.items != null && (!Array.isArray(data.items) || !data.items.every(isGoogleEvent)))) {
    throw new GoogleCalendarError('Resposta inválida ao listar eventos do Google Agenda.');
  }
  const items = data.items;
  if (items == null) return [];
  if (!Array.isArray(items) || !items.every(isGoogleEvent)) throw new GoogleCalendarError('Eventos inválidos.');
  return items.map(googleToAgenda).filter((event): event is AgendaEvent => event !== null);
}

export async function createPrimaryEvent(
  event: { name: string; description?: string; date: string; time?: string },
): Promise<{ id: string; htmlLink?: string }> {
  const data = await calendarRequest({ action: 'create', event: agendaToGooglePayload(event) });
  if (!isRecord(data) || typeof data.id !== 'string' || (data.htmlLink !== undefined && typeof data.htmlLink !== 'string')) {
    throw new GoogleCalendarError('Resposta inválida ao criar evento no Google Agenda.');
  }
  return { id: data.id, ...(typeof data.htmlLink === 'string' ? { htmlLink: data.htmlLink } : {}) };
}

export async function deletePrimaryEvent(googleCalendarId: string): Promise<void> {
  await calendarRequest({ action: 'delete', eventId: googleCalendarId });
}
