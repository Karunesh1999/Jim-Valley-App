import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { BrandModeProvider } from '@/contexts/BrandModeContext';
import { CartProvider } from '@/contexts/CartContext';
import { ToastProvider } from '@/contexts/ToastContext';
import { DesktopDeviceFrame } from '@/components/layout/DesktopDeviceFrame';
import { AppRouter } from './router';

function ScrollToTopAndTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (pathname.startsWith('/rainbow-planet')) {
      document.title = 'Rainbow Planet — Jim Valley';
    } else if (pathname.startsWith('/jim-valley')) {
      document.title = 'Jim Valley — Folk-Rock & Adult Contemporary';
    } else {
      document.title = 'Jim Valley & Rainbow Planet';
    }
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <BrandModeProvider>
          <CartProvider>
            <ScrollToTopAndTitle />
            <DesktopDeviceFrame>
              <AppRouter />
            </DesktopDeviceFrame>
          </CartProvider>
        </BrandModeProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
