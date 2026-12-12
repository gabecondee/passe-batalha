import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogOut, Moon, Pin, PinOff, Sun, UserRound } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useSignOut } from '@/hooks/useSignOut';
import { getNavCurrent, NAV_ITEMS } from '@/lib/navModules';
import { cn } from '@/lib/utils';
import logoSrc from '@/assets/logo.png';

interface SidebarProps {
  pinned: boolean;
  onTogglePinned: () => void;
  avatar?: string;
}

const rowClass = 'w-full justify-start gap-3 overflow-hidden px-3 focus-visible:ring-inset focus-visible:ring-offset-0';
const activeClass = 'border-l-2 border-primary-text bg-primary/10 pl-2.5 text-foreground';

export function Sidebar({ pinned, onTogglePinned, avatar }: SidebarProps) {
  const { pathname } = useLocation();
  const { resolvedTheme, setTheme } = useTheme();
  const { signOut, signingOut } = useSignOut();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const expanded = pinned || (!dismissed && (hovered || focused));
  const profileActive = pathname === '/profile';
  const dark = resolvedTheme === 'dark';
  const themeLabel = dark ? 'Ativar tema claro' : 'Ativar tema escuro';
  const ThemeIcon = dark ? Sun : Moon;

  useEffect(() => {
    if (pinned || !expanded) return;
    function dismissPreview(event: KeyboardEvent) {
      if (event.key === 'Escape' && !event.defaultPrevented) setDismissed(true);
    }
    window.addEventListener('keydown', dismissPreview);
    return () => window.removeEventListener('keydown', dismissPreview);
  }, [expanded, pinned]);

  return (
    <aside
      aria-label="Barra lateral"
      data-expanded={expanded}
      className={cn(
        'fixed inset-y-0 left-0 z-40 hidden flex-col overflow-hidden border-r border-border bg-card md:flex motion-safe:transition-[width] motion-safe:duration-150',
        expanded ? 'w-64' : 'w-16',
      )}
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') {
          setDismissed(false);
          setHovered(true);
        }
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setDismissed(false);
          setFocused(true);
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="p-2">
        <Button
          variant="ghost"
          type="button"
          aria-label={pinned ? 'Desafixar barra lateral' : 'Fixar barra lateral aberta'}
          className={cn(rowClass, 'h-12 px-1')}
          onClick={() => {
            setDismissed(pinned);
            onTogglePinned();
          }}
        >
          <img src={logoSrc} alt="" className="size-10 shrink-0 rounded-full" />
          {expanded && (
            <>
              <span className="flex-1 text-left font-bold">Passe de Batalha</span>
              {pinned ? <PinOff aria-hidden="true" /> : <Pin aria-hidden="true" />}
            </>
          )}
        </Button>
      </div>

      <nav aria-label="Navegação principal" className="min-h-0 flex-1 space-y-1 overflow-y-auto overflow-x-hidden px-2 py-1 no-scrollbar">
        {NAV_ITEMS.map(({ path, label, icon: Icon, tourId }) => {
          const current = profileActive && path === '/settings' ? undefined : getNavCurrent(path, pathname);
          return (
            <Button key={path} asChild variant="ghost" className={cn(rowClass, 'text-muted-foreground', current && activeClass)}>
              <Link to={path} aria-label={label} aria-current={current} data-tour-id={tourId}>
                <Icon aria-hidden="true" className="!size-5" />
                {expanded && <span>{label}</span>}
              </Link>
            </Button>
          );
        })}
      </nav>

      <footer className="space-y-1 border-t border-border p-2">
        <Button asChild variant="ghost" className={cn(rowClass, 'px-2', profileActive && activeClass, profileActive && 'pl-1.5')}>
          <Link to="/profile" aria-label="Meu perfil" aria-current={profileActive ? 'page' : undefined}>
            <Avatar className="size-7" aria-hidden="true">
              {avatar && <AvatarImage src={avatar} alt="" />}
              <AvatarFallback><UserRound aria-hidden="true" /></AvatarFallback>
            </Avatar>
            {expanded && <span>Meu perfil</span>}
          </Link>
        </Button>
        <Button type="button" variant="ghost" className={rowClass} aria-label={themeLabel} onClick={() => setTheme(dark ? 'light' : 'dark')}>
          <ThemeIcon aria-hidden="true" className="!size-5" />
          {expanded && <span>{themeLabel}</span>}
        </Button>
        <Button type="button" variant="ghost" className={rowClass} aria-label="Sair da conta" loading={signingOut} onClick={signOut}>
          {!signingOut && <LogOut aria-hidden="true" className="!size-5" />}
          {expanded && <span>Sair da conta</span>}
        </Button>
      </footer>
    </aside>
  );
}
