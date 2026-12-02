import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Palette } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { SectionHeader } from '@/components/shared/PageStates';
import { rainbowPlanetAssets } from '@/data/assets';

export function RainbowPlanetHomePage() {
  return (
    <AppShell surface="rainbow-planet">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-3xl">
        {/* Rainbow Hero */}
        <section className="flex flex-col gap-lg">
          <div className="w-full aspect-video rounded-xl overflow-hidden bg-soft-lavender border border-lavender-border">
            <img
              src={rainbowPlanetAssets.heroIllustration}
              alt="Rainbow Planet illustrated rainbow over green hills"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-sm">
            <h1 className="font-playful text-playful-lg text-rainbow-purple text-balance">
              Music, Creativity &amp; Joy for Every Child
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Cooperative adventures in singing, movement, and songwriting with Parent&apos;s Choice winner Jim Valley.
            </p>
          </div>
          <Link
            to="/rainbow-planet/programs"
            className="w-full py-md px-xl rounded-full bg-rainbow-purple text-on-rainbow-purple text-center font-label text-label-lg"
          >
            Explore School Programs
          </Link>
        </section>

        {/* Quick Access: Teachers Hub & Kids Zone */}
        <section className="grid grid-cols-2 gap-md">
          <Link
            to="/rainbow-planet/teachers"
            className="bg-sky-tint text-on-sky-tint rounded-xl p-lg flex flex-col gap-sm hover:opacity-95 transition-opacity"
          >
            <BookOpen className="w-6 h-6 text-on-sky-tint" aria-hidden="true" />
            <h2 className="font-playful text-playful-sm">Teachers Hub</h2>
            <p className="font-body text-body-sm">Lyrics, movements &amp; lesson plans</p>
          </Link>

          <Link
            to="/rainbow-planet/kids-zone"
            className="bg-sunshine-tint text-on-sunshine-tint rounded-xl p-lg flex flex-col gap-sm hover:opacity-95 transition-opacity"
          >
            <Palette className="w-6 h-6 text-on-sunshine-tint" aria-hidden="true" />
            <h2 className="font-playful text-playful-sm">Kids Zone</h2>
            <p className="font-body text-body-sm">Coloring pages &amp; poetry</p>
          </Link>
        </section>

        {/* Featured Children's Music */}
        <section className="flex flex-col gap-md">
          <SectionHeader
            title="Featured Album"
            variant="rainbow-planet"
            action={
              <Link
                to="/rainbow-planet/store"
                className="font-label text-label-md text-rainbow-purple"
              >
                Visit Store
              </Link>
            }
          />
          <Link
            to="/rainbow-planet/store"
            className="bg-mint-tint text-on-mint-tint rounded-xl p-lg flex items-center gap-lg hover:opacity-95 transition-opacity"
          >
            <img
              src={rainbowPlanetAssets.rainbowDreamsCover}
              alt="Rainbow Dreams children's CD cover"
              className="w-20 h-20 rounded-md object-cover shrink-0"
              loading="lazy"
            />
            <div className="flex flex-col gap-xs">
              <h3 className="font-playful text-playful-sm">Rainbow Dreams CD</h3>
              <p className="font-body text-body-sm">
                Songs of friendship, nature &amp; imagination
              </p>
            </div>
          </Link>
        </section>

        {/* Book a School Program CTA */}
        <section className="bg-soft-lavender text-on-soft-lavender rounded-xl border border-lavender-border p-xl flex flex-col gap-md">
          <h2 className="font-playful text-playful-md text-rainbow-purple">
            Bring Rainbow Planet to Your School
          </h2>
          <p className="font-body text-body-md text-pretty">
            One-day assemblies, week-long songwriting residencies, and family concerts.
          </p>
          <Link
            to="/rainbow-planet/programs/booking"
            className="inline-flex items-center justify-center gap-sm py-md px-xl rounded-full bg-rainbow-purple text-on-rainbow-purple self-start font-label text-label-lg"
          >
            <span>Book a School Program</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>
      </main>
    </AppShell>
  );
}
