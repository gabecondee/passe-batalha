import type { ReactNode } from 'react';
import { EmptyState, type EmptyStateProps } from '@/components/layout/EmptyState';
import { ErrorState, type ErrorStateProps } from '@/components/layout/ErrorState';
import { Skeleton } from '@/components/ui/skeleton';

type PageStateProps =
  | { state: 'loading'; label?: string; skeleton?: ReactNode }
  | ({ state: 'empty' } & EmptyStateProps)
  | ({ state: 'error'; children?: ReactNode } & ErrorStateProps)
  | { state: 'content'; children: ReactNode };

export function PageState(props: PageStateProps) {
  switch (props.state) {
    case 'loading':
      return (
        <div className="space-y-2">
          <p role="status" className="sr-only">{props.label ?? 'Carregando'}</p>
          {props.skeleton ?? <Skeleton className="h-12 w-full" />}
        </div>
      );
    case 'empty':
      return <EmptyState {...props} />;
    case 'error':
      return <div className="space-y-3"><ErrorState {...props} />{props.children}</div>;
    case 'content':
      return <>{props.children}</>;
  }
}
