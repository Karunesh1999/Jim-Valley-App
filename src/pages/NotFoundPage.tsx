import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';

export function NotFoundPage() {
  return (
    <AppShell showHeader={false} showBottomNav={false} surface="jim-valley">
      <main className="flex-1 flex flex-col justify-center items-center text-center px-xl py-3xl gap-xl">
        <span className="font-label text-label-md px-md py-xs rounded-full bg-warm-cream border border-cream-border text-light-on-surface-variant">
          404 • Page Not Found
        </span>
        <div className="flex flex-col gap-sm">
          <h1 className="font-headline text-display-lg-mobile text-deep-charcoal">
            We couldn&apos;t find that page
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Return to Jim Valley or explore Rainbow Planet.
          </p>
        </div>
        <div className="w-full flex flex-col gap-sm">
          <Link
            to="/jim-valley"
            className="w-full py-md px-xl rounded-full bg-deep-charcoal text-on-deep-charcoal font-label text-label-lg text-center"
          >
            Jim Valley Home
          </Link>
          <Link
            to="/rainbow-planet"
            className="w-full py-md px-xl rounded-full bg-soft-lavender text-rainbow-purple font-label text-label-lg text-center"
          >
            Rainbow Planet Home
          </Link>
        </div>
      </main>
    </AppShell>
  );
}
