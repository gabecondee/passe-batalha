import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { JOURNAL_CATEGORIES, type JournalEntry } from '@/hooks/useJournal';

interface JournalEntryListProps {
  entries: JournalEntry[];
  showAll: boolean;
  onToggleAll: () => void;
  onView: (entry: JournalEntry, trigger: HTMLButtonElement) => void;
}

const recentCount = 5;

export function JournalEntryList({ entries, showAll, onToggleAll, onView }: JournalEntryListProps) {
  const visible = showAll ? entries : entries.slice(0, recentCount);

  return (
    <div className="space-y-2">
      <ul aria-label="Registros recentes" className="space-y-2">
        {visible.map((entry) => (
          <li key={entry.id}>
            <Card asChild variant="interactive" className="flex w-full items-center gap-3 p-3 text-left md:p-3">
              <button type="button" onClick={(event) => onView(entry, event.currentTarget)}>
                <span className="min-w-0 flex-1 space-y-1">
                  <span className="line-clamp-2 break-words font-bold">{entry.title}</span>
                  <span className="flex flex-wrap items-center gap-2">
                    <time dateTime={entry.date} className="text-xs text-muted-foreground">
                      {format(parseISO(entry.date), "d 'de' MMM 'de' yyyy", { locale: ptBR })}
                    </time>
                    <Badge variant="neutral">{JOURNAL_CATEGORIES[entry.category]?.label ?? 'Categoria indisponível'}</Badge>
                  </span>
                </span>
                <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
              </button>
            </Card>
          </li>
        ))}
      </ul>
      {entries.length > recentCount && (
        <Button type="button" variant="ghost" aria-expanded={showAll} onClick={onToggleAll}>
          {showAll ? 'Ver menos' : 'Ver todos'}
        </Button>
      )}
    </div>
  );
}
