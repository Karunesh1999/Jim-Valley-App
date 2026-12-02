import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ALBUMS, OFFICIAL_STREAMING_LINKS } from '@/data/albums';
import { cn } from '@/lib/utils';

const STREAMING_PLATFORMS = [
  { label: 'Spotify', url: OFFICIAL_STREAMING_LINKS.spotify },
  { label: 'Apple Music', url: OFFICIAL_STREAMING_LINKS.appleMusic },
  { label: 'Amazon Music', url: OFFICIAL_STREAMING_LINKS.amazonMusic },
  { label: 'Tidal', url: OFFICIAL_STREAMING_LINKS.tidal },
  { label: 'YouTube Music', url: OFFICIAL_STREAMING_LINKS.youtubeMusic },
];

export function JimValleyDiscographyPage() {
  return (
    <AppShell surface="jim-valley">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-3xl">
        <section className="flex flex-col gap-xs">
          <h1 className="font-headline text-display-lg-mobile text-deep-charcoal">Discography</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Adult contemporary &amp; folk-rock albums from 2002 to 2025.
          </p>
        </section>

        {/* Streaming Platforms */}
        <section className="flex flex-col gap-sm">
          <h2 className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
            Stream Official Catalog
          </h2>
          <div className="flex flex-wrap gap-sm">
            {STREAMING_PLATFORMS.map((platform) => (
              <a
                key={platform.label}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-md py-sm rounded-full bg-warm-cream border border-cream-border font-label text-label-md text-deep-charcoal hover:border-muted-gold transition-colors duration-state-change"
              >
                {platform.label}
              </a>
            ))}
          </div>
        </section>

        {/* Complete 5-Album List */}
        <section className="flex flex-col gap-md">
          {ALBUMS.map((album, idx) => (
            <Link
              key={album.id}
              to={`/jim-valley/albums/${album.slug}`}
              className={cn(
                'rounded-md border border-cream-border p-md flex items-center gap-lg hover:border-muted-gold transition-colors duration-state-change',
                idx === 0 ? 'bg-warm-cream' : 'bg-warm-white'
              )}
            >
              <img
                src={album.artwork}
                alt={`${album.title} (${album.releaseYear})`}
                className="w-20 h-20 rounded object-cover shrink-0"
                loading="lazy"
              />
              <div className="flex-1 flex flex-col gap-xs min-w-0">
                <h3 className="font-headline text-headline-md text-deep-charcoal truncate">
                  {album.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {album.releaseYear} •{' '}
                  {album.slug === 'hidden-gems'
                    ? 'Retrospective 1975–2024'
                    : album.subtitle.replace('Jim Valley • ', '')}
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </section>
      </main>
    </AppShell>
  );
}
