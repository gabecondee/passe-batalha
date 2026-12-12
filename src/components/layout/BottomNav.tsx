import { Link, useLocation } from 'react-router-dom';
import { getNavCurrent, NAV_ITEMS } from '@/lib/navModules';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex min-h-14 w-max min-w-full items-stretch gap-0.5 px-1 py-1">
          {NAV_ITEMS.map(({ path, label, mobileLabel, icon: Icon }) => {
            const current = getNavCurrent(path, pathname);
            return (
              <Link
                key={path}
                to={path}
                aria-current={current}
                className={cn(
                  'relative flex min-w-11 flex-auto flex-col items-center justify-center gap-0.5 rounded-lg px-0.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
                  current && 'bg-primary/10 font-bold text-foreground',
                )}
              >
                {current && <span aria-hidden="true" className="absolute top-0 h-0.5 w-4 rounded-full bg-primary-text" />}
                <Icon aria-hidden="true" className="size-5" />
                <span className="whitespace-nowrap">{mobileLabel ?? label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
