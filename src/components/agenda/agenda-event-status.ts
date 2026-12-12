import { isBefore, parseISO } from 'date-fns';
import type { AgendaEvent } from '@/types/agenda';

type EventStatus = 'pending' | 'done' | 'overdue';

export function agendaEventStatus(event: AgendaEvent, now: Date): EventStatus {
  if (event.completed) return 'done';
  const date = parseISO(event.date);
  if (event.time) {
    const [hours, minutes] = event.time.split(':').map(Number);
    date.setHours(hours || 0, minutes || 0, 0);
  } else {
    date.setHours(23, 59, 59, 999);
  }
  return isBefore(date, now) ? 'overdue' : 'pending';
}
