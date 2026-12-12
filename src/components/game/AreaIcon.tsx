import { getAreaConfig } from '@/lib/areaConfig';
import { cn } from '@/lib/utils';

interface AreaIconProps {
  area: string;
  decorative?: boolean;
}

export function AreaIcon({ area, decorative = false }: AreaIconProps) {
  const { label, icon: Icon, color, bg } = getAreaConfig(area);
  return (
    <span
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      className={cn('inline-grid size-8 shrink-0 place-items-center rounded-full', bg, color)}
    >
      <Icon aria-hidden="true" className="size-4" />
    </span>
  );
}
