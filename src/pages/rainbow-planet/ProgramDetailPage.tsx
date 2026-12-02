import { Link, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { EmptyState } from '@/components/shared/PageStates';
import { PROGRAMS } from '@/data/programs';
import { rainbowPlanetAssets } from '@/data/assets';

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const program = PROGRAMS.find((p) => p.slug === slug);

  if (!program) {
    return (
      <AppShell
        surface="rainbow-planet"
        showBottomNav={false}
        customHeader={
          <ContextualHeader
            title="Program Details"
            backTo="/rainbow-planet/programs"
            variant="rainbow-planet"
            centered
          />
        }
      >
        <main className="flex-1 px-xl py-2xl">
          <EmptyState
            title="Program not found"
            description="Return to School & Family Programs to browse all offerings."
            action={
              <Link
                to="/rainbow-planet/programs"
                className="py-sm px-xl rounded-full bg-rainbow-purple text-on-rainbow-purple font-label text-label-md"
              >
                All Programs
              </Link>
            }
          />
        </main>
      </AppShell>
    );
  }

  return (
    <AppShell
      surface="rainbow-planet"
      showBottomNav={false}
      customHeader={
        <ContextualHeader
          title={program.title}
          backTo="/rainbow-planet/programs"
          variant="rainbow-planet"
          centered
        />
      }
    >
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <div className="w-full aspect-video rounded-xl overflow-hidden border border-lavender-border bg-soft-lavender">
          <img
            src={rainbowPlanetAssets.workshopPhoto}
            alt={program.title}
            className="w-full h-full object-cover"
          />
        </div>

        <section className="flex flex-col gap-sm">
          {program.badge && (
            <span className="font-label text-label-sm px-md py-xs rounded-full bg-soft-lavender text-rainbow-purple self-start">
              {program.badge}
            </span>
          )}
          <h2 className="font-playful text-playful-lg text-rainbow-purple">{program.title}</h2>
          <p className="font-body text-body-md text-deep-charcoal text-pretty">
            {program.description}
          </p>
        </section>

        <section className="bg-soft-lavender/60 rounded-xl border border-lavender-border p-lg flex flex-col gap-sm">
          <div>
            <span className="font-label text-label-sm text-rainbow-purple uppercase">Audience</span>
            <p className="font-body text-body-md text-deep-charcoal">{program.audience}</p>
          </div>
          {program.duration && (
            <div>
              <span className="font-label text-label-sm text-rainbow-purple uppercase">
                Duration
              </span>
              <p className="font-body text-body-md text-deep-charcoal">{program.duration}</p>
            </div>
          )}
        </section>

        <section className="flex flex-col gap-sm">
          <h3 className="font-playful text-playful-md text-deep-charcoal">Activities</h3>
          <ul className="flex flex-col gap-sm">
            {program.activities.map((act) => (
              <li key={act} className="flex items-start gap-sm font-body text-body-md text-deep-charcoal">
                <Check className="w-4 h-4 text-rainbow-purple mt-1 shrink-0" aria-hidden="true" />
                <span>{act}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-sm">
          <h3 className="font-playful text-playful-md text-deep-charcoal">Learning Objectives</h3>
          <ul className="flex flex-col gap-sm">
            {program.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-sm font-body text-body-md text-deep-charcoal">
                <Check className="w-4 h-4 text-success mt-1 shrink-0" aria-hidden="true" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <Link
          to={`/rainbow-planet/programs/booking?type=${encodeURIComponent(program.title)}`}
          className="w-full py-md px-xl rounded-full bg-rainbow-purple text-on-rainbow-purple text-center font-label text-label-lg"
        >
          {program.ctaLabel ?? 'Book This Program'}
        </Link>
      </main>
    </AppShell>
  );
}
