import { Link, useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';

export function OrderConfirmationPage() {
  const location = useLocation();
  const state = location.state as { summary?: string } | null;

  return (
    <AppShell showHeader={false} showBottomNav={false} surface="jim-valley">
      <main className="flex-1 flex flex-col justify-center items-center text-center px-xl py-3xl gap-xl">
        <div className="w-16 h-16 rounded-full bg-success text-on-success flex items-center justify-center">
          <Check className="w-8 h-8" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-sm">
          <h1 className="font-headline text-display-lg-mobile text-deep-charcoal">Thank You!</h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {state?.summary
              ? `${state.summary} has been received. A confirmation copy has been prepared.`
              : 'Your request has been received. A confirmation copy has been sent to your email address.'}
          </p>
        </div>
        <div className="w-full bg-warm-cream rounded-md border border-cream-border p-lg flex flex-col gap-xs">
          <span className="font-label text-label-md text-light-on-surface-variant">Reference</span>
          <p className="font-headline text-headline-md text-deep-charcoal tabular-nums">
            #JVRP-2026-0418
          </p>
        </div>
        <div className="w-full flex flex-col gap-sm pt-md">
          <Link
            to="/jim-valley"
            className="w-full py-md px-xl rounded-full bg-deep-charcoal text-on-deep-charcoal text-center font-label text-label-lg"
          >
            Return to Jim Valley
          </Link>
          <Link
            to="/rainbow-planet"
            className="w-full py-md px-xl rounded-full bg-soft-lavender text-rainbow-purple text-center font-label text-label-lg"
          >
            Visit Rainbow Planet
          </Link>
        </div>
      </main>
    </AppShell>
  );
}
