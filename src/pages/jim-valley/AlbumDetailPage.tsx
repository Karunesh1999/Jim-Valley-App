import { Link, useParams } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { EmptyState } from '@/components/shared/PageStates';
import { useCart } from '@/contexts/CartContext';
import { useToast } from '@/contexts/ToastContext';
import { getAlbumBySlug } from '@/data/albums';
import { JIM_VALLEY_PRODUCTS } from '@/data/products';

export function AlbumDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const album = slug ? getAlbumBySlug(slug) : undefined;
  const { addProduct, itemCount } = useCart();
  const { showToast } = useToast();

  if (!album) {
    return (
      <AppShell
        surface="jim-valley"
        showBottomNav={false}
        customHeader={
          <ContextualHeader
            title="Album Not Found"
            backTo="/jim-valley/music"
            backLabel="Back to Discography"
            centered
          />
        }
      >
        <main className="flex-1 px-xl py-2xl">
          <EmptyState
            title="Album not found"
            description="We could not find that release in Jim Valley's catalog."
            action={
              <Link
                to="/jim-valley/music"
                className="py-sm px-xl rounded-full bg-deep-charcoal text-on-deep-charcoal font-label text-label-md"
              >
                View Discography
              </Link>
            }
          />
        </main>
      </AppShell>
    );
  }

  const handleOrderCd = () => {
    const product = JIM_VALLEY_PRODUCTS.find((p) => p.albumSlug === album.slug);
    if (product) {
      addProduct(product, 1);
      showToast(`Added ${album.title} CD to cart`);
    }
  };

  const platforms = [
    { label: 'Spotify', url: album.streamingLinks.spotify },
    { label: 'Apple Music', url: album.streamingLinks.appleMusic },
    { label: 'Amazon Music', url: album.streamingLinks.amazonMusic },
    { label: 'Tidal', url: album.streamingLinks.tidal },
  ];

  return (
    <AppShell
      surface="jim-valley"
      showBottomNav={false}
      customHeader={
        <ContextualHeader
          title="Album Details"
          backTo="/jim-valley/music"
          backLabel="Back to Discography"
          centered
          rightSlot={
            <Link
              to="/shared/cart"
              aria-label="Shopping Cart"
              className="relative w-9 h-9 rounded-full bg-warm-cream border border-cream-border flex items-center justify-center text-deep-charcoal shrink-0"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-deep-charcoal text-on-deep-charcoal text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {itemCount}
                </span>
              )}
            </Link>
          }
        />
      }
    >
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        {/* Album Artwork & Title */}
        <section className="flex flex-col items-center text-center gap-lg">
          <img
            src={album.artwork}
            alt={`${album.title} album cover`}
            className="w-56 h-56 rounded-md object-cover border border-cream-border"
          />
          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-on-gold-tint bg-gold-tint px-md py-xs rounded-full self-center">
              {album.releaseBadge}
            </span>
            <h1 className="font-headline text-display-lg-mobile text-deep-charcoal">
              {album.title}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {album.subtitle}
            </p>
          </div>
        </section>

        {/* Order Action */}
        <section className="bg-warm-cream rounded-md border border-cream-border p-lg flex items-center justify-between gap-md">
          <div>
            <p className="font-headline text-headline-md text-deep-charcoal tabular-nums">
              ${album.price.toFixed(2)}
            </p>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {album.shippingNote}
            </p>
          </div>
          <button
            type="button"
            onClick={handleOrderCd}
            className="py-sm px-xl rounded-full bg-deep-charcoal text-on-deep-charcoal shrink-0 whitespace-nowrap font-label text-label-lg hover:opacity-90 transition-opacity"
          >
            Order CD
          </button>
        </section>

        {/* Story */}
        <section className="flex flex-col gap-sm">
          <h2 className="font-headline text-headline-md text-deep-charcoal">
            {album.aboutHeading}
          </h2>
          <p className="font-body text-body-md text-deep-charcoal text-pretty">
            {album.description}
          </p>
        </section>

        {/* Track Listing (when available) */}
        {album.tracks && album.tracks.length > 0 && (
          <section className="flex flex-col gap-sm">
            <h2 className="font-headline text-headline-md text-deep-charcoal">
              {album.tracksHeading ?? 'Track Listing'}
            </h2>
            <ol className="grid grid-cols-1 divide-y divide-cream-border border-y border-cream-border">
              {album.tracks.map((track) => (
                <li
                  key={track.number}
                  className="py-sm flex items-center justify-between gap-md"
                >
                  <span className="font-body text-body-md text-deep-charcoal">
                    {track.number}. {track.title}
                  </span>
                  {track.note && (
                    <span className="font-body text-body-sm text-light-on-surface-variant shrink-0">
                      {track.note}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Streaming Links */}
        <section className="flex flex-col gap-sm">
          <h2 className="font-headline text-headline-md text-deep-charcoal">Listen On</h2>
          <div className="grid grid-cols-2 gap-sm">
            {platforms.map((platform) => (
              <a
                key={platform.label}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="py-sm px-md rounded border border-cream-border bg-warm-white text-center font-label text-label-md text-deep-charcoal hover:border-muted-gold transition-colors duration-state-change"
              >
                {platform.label}
              </a>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
