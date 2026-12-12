import { useSyncExternalStore } from 'react';

const DESKTOP = '(min-width: 768px)';

function subscribe(callback: () => void) {
  const query = window.matchMedia(DESKTOP);
  query.addEventListener('change', callback);
  return () => query.removeEventListener('change', callback);
}

function isDesktop() {
  return window.matchMedia(DESKTOP).matches;
}

export function useDesktop() {
  return useSyncExternalStore(subscribe, isDesktop, () => false);
}
