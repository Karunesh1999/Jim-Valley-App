import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Search } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { EmptyState } from '@/components/shared/PageStates';
import { ALBUMS } from '@/data/albums';
import { PROGRAMS } from '@/data/programs';
import { TEACHER_RESOURCES } from '@/data/resources';
import { COLORING_TEMPLATES } from '@/data/kids';
import { RAINBOW_PLANET_PRODUCTS } from '@/data/products';
import { cn } from '@/lib/utils';

type SearchScope = 'all' | 'jim-valley' | 'rainbow-planet';

export function GlobalSearchPage() {
  const [query, setQuery] = useState('Rainbow');
  const [scope, setScope] = useState<SearchScope>('all');

  const q = query.trim().toLowerCase();

  const jvResults = useMemo(() => {
    if (scope === 'rainbow-planet') return [];
    return ALBUMS.filter(
      (a) =>
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.tracks?.some((t) => t.title.toLowerCase().includes(q))
    );
  }, [q, scope]);

  const rpResults = useMemo(() => {
    if (scope === 'jim-valley') return [];
    const items: {
      id: string;
      title: string;
      subtitle: string;
      to: string;
      cardClass: string;
      titleClass?: string;
      chevronClass?: string;
    }[] = [];

    for (const p of PROGRAMS) {
      if (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) {
        items.push({
          id: `prog-${p.id}`,
          title: p.title,
          subtitle: `Programs • ${p.badge ?? 'School & Family'}`,
          to: `/rainbow-planet/programs/${p.slug}`,
          cardClass: 'bg-soft-lavender text-on-soft-lavender',
          titleClass: 'text-rainbow-purple',
          chevronClass: 'text-rainbow-purple',
        });
      }
    }

    for (const r of TEACHER_RESOURCES) {
      if (!q || r.title.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q)) {
        items.push({
          id: `res-${r.id}`,
          title: `${r.title} (${r.category})`,
          subtitle: `Teachers Hub • ${r.subtitle}`,
          to: `/rainbow-planet/teachers/${r.category}`,
          cardClass: 'bg-sky-tint text-on-sky-tint',
        });
      }
    }

    for (const c of COLORING_TEMPLATES) {
      if (!q || c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q)) {
        items.push({
          id: `kid-${c.id}`,
          title: `${c.title} Coloring`,
          subtitle: 'Kids Zone • Interactive Canvas',
          to: '/rainbow-planet/kids-zone/coloring',
          cardClass: 'bg-sunshine-tint text-on-sunshine-tint',
        });
      }
    }

    for (const prod of RAINBOW_PLANET_PRODUCTS) {
      if (!q || prod.title.toLowerCase().includes(q) || prod.subtitle.toLowerCase().includes(q)) {
        items.push({
          id: `prod-${prod.id}`,
          title: prod.title,
          subtitle: `Rainbow Planet Store • ${prod.priceDisplay}`,
          to: '/rainbow-planet/store',
          cardClass: 'bg-mint-tint text-on-mint-tint',
        });
      }
    }

    return items;
  }, [q, scope]);

  const totalCount = jvResults.length + rpResults.length;

  return (
    <AppShell
      surface="jim-valley"
      showBottomNav={false}
      customHeader={<ContextualHeader title="Search" backLabel="Back" />}
    >
      <main className="flex-1 px-xl py-xl pb-4xl flex flex-col gap-2xl">
        {/* Search Input */}
        <label className="flex flex-col gap-xs">
          <span className="sr-only">Search albums, programs, lyrics, or coloring pages</span>
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 absolute left-md text-light-on-surface-variant"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search albums, songs, programs..."
              className="w-full rounded-full pl-3xl pr-md py-md bg-warm-cream border border-cream-border text-body-md text-deep-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:border-deep-charcoal"
            />
          </div>
        </label>

        {/* Filter Chips */}
        <div
          className="flex items-center gap-sm overflow-x-auto pb-xs"
          role="tablist"
          aria-label="Search Scope"
        >
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'all'}
            onClick={() => setScope('all')}
            className={cn(
              'px-lg py-xs rounded-full font-label text-label-md shrink-0 transition-colors',
              scope === 'all'
                ? 'bg-deep-charcoal text-on-deep-charcoal'
                : 'bg-warm-cream text-deep-charcoal border border-cream-border'
            )}
          >
            All
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'jim-valley'}
            onClick={() => setScope('jim-valley')}
            className={cn(
              'px-lg py-xs rounded-full font-label text-label-md shrink-0 transition-colors',
              scope === 'jim-valley'
                ? 'bg-deep-charcoal text-on-deep-charcoal'
                : 'bg-warm-cream text-deep-charcoal border border-cream-border'
            )}
          >
            Jim Valley
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'rainbow-planet'}
            onClick={() => setScope('rainbow-planet')}
            className={cn(
              'px-lg py-xs rounded-full font-label text-label-md shrink-0 transition-colors',
              scope === 'rainbow-planet'
                ? 'bg-rainbow-purple text-on-rainbow-purple'
                : 'bg-soft-lavender text-rainbow-purple'
            )}
          >
            Rainbow Planet
          </button>
        </div>

        {totalCount === 0 && (
          <EmptyState
            title="No results found"
            description={`No matches for "${query}". Try searching for "Hidden Gems", "Assembly", or "Rainbow".`}
          />
        )}

        {/* Results: Jim Valley */}
        {jvResults.length > 0 && (
          <section className="flex flex-col gap-md">
            <h2 className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
              Jim Valley
            </h2>
            <div className="flex flex-col gap-sm">
              {jvResults.map((album) => (
                <Link
                  key={album.id}
                  to={`/jim-valley/albums/${album.slug}`}
                  className="bg-warm-cream rounded-md border border-cream-border p-md flex items-center gap-md hover:border-muted-gold transition-colors"
                >
                  <img
                    src={album.artwork}
                    alt={album.title}
                    className="w-12 h-12 rounded object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-headline text-headline-md text-deep-charcoal truncate">
                      {album.title} ({album.releaseYear})
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      Adult Contemporary Album • ${album.price.toFixed(2)}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-light-on-surface-variant shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Results: Rainbow Planet */}
        {rpResults.length > 0 && (
          <section className="flex flex-col gap-md">
            <h2 className="font-label text-label-md text-rainbow-purple uppercase tracking-wider">
              Rainbow Planet
            </h2>
            <div className="flex flex-col gap-sm">
              {rpResults.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className={cn(
                    'rounded-xl p-md flex items-center justify-between gap-md hover:opacity-95 transition-opacity',
                    item.cardClass
                  )}
                >
                  <div className="min-w-0">
                    <h3 className={cn('font-playful text-playful-sm truncate', item.titleClass)}>
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm">{item.subtitle}</p>
                  </div>
                  <ChevronRight className={cn('w-5 h-5 shrink-0', item.chevronClass)} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </AppShell>
  );
}
