import { useMemo, useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import { RAINBOW_PLANET_PRODUCTS } from '@/data/products';
import { cn } from '@/lib/utils';

type StoreFilter = 'all' | 'cd' | 'book' | 'dvd-poster';

const STORE_FILTERS: { key: StoreFilter; label: string; idleClass: string }[] = [
  { key: 'all', label: 'All', idleClass: 'bg-soft-lavender text-rainbow-purple' },
  { key: 'cd', label: 'CDs', idleClass: 'bg-soft-lavender text-rainbow-purple' },
  { key: 'book', label: 'Books', idleClass: 'bg-sky-tint text-on-sky-tint' },
  { key: 'dvd-poster', label: 'DVD & Posters', idleClass: 'bg-sunshine-tint text-on-sunshine-tint' },
];

export function RainbowStorePage() {
  const [filter, setFilter] = useState<StoreFilter>('all');
  const { addProduct } = useCart();
  const { showToast } = useToast();

  const cds = useMemo(
    () => RAINBOW_PLANET_PRODUCTS.filter((p) => p.category === 'cd'),
    []
  );
  const others = useMemo(
    () =>
      RAINBOW_PLANET_PRODUCTS.filter((p) => {
        if (filter === 'book') return p.category === 'book';
        if (filter === 'dvd-poster') return p.category === 'dvd' || p.category === 'poster';
        return p.category !== 'cd';
      }),
    [filter]
  );

  const showCds = filter === 'all' || filter === 'cd';
  const showOthers = filter === 'all' || filter === 'book' || filter === 'dvd-poster';

  return (
    <AppShell surface="rainbow-planet">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <section className="flex flex-col gap-xs">
          <h1 className="font-playful text-playful-lg text-rainbow-purple">
            Rainbow Planet Store
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Children&apos;s CDs, Music in Motion DVD, Big Books, Student Books, and Posters.
          </p>
        </section>

        {/* Category Chips */}
        <div className="flex items-center gap-sm overflow-x-auto pb-xs">
          {STORE_FILTERS.map((chip) => {
            const active = filter === chip.key;
            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setFilter(chip.key)}
                className={cn(
                  'px-lg py-xs rounded-full font-label text-label-md shrink-0 transition-colors',
                  active ? 'bg-rainbow-purple text-on-rainbow-purple' : chip.idleClass
                )}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Featured CDs */}
        {showCds && (
          <section className="flex flex-col gap-md">
            <h2 className="font-playful text-playful-md text-deep-charcoal">
              Children&apos;s CDs
            </h2>
            {cds.map((product, idx) => (
              <article
                key={product.id}
                className={cn(
                  'rounded-xl p-md flex items-center gap-md',
                  product.tintClass
                )}
              >
                {product.image && (
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-16 h-16 rounded-md object-cover shrink-0"
                    loading="lazy"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h3
                    className={cn(
                      'font-playful text-playful-sm',
                      idx === 0 ? 'text-rainbow-purple' : 'text-deep-charcoal'
                    )}
                  >
                    {product.title}
                  </h3>
                  <p
                    className={cn(
                      'font-body text-body-sm',
                      idx !== 0 && 'text-light-on-surface-variant'
                    )}
                  >
                    {product.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addProduct(product, 1);
                    showToast(`Added ${product.title} to cart`);
                  }}
                  className={cn(
                    'px-md py-xs rounded-full font-label text-label-md shrink-0',
                    idx === 0
                      ? 'bg-rainbow-purple text-on-rainbow-purple'
                      : 'bg-soft-lavender text-rainbow-purple'
                  )}
                >
                  {product.buttonLabel}
                </button>
              </article>
            ))}
          </section>
        )}

        {/* Books, DVD & Posters */}
        {showOthers && (
          <section className="flex flex-col gap-md">
            <h2 className="font-playful text-playful-md text-deep-charcoal">
              Books, DVD &amp; Posters
            </h2>
            {others.map((product) => (
              <article
                key={product.id}
                className={cn(
                  'rounded-xl p-lg flex items-center gap-md',
                  product.tintClass
                )}
              >
                {product.image && (
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-16 h-16 rounded-md object-cover shrink-0 bg-rp-warm-white/60"
                    loading="lazy"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-playful text-playful-sm truncate">{product.title}</h3>
                  <p className="font-body text-body-sm tabular-nums">{product.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addProduct(product, 1);
                    showToast(`Added ${product.title} to cart`);
                  }}
                  className="px-md py-xs rounded-full bg-rp-warm-white text-deep-charcoal font-label text-label-md shrink-0"
                >
                  {product.buttonLabel}
                </button>
              </article>
            ))}
          </section>
        )}
      </main>
    </AppShell>
  );
}
