import { useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

import { LevelUpOverlay } from '@/components/ui/LevelUpOverlay';
import { useGame } from '@/contexts/GameContext';
import { cn } from '@/lib/utils';

const SIDEBAR_STORAGE_KEY = 'passe-batalha:sidebar-pinned';

function readSidebarPreference() {
  try {
    return window.localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { user, levelUpData, dismissLevelUp } = useGame();
  const [sidebarPinned, setSidebarPinned] = useState(readSidebarPreference);
  const location = useLocation();

  function toggleSidebarPinned() {
    const pinned = !sidebarPinned;
    setSidebarPinned(pinned);
    try {
      window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(pinned));
    } catch {
      // The preference stays available for this page when storage is blocked.
    }
  }

  return (
    <div className="min-h-screen relative">
      <Sidebar pinned={sidebarPinned} onTogglePinned={toggleSidebarPinned} avatar={user.avatar} />
      <BottomNav />
      <main className={cn(
        'relative z-10 min-h-screen px-3 pb-24 pt-4 md:px-8 md:pb-8 md:pt-8',
        sidebarPinned ? 'md:ml-64' : 'md:ml-16',
      )}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <LevelUpOverlay
        level={levelUpData.level}
        show={levelUpData.show}
        onComplete={dismissLevelUp}
      />
    </div>
  );
}
