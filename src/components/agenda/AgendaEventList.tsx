import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { CheckCircle2, Clock, Hourglass, Pencil } from 'lucide-react';
import { PageState } from '@/components/layout/PageState';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AGENDA_CATEGORIES, type AgendaCategoryMeta, type AgendaEvent } from '@/types/agenda';
import { agendaEventStatus } from './agenda-event-status';

const statuses = {
  pending: { label: 'Pendente', variant: 'neutral', Icon: Hourglass },
  done: { label: 'Concluído', variant: 'success', Icon: CheckCircle2 },
  overdue: { label: 'Atrasado', variant: 'warning', Icon: Clock },
} as const;

interface AgendaEventListProps {
  groups: { date: Date; events: AgendaEvent[] }[];
  showDate: boolean;
  emptyTitle: string;
  now: Date;
  categories?: Record<string, AgendaCategoryMeta>;
  onToggle: (id: string) => void;
  onEdit: (event: AgendaEvent, trigger: HTMLButtonElement) => void;
}

export function AgendaEventList({ groups, showDate, emptyTitle, now, categories, onToggle, onEdit }: AgendaEventListProps) {
  if (!groups.length) return <PageState state="empty" title={emptyTitle} />;

  return (
    <PageState state="content">
      <div className="space-y-4">
        {groups.map(({ date, events }) => (
          <div key={format(date, 'yyyy-MM-dd')} className="space-y-2">
            {showDate && <h3 className="text-sm font-semibold text-muted-foreground">{format(date, "dd 'de' MMMM", { locale: ptBR })}</h3>}
            <ul className="space-y-2">
              {events.map(event => {
                const category = categories?.[event.category] ?? AGENDA_CATEGORIES[event.category] ?? AGENDA_CATEGORIES.other;
                const { label, variant, Icon } = statuses[agendaEventStatus(event, now)];
                return (
                  <Card asChild key={event.id} className="flex items-center gap-2 p-2 md:p-3">
                    <li>
                      <Button type="button" variant="ghost" size="icon" className="shrink-0" onClick={() => onToggle(event.id)}
                        aria-label={`Marcar ${event.name} como ${event.completed ? 'pendente' : 'concluído'}`}>
                        <Icon aria-hidden="true" />
                      </Button>
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="break-words font-bold">{event.name}</p>
                        <p className="text-sm text-muted-foreground tabular-nums">{event.time ? event.time.slice(0, 5) : 'Dia todo'} · {category.label}</p>
                        <Badge variant={variant}>{label}</Badge>
                      </div>
                      {event.source === 'manual' && (
                        <Button type="button" variant="ghost" size="icon" className="shrink-0" aria-label={`Editar ${event.name}`}
                          onClick={click => onEdit(event, click.currentTarget)}>
                          <Pencil aria-hidden="true" />
                        </Button>
                      )}
                    </li>
                  </Card>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </PageState>
  );
}
