import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { PROGRAMS, SCHOOL_TESTIMONIAL } from '@/data/programs';
import { rainbowPlanetAssets } from '@/data/assets';
import { cn } from '@/lib/utils';

export function RainbowProgramsPage() {
  return (
    <AppShell surface="rainbow-planet">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <section className="flex flex-col gap-md">
          <div className="w-full aspect-video rounded-xl overflow-hidden border border-lavender-border bg-soft-lavender">
            <img
              src={rainbowPlanetAssets.workshopPhoto}
              alt="Jim Valley leading a school music workshop"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="font-playful text-playful-lg text-rainbow-purple">
            School &amp; Family Programs
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Cooperative adventures in singing, movement, creative writing, and art—explored across 20 countries on five continents.
          </p>
        </section>

        {/* Programs List */}
        <section className="flex flex-col gap-md">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className={cn('rounded-xl p-lg flex flex-col gap-sm', program.tintClass)}
            >
              <div className="flex items-center justify-between gap-sm">
                <h2
                  className={cn(
                    'font-playful text-playful-md',
                    program.slug === 'school-assemblies' && 'text-rainbow-purple'
                  )}
                >
                  {program.title}
                </h2>
                {program.badge && (
                  <span
                    className={cn(
                      'font-label text-label-sm px-md py-xs rounded-full bg-rp-warm-white shrink-0',
                      program.slug === 'school-assemblies'
                        ? 'text-rainbow-purple'
                        : 'text-on-sky-tint'
                    )}
                  >
                    {program.badge}
                  </span>
                )}
              </div>
              <p className="font-body text-body-md text-pretty">{program.description}</p>
              <div className="flex items-center gap-lg pt-xs">
                {program.ctaLabel && (
                  <Link
                    to={`/rainbow-planet/programs/booking?type=${encodeURIComponent(program.title)}`}
                    className={cn(
                      'font-label text-label-lg underline underline-offset-4',
                      program.slug === 'school-assemblies' && 'text-rainbow-purple'
                    )}
                  >
                    {program.ctaLabel}
                  </Link>
                )}
                <Link
                  to={`/rainbow-planet/programs/${program.slug}`}
                  className="font-label text-label-md opacity-80 hover:opacity-100"
                >
                  Program Details
                </Link>
              </div>
            </article>
          ))}
        </section>

        {/* School Testimonial */}
        <blockquote className="bg-rp-warm-white rounded-xl border border-lavender-border p-lg flex flex-col gap-sm">
          <p className="font-body text-body-md text-deep-charcoal italic text-pretty">
            {SCHOOL_TESTIMONIAL.quote}
          </p>
          <cite className="font-label text-label-md text-rainbow-purple not-italic">
            {SCHOOL_TESTIMONIAL.attribution}
          </cite>
        </blockquote>
      </main>
    </AppShell>
  );
}
