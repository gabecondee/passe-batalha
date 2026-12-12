import type { ReactNode } from 'react';
import { Card } from '@/components/ui/card';

export interface EmptyStateProps {
  title: string;
  description?: string;
  illustration?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, illustration, action }: EmptyStateProps) {
  return (
    <Card className="flex flex-col items-center gap-3 text-center">
      {illustration && <div aria-hidden="true">{illustration}</div>}
      <div className="space-y-1">
        <p className="text-base font-bold">{title}</p>
        {description && <p className="max-w-prose text-sm text-muted-foreground">{description}</p>}
      </div>
      {action}
    </Card>
  );
}
