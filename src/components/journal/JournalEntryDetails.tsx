import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ResponsiveDialog } from '@/components/layout/ResponsiveDialog';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { JOURNAL_CATEGORIES, type JournalEntry } from '@/hooks/useJournal';

interface JournalEntryDetailsProps {
  entry: JournalEntry | null;
  onClose: () => void;
  onEdit: (entry: JournalEntry) => void;
  onDelete: (entry: JournalEntry) => void;
  onCloseAutoFocus: (event: Event) => void;
}

export function JournalEntryDetails({ entry, onClose, onEdit, onDelete, onCloseAutoFocus }: JournalEntryDetailsProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <AlertDialog open={confirming && entry !== null} onOpenChange={setConfirming}>
      <ResponsiveDialog
        title={entry?.title ?? 'Registro'}
        open={entry !== null}
        onOpenChange={(open) => { if (!open) onClose(); }}
        onCloseAutoFocus={onCloseAutoFocus}
        scrollBody
        actions={entry && (
          <>
            <AlertDialogTrigger asChild>
              <Button type="button" variant="outline">Excluir registro</Button>
            </AlertDialogTrigger>
            <Button type="button" onClick={() => onEdit(entry)}>Editar registro</Button>
          </>
        )}
      >
        {entry && (
          <div className="space-y-3 break-words">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">{JOURNAL_CATEGORIES[entry.category]?.label ?? 'Categoria indisponível'}</Badge>
              <time dateTime={entry.date} className="text-sm text-muted-foreground">
                {format(parseISO(entry.date), "d 'de' MMMM 'de' yyyy", { locale: ptBR })}
              </time>
            </div>
            <p className="text-sm text-muted-foreground">
              {entry.readingMinutes} min de leitura · {entry.wordCount.toLocaleString('pt-BR')} {entry.wordCount === 1 ? 'palavra' : 'palavras'}
            </p>
            <p className="max-w-prose whitespace-pre-wrap">{entry.content}</p>
          </div>
        )}
      </ResponsiveDialog>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir registro?</AlertDialogTitle>
          <AlertDialogDescription>Esta ação não pode ser desfeita.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction className={buttonVariants({ variant: 'destructive' })} onClick={() => { if (entry) onDelete(entry); }}>
            Excluir registro
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
