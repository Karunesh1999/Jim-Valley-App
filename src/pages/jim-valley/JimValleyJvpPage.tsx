import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';

const BAND_MEMBERS = [
  { name: 'Jim Valley', role: 'Vocals, Guitar & Piano' },
  { name: 'Russ Salton', role: 'Guitar & Vocals' },
  { name: 'Billy Odden', role: 'Bass & Vocals' },
  { name: 'Peter Beresford', role: 'Drums & Harmonies' },
];

export function JimValleyJvpPage() {
  return (
    <AppShell
      surface="jim-valley"
      showBottomNav={false}
      customHeader={
        <ContextualHeader
          title="The Jim Valley Project"
          backTo="/jim-valley/about"
          backLabel="Back to Biography"
          variant="jim-valley"
        />
      }
    >
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <section className="flex flex-col gap-xs">
          <h2 className="font-headline text-display-lg-mobile text-deep-charcoal">
            Four-Part Harmonies &amp; Classic Rock
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Formed in the Pacific Northwest—bringing together original songwriting, vocal harmonies, and classic rock energy.
          </p>
        </section>

        {/* Band Lineup */}
        <section className="flex flex-col gap-md">
          <h3 className="font-headline text-headline-md text-deep-charcoal">Band Lineup</h3>
          <div className="flex flex-col gap-sm">
            {BAND_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="bg-warm-cream rounded-md border border-cream-border p-md flex flex-col gap-xs"
              >
                <h4 className="font-headline text-headline-md text-deep-charcoal">{member.name}</h4>
                <p className="font-body text-body-sm text-light-on-surface-variant">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Repertoire */}
        <section className="flex flex-col gap-sm">
          <h3 className="font-headline text-headline-md text-deep-charcoal">Live Repertoire</h3>
          <p className="font-body text-body-md text-deep-brown text-pretty">
            Originals from Rolling Sea and Hidden Gems, Russ Salton originals, and four-part harmony covers spanning the Raiders, The Beatles, Roy Orbison, Elton John, and Stevie Ray Vaughan.
          </p>
        </section>

        <Link
          to="/jim-valley/booking"
          className="w-full py-md px-xl rounded-full bg-deep-charcoal text-on-deep-charcoal text-center font-label text-label-lg"
        >
          Book the Band for Your Event
        </Link>
      </main>
    </AppShell>
  );
}
