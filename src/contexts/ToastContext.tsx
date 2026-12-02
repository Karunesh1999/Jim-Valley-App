import React, { createContext, useCallback, useContext, useState } from 'react';
import { Check, Info } from 'lucide-react';

interface ToastMessage {
  id: string;
  message: string;
  tone?: 'success' | 'info';
}

interface ToastContextValue {
  showToast: (message: string, tone?: 'success' | 'info') => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, tone: 'success' | 'info' = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 flex flex-col gap-sm w-full max-w-md px-xl pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-sm rounded-full bg-deep-charcoal text-on-deep-charcoal px-lg py-sm shadow-lg border border-cream-border/20"
          >
            {toast.tone === 'success' ? (
              <Check className="w-4 h-4 text-mint-green shrink-0" aria-hidden="true" />
            ) : (
              <Info className="w-4 h-4 text-sky-blue shrink-0" aria-hidden="true" />
            )}
            <span className="font-label text-label-md">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
