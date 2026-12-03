import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { PROGRAMS, SCHOOL_TESTIMONIAL } from '@/data/programs';
import { cn } from '@/lib/utils';

export function RainbowProgramsPage() {
  return (
    <AppShell surface="rainbow-planet">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <section className="flex flex-col gap-md">
         
          <h1 className="font-playful text-playful-lg text-rainbow-purple">
            School &amp; Family Programs
          </h1>
          
        </section>

        {/* Programs List */}
        <section className="flex flex-col gap-md">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className={cn('rounded-xl p-lg flex flex-col gap-sm', program.tintClass)}
            >
              <div className="w-full aspect-video rounded-lg overflow-hidden bg-rp-warm-white/60">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex items-center justify-between gap-sm pt-xs">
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
              
              {/* <p className="font-body text-body-md text-pretty">{program.description}</p> */}
              <div className="flex flex-wrap items-center gap-sm pt-xs">
                <Link
                  to={`/rainbow-planet/programs/booking?type=${encodeURIComponent(program.title)}`}
                  className="py-xs px-md rounded-full bg-rainbow-purple text-on-rainbow-purple font-label text-label-md hover:opacity-90 transition-opacity"
                >
                  {program.ctaLabel ?? 'Book Program'}
                </Link>
                <Link
                  to={`/rainbow-planet/programs/${program.slug}`}
                  className="py-xs px-md rounded-full bg-rp-warm-white text-deep-charcoal border border-lavender-border font-label text-label-md hover:border-rainbow-purple transition-colors"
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
