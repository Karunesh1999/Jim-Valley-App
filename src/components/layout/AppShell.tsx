import React from 'react';
import { AppHeader } from './AppHeader';
import { BottomNavigation } from './BottomNavigation';
import { useBrandMode } from '@/contexts/BrandModeContext';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
  showHeader?: boolean;
  showBottomNav?: boolean;
  customHeader?: React.ReactNode;
  surface?: 'jim-valley' | 'rainbow-planet';
}

export function AppShell({
  children,
  showHeader = true,
  showBottomNav = true,
  customHeader,
  surface,
}: AppShellProps) {
  const { mode } = useBrandMode();
  const effectiveSurface = surface ?? mode;
  const isRainbow = effectiveSurface === 'rainbow-planet';

  return (
    <div
      className={cn(
        'min-h-dvh w-full transition-colors duration-mode-switch ease-mode-switch',
        isRainbow ? 'bg-soft-lavender/35' : 'bg-warm-cream/40'
      )}
    >
      <div
        className={cn(
          'min-h-dvh max-w-md mx-auto flex flex-col md:border-x md:shadow-sm transition-colors duration-mode-switch ease-mode-switch',
          isRainbow
            ? 'bg-rp-warm-white text-on-rp-warm-white md:border-lavender-border'
            : 'bg-warm-white text-on-warm-white md:border-cream-border'
        )}
      >
        {customHeader ?? (showHeader ? <AppHeader /> : null)}
        {children}
        {showBottomNav ? <BottomNavigation /> : null}
      </div>
    </div>
  );
}
