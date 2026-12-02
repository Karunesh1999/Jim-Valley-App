import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { SectionHeader } from '@/components/shared/PageStates';
import { jimValleyAssets } from '@/data/assets';

export function JimValleyHomePage() {
  return (
    <AppShell surface="jim-valley">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-3xl">
        {/* Artist Hero */}
        <section className="flex flex-col gap-lg">
          <div className="w-full aspect-[4/3] rounded-md overflow-hidden bg-warm-cream border border-cream-border">
            <img
              src={jimValleyAssets.heroPortrait}
              alt="Jim Valley with acoustic guitar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-display-lg-mobile text-deep-charcoal text-balance">
              Songs of Love, Hope &amp; Northwest Rock
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              American folk-rock singer-songwriter, multi-instrumentalist, and former guitarist of Paul Revere &amp; the Raiders.
            </p>
          </div>
          <div className="flex items-center gap-md">
            <Link
              to="/jim-valley/music"
              className="flex-1 py-md px-lg rounded-full bg-deep-charcoal text-on-deep-charcoal text-center font-label text-label-lg"
            >
              Listen to Music
            </Link>
            <Link
              to="/jim-valley/about"
              className="flex-1 py-md px-lg rounded-full bg-warm-cream text-on-warm-cream border border-cream-border text-center font-label text-label-lg hover:border-muted-gold transition-colors duration-state-change"
            >
              Explore Bio
            </Link>
          </div>
        </section>

        {/* Featured Album: Hidden Gems (2025) */}
        <section className="flex flex-col gap-md">
          <SectionHeader
            title="Featured Release"
            action={
              <Link
                to="/jim-valley/music"
                className="font-label text-label-md text-light-on-surface-variant hover:text-deep-charcoal"
              >
                All 5 Albums
              </Link>
            }
          />
          <Link
            to="/jim-valley/albums/hidden-gems"
            className="bg-warm-cream text-on-warm-cream rounded-md border border-cream-border p-lg flex items-center gap-lg hover:border-muted-gold transition-colors duration-state-change"
          >
            <img
              src={jimValleyAssets.hiddenGemsCover}
              alt="Hidden Gems album artwork"
              className="w-24 h-24 rounded object-cover shrink-0"
              loading="lazy"
            />
            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-sm text-on-gold-tint bg-gold-tint px-sm py-xs rounded-full self-start">
                2025 Album
              </span>
              <h3 className="font-headline text-headline-md text-deep-charcoal">Hidden Gems</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Retrospective 1975–2024 • Signed CD $15
              </p>
            </div>
          </Link>
        </section>

        {/* Jim Valley Project Preview */}
        <section className="flex flex-col gap-md">
          <h2 className="font-headline text-headline-md text-deep-charcoal">The Jim Valley Project</h2>
          <article className="bg-warm-white rounded-md border border-cream-border p-lg flex flex-col gap-md">
            <p className="font-body text-body-md text-deep-charcoal text-pretty">
              Formed with Billy Odden, Russ Salton, and Peter Beresford—performing Jim&apos;s originals alongside classic rock &amp; four-part harmonies.
            </p>
            <footer className="flex items-center gap-sm">
              <Link
                to="/jim-valley/jvp"
                className="font-label text-label-lg text-deep-charcoal underline underline-offset-4"
              >
                Explore JVP
              </Link>
            </footer>
          </article>
        </section>

        {/* Live Booking CTA */}
        <section className="bg-deep-charcoal text-on-deep-charcoal rounded-md p-xl flex flex-col gap-md">
          <h2 className="font-headline text-headline-md">Book Jim Valley Live</h2>
          <p className="font-body text-body-md text-warm-cream text-pretty">
            Solo acoustic concerts, intimate listening rooms, or full band performances with the Jim Valley Project.
          </p>
          <Link
            to="/jim-valley/booking"
            className="inline-flex items-center justify-center gap-sm py-md px-xl rounded-full bg-muted-gold text-on-muted-gold self-start font-label text-label-lg"
          >
            <span>Request Booking</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>
      </main>
    </AppShell>
  );
}
