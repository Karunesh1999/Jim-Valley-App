import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Heart, Search } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { EmptyState } from '@/components/shared/PageStates';
import { useToast } from '@/contexts/ToastContext';
import { TEACHER_RESOURCES } from '@/data/resources';
import { cn, downloadTextFile } from '@/lib/utils';
import type { TeacherCategory, TeacherResource } from '@/types';

const FAVORITES_KEY = 'jv-rp-teacher-favorites';

const CATEGORY_TABS: { key: 'all' | 'saved' | TeacherCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'lyrics', label: 'Lyrics' },
  { key: 'movements', label: 'Movements' },
  { key: 'lesson-plans', label: 'Lesson Plans' },
  { key: 'posters', label: 'Posters' },
  { key: 'workshops', label: 'Workshops' },
  { key: 'saved', label: 'Saved' },
];

export function TeachersResourcesPage() {
  const { category } = useParams<{ category?: string }>();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<'all' | 'saved' | TeacherCategory>('all');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(FAVORITES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (
      category === 'lyrics' ||
      category === 'movements' ||
      category === 'lesson-plans' ||
      category === 'posters' ||
      category === 'workshops'
    ) {
      setActiveTab(category);
    } else {
      setActiveTab('all');
    }
  }, [category]);

  useEffect(() => {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved resources' : 'Saved to your resources', 'info');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleDownload = (resource: TeacherResource) => {
    const filename = `${resource.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    downloadTextFile(filename, resource.contentText);
    showToast(`Downloaded ${resource.title}`);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TEACHER_RESOURCES.filter((res) => {
      if (activeTab === 'saved' && !favorites.includes(res.id)) return false;
      if (activeTab !== 'all' && activeTab !== 'saved' && res.category !== activeTab) {
        return false;
      }
      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.subtitle.toLowerCase().includes(q) ||
        res.contentText.toLowerCase().includes(q)
      );
    });
  }, [activeTab, favorites, query]);

  const pageTitle =
    category === 'lesson-plans'
      ? 'Lesson Plans'
      : category === 'posters'
        ? 'Educational Posters'
        : category === 'workshops'
          ? 'Workshop Guides'
          : 'Lyrics & Movements';

  return (
    <AppShell
      surface="rainbow-planet"
      showBottomNav={false}
      customHeader={
        <ContextualHeader
          title={pageTitle}
          backTo="/rainbow-planet/teachers"
          backLabel="Back to Teachers Hub"
          variant="rainbow-planet"
          centered
        />
      }
    >
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-xl">
        {/* Search */}
        <label className="relative flex items-center">
          <span className="sr-only">Search teacher resources</span>
          <Search
            className="w-4 h-4 absolute left-md text-light-on-surface-variant"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lyrics, movements, lesson plans..."
            className="w-full rounded-full pl-3xl pr-md py-md bg-soft-lavender/60 border border-lavender-border text-body-md text-deep-charcoal placeholder:text-light-on-surface-variant focus:outline-none focus:border-rainbow-purple"
          />
        </label>

        {/* Filter Chips */}
        <div className="flex items-center gap-sm overflow-x-auto pb-xs">
          {CATEGORY_TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  'px-lg py-xs rounded-full font-label text-label-md shrink-0 transition-colors',
                  active
                    ? 'bg-rainbow-purple text-on-rainbow-purple'
                    : 'bg-soft-lavender text-rainbow-purple'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Resource List */}
        <section className="flex flex-col gap-md">
          <h2 className="font-playful text-playful-md text-deep-charcoal">
            Rainbow Planet Resources
          </h2>

          {filtered.length === 0 ? (
            <EmptyState
              title="No matching resources"
              description="Try a different search term or category filter."
            />
          ) : (
            <div className="flex flex-col gap-sm">
              {filtered.map((res) => {
                const isFav = favorites.includes(res.id);
                const isExpanded = expandedId === res.id;
                return (
                  <article
                    key={res.id}
                    className={cn(
                      'rounded-xl border border-lavender-border p-md flex flex-col gap-sm',
                      res.featured
                        ? 'bg-soft-lavender text-on-soft-lavender'
                        : 'bg-rp-warm-white'
                    )}
                  >
                    <div className="flex items-center justify-between gap-md">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : res.id)}
                        className="text-left flex-1 min-w-0"
                      >
                        <h3
                          className={cn(
                            'font-playful text-playful-sm',
                            res.featured ? 'text-rainbow-purple' : 'text-deep-charcoal'
                          )}
                        >
                          {res.title}
                        </h3>
                        <p
                          className={cn(
                            'font-body text-body-sm',
                            !res.featured && 'text-light-on-surface-variant'
                          )}
                        >
                          {res.subtitle}
                        </p>
                      </button>

                      <div className="flex items-center gap-xs shrink-0">
                        <button
                          type="button"
                          onClick={() => toggleFavorite(res.id)}
                          aria-label={isFav ? `Unsave ${res.title}` : `Save ${res.title}`}
                          className="w-8 h-8 rounded-full bg-rp-warm-white border border-lavender-border flex items-center justify-center text-rainbow-purple"
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={isFav ? 'currentColor' : 'none'}
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownload(res)}
                          aria-label={`Download ${res.title}`}
                          className={cn(
                            'px-md py-xs rounded-full font-label text-label-md',
                            res.featured
                              ? 'bg-rainbow-purple text-on-rainbow-purple'
                              : 'bg-soft-lavender text-rainbow-purple'
                          )}
                        >
                          Download
                        </button>
                      </div>
                    </div>

                    {isExpanded && (
                      <pre className="mt-xs p-md rounded-md bg-rp-warm-white border border-lavender-border font-body text-body-sm text-deep-charcoal whitespace-pre-wrap">
                        {res.contentText}
                      </pre>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </AppShell>
  );
}
