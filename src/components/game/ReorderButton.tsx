import { ListOrdered } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ReorderButton({ reordering, className, ...props }: {
  reordering: boolean;
  className?: string;
  disabled?: boolean;
  onClick: () => void;
  'aria-describedby'?: string;
}) {
  return (
    <Button type="button" variant="ghost" className={cn('min-h-11 px-2 text-xs', className)}
      aria-pressed={reordering} {...props}>
      {!reordering && <ListOrdered aria-hidden="true" className="size-4" />}
      {reordering ? 'Concluir' : 'Reordenar'}
    </Button>
  );
}
