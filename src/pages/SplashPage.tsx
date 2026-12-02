import { useNavigate } from 'react-router-dom';
import { ArrowRight, Music, Sun } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useBrandMode } from '@/contexts/BrandModeContext';

export function SplashPage() {
  const navigate = useNavigate();
  const { setMode } = useBrandMode();

  const handleSelect = (mode: 'jim-valley' | 'rainbow-planet') => {
    setMode(mode);
    navigate(mode === 'jim-valley' ? '/jim-valley' : '/rainbow-planet');
  };

  return (
    <AppShell showHeader={false} showBottomNav={false} surface="jim-valley">
      <main className="flex-1 flex flex-col justify-between px-xl py-3xl gap-2xl">
        {/* Brand Mark & Tagline */}
        <header className="flex flex-col items-center text-center gap-md pt-xl">
          <div className="flex items-center gap-sm">
            <span className="w-8 h-8 rounded-full bg-deep-charcoal text-on-deep-charcoal flex items-center justify-center">
              <Music className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="w-8 h-8 rounded-full bg-rainbow-purple text-on-rainbow-purple flex items-center justify-center">
              <Sun className="w-4 h-4" aria-hidden="true" />
            </span>
          </div>
          <h1 className="font-headline text-display-lg-mobile text-deep-charcoal text-balance">
            Jim Valley &amp; Rainbow Planet
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Music • Creativity • Education • Inspiration
          </p>
        </header>

        {/* Choose Your Experience */}
        <section className="flex flex-col gap-lg" aria-label="Choose your experience">
          <p className="font-label text-label-md text-light-on-surface-variant text-center uppercase tracking-wider">
            Choose Your Experience
          </p>

          {/* Jim Valley World Card */}
          <button
            type="button"
            onClick={() => handleSelect('jim-valley')}
            className="text-left bg-warm-cream text-on-warm-cream rounded-md border border-cream-border p-xl flex flex-col gap-md hover:border-muted-gold transition-colors duration-state-change"
          >
            <div className="flex items-center justify-between gap-md w-full">
              <div>
                <h2 className="font-headline text-headline-lg text-deep-charcoal">Jim Valley</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Folk-Rock • Adult Contemporary
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-deep-charcoal text-on-deep-charcoal flex items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
            <p className="font-body text-body-md text-deep-brown text-pretty">
              Explore solo albums, the Jim Valley Project, live booking, and Northwest rock history.
            </p>
          </button>

          {/* Rainbow Planet World Card */}
          <button
            type="button"
            onClick={() => handleSelect('rainbow-planet')}
            className="text-left bg-soft-lavender text-on-soft-lavender rounded-xl border border-lavender-border p-xl flex flex-col gap-md hover:border-rainbow-purple transition-colors duration-state-change"
          >
            <div className="flex items-center justify-between gap-md w-full">
              <div>
                <h2 className="font-playful text-playful-md text-rainbow-purple">Rainbow Planet</h2>
                <p className="font-body text-body-sm text-on-soft-lavender">
                  Children&apos;s Music • Schools &amp; Families
                </p>
              </div>
              <span className="w-10 h-10 rounded-full bg-rainbow-purple text-on-rainbow-purple flex items-center justify-center shrink-0">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </div>
            <p className="font-body text-body-md text-on-soft-lavender text-pretty">
              School assemblies, Teachers Hub lyrics &amp; lesson plans, Kids Zone coloring, and family CDs.
            </p>
          </button>
        </section>

        {/* Footer Note */}
        <footer className="text-center pb-md">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Switch between worlds anytime from the top header.
          </p>
        </footer>
      </main>
    </AppShell>
  );
}
