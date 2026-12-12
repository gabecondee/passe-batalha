import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { differenceInCalendarDays, format, parseISO, subDays, subYears } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ArrowLeft, BookOpen, Info, Plus } from 'lucide-react';
import { JournalEntryDetails } from '@/components/journal/JournalEntryDetails';
import { JournalEntryDialog } from '@/components/journal/JournalEntryDialog';
import { JournalEntryList } from '@/components/journal/JournalEntryList';
import { JournalPeriodDialog, type JournalDateRange } from '@/components/journal/JournalPeriodDialog';
import { FilterChips } from '@/components/layout/FilterChips';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageState } from '@/components/layout/PageState';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import { Button } from '@/components/ui/button';
import { useJournal, type JournalEntry } from '@/hooks/useJournal';

const presets = [
  { value: '30d', label: '30 dias' },
  { value: 'year', label: 'Último ano' },
] as const;

type Preset = typeof presets[number]['value'];
type Period = Preset | 'custom';

export default function Journal() {
  const navigate = useNavigate();
  const { entries, createEntry, updateEntry, deleteEntry } = useJournal();

  const [period, setPeriod] = useState<Period>('30d');
  const [customRange, setCustomRange] = useState<JournalDateRange>(() => {
    const today = new Date();
    return {
      start: format(subDays(today, 30), 'yyyy-MM-dd'),
      end: format(today, 'yyyy-MM-dd'),
    };
  });
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<JournalEntry | null>(null);
  const [viewing, setViewing] = useState<JournalEntry | null>(null);
  const [showAll, setShowAll] = useState(false);
  const createButton = useRef<HTMLButtonElement>(null);
  const entryButton = useRef<HTMLButtonElement | null>(null);
  const openingEditor = useRef(false);

  const filtered = useMemo(() => {
    const now = new Date();
    let start: Date;
    let end = now;
    if (period === '30d') start = subDays(now, 30);
    else if (period === 'year') start = subYears(now, 1);
    else {
      start = parseISO(customRange.start);
      end = parseISO(customRange.end);
    }
    return entries
      .filter((entry) => {
        const date = parseISO(entry.date);
        return date >= start && date <= new Date(end.getTime() + 24 * 3600 * 1000);
      })
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [entries, period, customRange]);

  const stats = useMemo(() => {
    const words = filtered.reduce((total, entry) => total + entry.wordCount, 0);
    const dates = Array.from(new Set(filtered.map((entry) => entry.date))).sort((a, b) => (a < b ? 1 : -1));
    let streak = 0;
    if (dates.length > 0) {
      let cursor = parseISO(dates[0]);
      if (differenceInCalendarDays(new Date(), cursor) <= 1) {
        streak = 1;
        for (const date of dates.slice(1)) {
          const previous = parseISO(date);
          if (differenceInCalendarDays(cursor, previous) !== 1) break;
          streak++;
          cursor = previous;
        }
      }
    }
    return { streak, words };
  }, [filtered]);

  function restoreEntryFocus(event: Event) {
    event.preventDefault();
    const trigger = entryButton.current;
    (trigger?.isConnected ? trigger : createButton.current)?.focus();
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl space-y-6 pb-16 md:pb-0">
        <div className="relative min-h-11 pr-12 md:pr-0">
          <PageHeader
            title="Diário de bordo"
            actions={(
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-0 top-0 md:static"
                  aria-label="Voltar"
                  onClick={() => navigate(-1)}
                >
                  <ArrowLeft aria-hidden="true" />
                </Button>
                <Button
                  ref={createButton}
                  type="button"
                  size="lg"
                  className="fixed inset-x-4 bottom-20 z-40 mb-[env(safe-area-inset-bottom)] md:static md:mb-0 md:h-11"
                  onClick={() => setCreating(true)}
                >
                  <Plus aria-hidden="true" /> Criar registro
                </Button>
              </>
            )}
          />
        </div>

        <ResponsiveDialog
          title="Resumo do período"
          trigger={(
            <Button type="button" variant="outline">
              <Info aria-hidden="true" /> Ver resumo
            </Button>
          )}
        >
          <dl className="space-y-2 text-sm">
            {[
              { label: 'Registros', value: filtered.length },
              { label: 'Dias seguidos', value: stats.streak },
              { label: 'Palavras escritas', value: stats.words },
            ].map(({ label, value }) => (
              <div key={label} className="flex items-baseline justify-between gap-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right tabular-nums">{value.toLocaleString('pt-BR')}</dd>
              </div>
            ))}
          </dl>
        </ResponsiveDialog>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <FilterChips<Preset>
              label="Período dos registros"
              options={presets}
              value={period === 'custom' ? [] : [period]}
              onChange={(selected) => {
                const next = selected.at(-1);
                if (next) setPeriod(next);
              }}
            />
            <JournalPeriodDialog
              active={period === 'custom'}
              range={customRange}
              onApply={(range) => {
                setCustomRange(range);
                setPeriod('custom');
              }}
            />
          </div>
          {period === 'custom' && (
            <p className="text-sm text-muted-foreground">
              {format(parseISO(customRange.start), 'P', { locale: ptBR })} a {format(parseISO(customRange.end), 'P', { locale: ptBR })}
            </p>
          )}
        </div>

        {filtered.length === 0 ? (
          <PageState
            state="empty"
            title={entries.length > 0 ? 'Nenhum registro no período' : 'Você ainda não tem registros'}
            description={entries.length > 0 ? 'Selecione outro período para ver seus registros.' : 'Crie seu primeiro registro para começar a escrever.'}
            illustration={<BookOpen className="size-6 text-muted-foreground" />}
          />
        ) : (
          <PageState state="content">
            <JournalEntryList
              entries={filtered}
              showAll={showAll}
              onToggleAll={() => setShowAll((current) => !current)}
              onView={(entry, trigger) => {
                entryButton.current = trigger;
                setViewing(entry);
              }}
            />
          </PageState>
        )}      </div>

      <JournalEntryDialog
        open={creating}
        onOpenChange={setCreating}
        onSave={createEntry}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          createButton.current?.focus();
        }}
      />
      <JournalEntryDialog
        open={editing !== null}
        onOpenChange={(open) => { if (!open) setEditing(null); }}
        entry={editing}
        onSave={(data) => { if (editing) void updateEntry(editing.id, data); }}
        onCloseAutoFocus={restoreEntryFocus}
      />
      <JournalEntryDetails
        entry={viewing}
        onClose={() => setViewing(null)}
        onEdit={(entry) => {
          openingEditor.current = true;
          setViewing(null);
          setEditing(entry);
        }}
        onDelete={(entry) => {
          entryButton.current = null;
          void deleteEntry(entry.id);
          setViewing(null);
        }}
        onCloseAutoFocus={(event) => {
          if (openingEditor.current) {
            event.preventDefault();
            openingEditor.current = false;
          } else {
            restoreEntryFocus(event);
          }
        }}
      />
    </MainLayout>
  );
}
