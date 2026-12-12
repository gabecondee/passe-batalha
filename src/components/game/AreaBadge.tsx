import { AreaIcon } from '@/components/game/AreaIcon';
import { getAreaConfig } from '@/lib/areaConfig';

export function AreaBadge({ area }: { area: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
      <AreaIcon area={area} decorative />
      {getAreaConfig(area).label}
    </span>
  );
}
