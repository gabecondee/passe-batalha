import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, type To } from 'react-router-dom';
import { Button } from '@/components/ui/button';

interface PageHeaderProps {
  title: string;
  description?: string;
  backTo?: To;
  onBack?: () => void;
  actions?: ReactNode;
}

export function PageHeader({ title, description, backTo, onBack, actions }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
      <div className="flex min-w-0 items-start gap-2">
        {backTo && (
          <Button asChild variant="ghost" size="icon" className="shrink-0">
            <Link to={backTo} aria-label="Voltar"><ArrowLeft aria-hidden="true" /></Link>
          </Button>
        )}
        {!backTo && onBack && (
          <Button type="button" variant="ghost" size="icon" className="shrink-0" onClick={onBack} aria-label="Voltar">
            <ArrowLeft aria-hidden="true" />
          </Button>
        )}
        <div className="min-w-0 break-words">
          <h1 className="text-2xl font-extrabold">{title}</h1>
          {description && <p className="max-w-prose text-sm text-muted-foreground">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}
