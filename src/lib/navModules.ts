import { Backpack, LayoutDashboard, Settings, Skull, Target, TreeDeciduous, Trophy, type LucideIcon } from 'lucide-react';

interface NavItem {
  path: string;
  label: string;
  mobileLabel?: string;
  icon: LucideIcon;
  tourId?: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { path: '/app', label: 'Início', icon: LayoutDashboard },
  { path: '/skills', label: 'Habilidades', icon: TreeDeciduous, tourId: 'tour-nav-skills' },
  { path: '/missions', label: 'Missões', icon: Target, tourId: 'tour-nav-missions' },
  { path: '/bosses', label: 'Chefões', icon: Skull },
  { path: '/inventory', label: 'Inventário', icon: Backpack },
  { path: '/ranking', label: 'Ranking', icon: Trophy },
  { path: '/settings', label: 'Configurações', mobileLabel: 'Ajustes', icon: Settings },
];

// Maps each top-level nav item to all routes that belong to that module.
// Used by Sidebar and BottomNav to keep the parent item highlighted while
// the user navigates through any subscreen of the same module.
export const NAV_MODULE_PREFIXES: Record<string, string[]> = {
  '/app': ['/app'],
  '/skills': ['/skills'],
  '/missions': ['/missions'],
  '/bosses': ['/bosses'],
  '/inventory': [
    '/inventory',
    '/resources',
    '/diet',
    '/agenda',
    '/training',
    '/journal',
    '/achievements',
    '/shop',
  ],
  '/ranking': ['/ranking'],
  '/settings': ['/settings', '/profile'],
};

export function isNavItemActive(itemPath: string, pathname: string): boolean {
  if (itemPath === '/app') return pathname === '/app';
  const prefixes = NAV_MODULE_PREFIXES[itemPath] ?? [itemPath];
  return prefixes.some(
    (p) => pathname === p || pathname.startsWith(p + '/'),
  );
}

export function getNavCurrent(itemPath: string, pathname: string) {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  if (itemPath === normalizedPath) return 'page';
  if (isNavItemActive(itemPath, normalizedPath)) return 'true';
  return undefined;
}
