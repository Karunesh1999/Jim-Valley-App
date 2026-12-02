import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { jimValleyAssets } from '@/data/assets';

const TIMELINE_ERAS = [
  {
    years: '1957–1964',
    title: 'Northwest Rock & Roll Roots',
    summary:
      'Formed Vince Valley & the Chain Gang, soon becoming The Viceroys, writing the garage rock classic "Little Sally Tease," followed by Don and the Goodtimes.',
  },
  {
    years: '1965–1967',
    title: 'Paul Revere & the Raiders',
    summary:
      'Known as the affable "Harpo," serving as lead guitarist during the band\'s nationwide popularity and television era.',
  },
  {
    years: 'Late 1960s–1970s',
    title: 'Laurel Canyon & Folk-Rock',
    summary:
      'Signed as a solo singer-songwriter by Dunhill Records, then returned to the Northwest with The Shoestring Orchestra.',
  },
  {
    years: '1980s–Present',
    title: 'Rainbow Planet & Adult Contemporary',
    summary:
      "Toured twenty countries on five continents as a Parent's Choice award-winning educator, while releasing solo albums from Rolling Sea (2002) to Hidden Gems (2025).",
  },
];

export function JimValleyBioPage() {
  return (
    <AppShell surface="jim-valley">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-3xl">
        <section className="flex flex-col gap-md">
          <h1 className="font-headline text-display-lg-mobile text-deep-charcoal text-balance">
            A Saga of Rock, Roll &amp; Rainbows
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            From Pacific Northwest garage rock pioneer and Paul Revere &amp; the Raiders guitarist to Laurel Canyon songwriter and international children&apos;s educator.
          </p>
        </section>

        {/* Historical Band Photo */}
        <section className="flex flex-col gap-sm">
          <div className="w-full aspect-[4/3] rounded-md overflow-hidden border border-cream-border bg-warm-cream">
            <img
              src={jimValleyAssets.raiders1966}
              alt="Jim Valley with Paul Revere and the Raiders in 1966"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Jim &quot;Harpo&quot; Valley with Paul Revere &amp; the Raiders, 1966 (official archive).
          </p>
        </section>

        {/* Career Timeline */}
        <section className="flex flex-col gap-lg">
          <h2 className="font-headline text-headline-md text-deep-charcoal">Musical Journey</h2>
          <div className="flex flex-col gap-lg border-l border-cream-border pl-lg">
            {TIMELINE_ERAS.map((era) => (
              <article key={era.years} className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                  {era.years}
                </span>
                <h3 className="font-headline text-headline-md text-deep-charcoal">{era.title}</h3>
                <p className="font-body text-body-md text-deep-brown text-pretty">{era.summary}</p>
              </article>
            ))}
          </div>
        </section>

        {/* JVP Link */}
        <Link
          to="/jim-valley/jvp"
          className="bg-warm-cream rounded-md border border-cream-border p-lg flex items-center justify-between gap-md hover:border-muted-gold transition-colors duration-state-change"
        >
          <div>
            <h3 className="font-headline text-headline-md text-deep-charcoal">
              The Jim Valley Project
            </h3>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Explore Jim&apos;s current live band
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-deep-charcoal shrink-0" aria-hidden="true" />
        </Link>
      </main>
    </AppShell>
  );
}
