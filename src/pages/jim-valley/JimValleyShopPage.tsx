import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import { JIM_VALLEY_PRODUCTS } from '@/data/products';
import { jimValleyAssets } from '@/data/assets';
import { cn } from '@/lib/utils';

export function JimValleyShopPage() {
  const { addProduct, addCustomItem } = useCart();
  const { showToast } = useToast();
  const [bundleOpen, setBundleOpen] = useState(false);
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    'hidden-gems',
    'toward-the-sacred',
    'sit-upon-the-moon',
  ]);

  const toggleBundleAlbum = (slug: string) => {
    setSelectedSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), slug];
      }
      return [...prev, slug];
    });
  };

  const handleAddBundle = () => {
    if (selectedSlugs.length !== 3) return;
    const titles = selectedSlugs
      .map((s) => JIM_VALLEY_PRODUCTS.find((p) => p.albumSlug === s)?.title.replace(/\s*\(\d+\)/, ''))
      .filter(Boolean)
      .join(', ');

    addCustomItem({
      productId: `jv-3cd-bundle-${selectedSlugs.slice().sort().join('-')}`,
      brand: 'jim-valley',
      title: '3-CD Bundle Offer',
      subtitle: `${titles} • Autographed`,
      price: 35,
      shippingCost: 0,
      image: jimValleyAssets.hiddenGemsCover,
    });
    setBundleOpen(false);
    showToast('Added 3-CD Bundle ($35.00) to cart');
  };

  return (
    <AppShell surface="jim-valley">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <section className="flex flex-col gap-xs">
          <h1 className="font-headline text-display-lg-mobile text-deep-charcoal">Music Shop</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Every CD is personally autographed by Jim Valley with free shipping.
          </p>
        </section>

        {/* Special 3-CD Combo Offer */}
        <section className="bg-gold-tint text-on-gold-tint rounded-md p-lg flex flex-col gap-sm">
          <div className="flex items-center justify-between gap-md">
            <h2 className="font-headline text-headline-md">3-CD Bundle Offer</h2>
            <span className="font-label text-label-lg tabular-nums">$35.00</span>
          </div>
          <p className="font-body text-body-sm">
            Choose any 3 Adult Contemporary CDs—autographed by Jim, plus free postage.
          </p>
          <button
            type="button"
            onClick={() => setBundleOpen((v) => !v)}
            className="py-sm px-lg rounded-full bg-deep-charcoal text-on-deep-charcoal font-label text-label-md self-start"
          >
            {bundleOpen ? 'Close Selector' : 'Select 3 CDs'}
          </button>

          {bundleOpen && (
            <div className="mt-sm pt-md border-t border-on-gold-tint/15 flex flex-col gap-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md">
                  Pick 3 CDs ({selectedSlugs.length}/3 selected)
                </span>
                <button
                  type="button"
                  onClick={() => setBundleOpen(false)}
                  aria-label="Close bundle selector"
                  className="p-xs rounded-full hover:bg-warm-white/50"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex flex-col gap-xs">
                {JIM_VALLEY_PRODUCTS.map((product) => {
                  const slug = product.albumSlug ?? product.id;
                  const isSelected = selectedSlugs.includes(slug);
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => toggleBundleAlbum(slug)}
                      className={cn(
                        'w-full text-left px-md py-sm rounded bg-warm-white border flex items-center justify-between gap-sm transition-colors',
                        isSelected ? 'border-deep-charcoal' : 'border-cream-border'
                      )}
                    >
                      <span className="font-body text-body-sm text-deep-charcoal">
                        {product.title}
                      </span>
                      <span
                        className={cn(
                          'w-5 h-5 rounded-full flex items-center justify-center border',
                          isSelected
                            ? 'bg-deep-charcoal text-on-deep-charcoal border-deep-charcoal'
                            : 'border-cream-border'
                        )}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                disabled={selectedSlugs.length !== 3}
                onClick={handleAddBundle}
                className="w-full py-sm px-lg rounded-full bg-deep-charcoal text-on-deep-charcoal font-label text-label-md disabled:opacity-40"
              >
                Add 3-CD Bundle — $35.00
              </button>
            </div>
          )}
        </section>

        {/* Individual CDs */}
        <section className="flex flex-col gap-md">
          {JIM_VALLEY_PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="bg-warm-white rounded-md border border-cream-border p-lg flex items-center gap-lg"
            >
              {product.image && (
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-20 h-20 rounded object-cover shrink-0"
                  loading="lazy"
                />
              )}
              <div className="flex-1 flex flex-col gap-xs min-w-0">
                <h3 className="font-headline text-headline-md text-deep-charcoal truncate">
                  {product.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {product.subtitle}
                </p>
                <div className="flex items-center gap-sm pt-xs">
                  <button
                    type="button"
                    onClick={() => {
                      addProduct(product, 1);
                      showToast(`Added ${product.title} to cart`);
                    }}
                    className="py-xs px-lg rounded-full bg-deep-charcoal text-on-deep-charcoal font-label text-label-md"
                  >
                    Add to Cart
                  </button>
                  {product.albumSlug && (
                    <Link
                      to={`/jim-valley/albums/${product.albumSlug}`}
                      className="font-label text-label-md text-light-on-surface-variant hover:text-deep-charcoal"
                    >
                      Details
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </AppShell>
  );
}
