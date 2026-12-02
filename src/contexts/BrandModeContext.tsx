import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { BrandMode } from '@/types';

interface BrandModeContextValue {
  mode: BrandMode;
  setMode: (mode: BrandMode, options?: { navigateToHome?: boolean }) => void;
  switchMode: (mode: BrandMode) => void;
}

const STORAGE_KEY = 'jv-rp-brand-mode';

const BrandModeContext = createContext<BrandModeContextValue | undefined>(undefined);

function getInitialMode(pathname: string): BrandMode {
  if (pathname.startsWith('/rainbow-planet')) return 'rainbow-planet';
  if (pathname.startsWith('/jim-valley')) return 'jim-valley';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'rainbow-planet' ? 'rainbow-planet' : 'jim-valley';
}

export function BrandModeProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mode, setModeState] = useState<BrandMode>(() => getInitialMode(location.pathname));

  useEffect(() => {
    if (location.pathname.startsWith('/rainbow-planet')) {
      setModeState('rainbow-planet');
      window.localStorage.setItem(STORAGE_KEY, 'rainbow-planet');
    } else if (location.pathname.startsWith('/jim-valley')) {
      setModeState('jim-valley');
      window.localStorage.setItem(STORAGE_KEY, 'jim-valley');
    }
  }, [location.pathname]);

  const setMode = useCallback(
    (nextMode: BrandMode, options?: { navigateToHome?: boolean }) => {
      setModeState(nextMode);
      window.localStorage.setItem(STORAGE_KEY, nextMode);
      if (options?.navigateToHome) {
        navigate(nextMode === 'jim-valley' ? '/jim-valley' : '/rainbow-planet');
      }
    },
    [navigate]
  );

  const switchMode = useCallback(
    (nextMode: BrandMode) => {
      setMode(nextMode, { navigateToHome: true });
    },
    [setMode]
  );

  return (
    <BrandModeContext.Provider value={{ mode, setMode, switchMode }}>
      {children}
    </BrandModeContext.Provider>
  );
}

export function useBrandMode() {
  const ctx = useContext(BrandModeContext);
  if (!ctx) {
    throw new Error('useBrandMode must be used within a BrandModeProvider');
  }
  return ctx;
}
