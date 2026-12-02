import { Link } from 'react-router-dom';
import { Image, Palette, PenLine } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { rainbowPlanetAssets } from '@/data/assets';

export function KidsZoneHomePage() {
  return (
    <AppShell surface="rainbow-planet">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <section className="flex flex-col gap-xs">
          <h1 className="font-playful text-playful-lg text-rainbow-purple">Kids Zone</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Safe, supervised creative space—color pages, read kids&apos; poetry, and explore imagination!
          </p>
        </section>

        {/* Featured Coloring Activity */}
        <Link
          to="/rainbow-planet/kids-zone/coloring"
          className="bg-sunshine-tint text-on-sunshine-tint rounded-xl p-xl flex items-center gap-lg hover:opacity-95 transition-opacity"
        >
          <img
            src={rainbowPlanetAssets.coloringRainbowGarden}
            alt="Rainbow Garden Coloring Page"
            className="w-24 h-24 rounded-md object-cover bg-rp-warm-white shrink-0"
          />
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-sm bg-rp-warm-white px-sm py-xs rounded-full self-start">
              Interactive
            </span>
            <h2 className="font-playful text-playful-md">Coloring Canvas</h2>
            <p className="font-body text-body-sm">
              Color Rainbow Garden, Friendship Train &amp; more!
            </p>
          </div>
        </Link>

        {/* Activity Categories */}
        <section className="grid grid-cols-1 gap-md">
          <Link
            to="/rainbow-planet/kids-zone/coloring"
            className="bg-sky-tint text-on-sky-tint rounded-xl p-lg flex items-center justify-between gap-md hover:opacity-95 transition-opacity"
          >
            <div>
              <h3 className="font-playful text-playful-md">Coloring Pages Library</h3>
              <p className="font-body text-body-sm">
                Rainbow Garden, Bunnies Go Bounce, McFiddle Dee Dee
              </p>
            </div>
            <Palette className="w-6 h-6 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to="/rainbow-planet/kids-zone/art"
            className="bg-mint-tint text-on-mint-tint rounded-xl p-lg flex items-center justify-between gap-md hover:opacity-95 transition-opacity"
          >
            <div>
              <h3 className="font-playful text-playful-md">Children&apos;s Art Gallery</h3>
              <p className="font-body text-body-sm">Curated artwork shared by schools worldwide</p>
            </div>
            <Image className="w-6 h-6 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to="/rainbow-planet/kids-zone/poetry"
            className="bg-coral-tint text-on-coral-tint rounded-xl p-lg flex items-center justify-between gap-md hover:opacity-95 transition-opacity"
          >
            <div>
              <h3 className="font-playful text-playful-md">Children&apos;s Poetry</h3>
              <p className="font-body text-body-sm">Rainbow poems &amp; nature rhymes by students</p>
            </div>
            <PenLine className="w-6 h-6 shrink-0" aria-hidden="true" />
          </Link>
        </section>
      </main>
    </AppShell>
  );
}
