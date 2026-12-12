import { CircleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export interface ErrorStateProps {
  title: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({ title, description, onRetry }: ErrorStateProps) {
  return (
    <Card className="space-y-3">
      <div role="alert" className="flex items-start gap-2">
        <CircleAlert aria-hidden="true" className="size-5 shrink-0 text-destructive" />
        <div className="space-y-1">
          <p className="text-base font-bold">{title}</p>
          {description && <p className="max-w-prose text-sm text-muted-foreground">{description}</p>}
        </div>
      </div>
      {onRetry && <Button type="button" variant="outline" onClick={onRetry}>Tentar novamente</Button>}
    </Card>
  );
}
