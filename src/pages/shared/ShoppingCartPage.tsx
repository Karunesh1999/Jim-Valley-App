import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { EmptyState } from '@/components/shared/PageStates';
import { useCart } from '@/contexts/CartContext';

export function ShoppingCartPage() {
  const { items, subtotal, shippingTotal, total, updateQuantity, removeItem } = useCart();

  const jvItems = items.filter((i) => i.brand === 'jim-valley');
  const rpItems = items.filter((i) => i.brand === 'rainbow-planet');

  return (
    <AppShell
      surface="jim-valley"
      showBottomNav={false}
      customHeader={<ContextualHeader title="Your Cart" backLabel="Back" />}
    >
      <main className="flex-1 px-xl py-2xl flex flex-col justify-between gap-2xl">
        {items.length === 0 ? (
          <EmptyState
            title="Your cart is empty"
            description="Browse Jim Valley's autographed CDs or Rainbow Planet's children's music and books."
            action={
              <div className="flex flex-col sm:flex-row gap-sm w-full pt-sm">
                <Link
                  to="/jim-valley/shop"
                  className="flex-1 py-sm px-lg rounded-full bg-deep-charcoal text-on-deep-charcoal font-label text-label-md text-center"
                >
                  Jim Valley Shop
                </Link>
                <Link
                  to="/rainbow-planet/store"
                  className="flex-1 py-sm px-lg rounded-full bg-soft-lavender text-rainbow-purple font-label text-label-md text-center"
                >
                  Rainbow Planet Store
                </Link>
              </div>
            }
          />
        ) : (
          <>
            <div className="flex flex-col gap-xl">
              {jvItems.length > 0 && (
                <section className="flex flex-col gap-sm">
                  <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
                    Jim Valley
                  </span>
                  {jvItems.map((item) => (
                    <div
                      key={item.productId}
                      className="bg-warm-cream rounded-md border border-cream-border p-md flex items-center gap-md"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-16 rounded object-cover shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h2 className="font-headline text-headline-md text-deep-charcoal truncate">
                          {item.title}
                        </h2>
                        <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                          ${item.price.toFixed(2)} each • Free shipping
                        </p>
                      </div>
                      <div className="flex items-center gap-xs shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="w-7 h-7 rounded-full bg-warm-white border border-cream-border flex items-center justify-center text-deep-charcoal"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-label text-label-md px-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="w-7 h-7 rounded-full bg-warm-white border border-cream-border flex items-center justify-center text-deep-charcoal"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          aria-label={`Remove ${item.title}`}
                          className="w-7 h-7 rounded-full text-light-on-surface-variant hover:text-error flex items-center justify-center"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </section>
              )}

              {rpItems.length > 0 && (
                <section className="flex flex-col gap-sm">
                  <span className="font-label text-label-md text-rainbow-purple uppercase tracking-wider">
                    Rainbow Planet
                  </span>
                  {rpItems.map((item) => (
                    <div
                      key={item.productId}
                      className="bg-soft-lavender rounded-xl border border-lavender-border p-md flex items-center gap-md"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-16 h-16 rounded object-cover shrink-0"
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <h2 className="font-playful text-playful-sm text-rainbow-purple truncate">
                          {item.title}
                        </h2>
                        <p className="font-body text-body-sm text-on-soft-lavender tabular-nums">
                          ${item.price.toFixed(2)} each • $2.00 shipping
                        </p>
                      </div>
                      <div className="flex items-center gap-xs shrink-0">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="w-7 h-7 rounded-full bg-rp-warm-white border border-lavender-border flex items-center justify-center text-rainbow-purple"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="font-label text-label-md px-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="w-7 h-7 rounded-full bg-rp-warm-white border border-lavender-border flex items-center justify-center text-rainbow-purple"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          aria-label={`Remove ${item.title}`}
                          className="w-7 h-7 rounded-full text-on-soft-lavender/70 hover:text-error flex items-center justify-center"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </section>
              )}
            </div>

            {/* Summary & Checkout CTA */}
            <section className="border-t border-cream-border pt-xl flex flex-col gap-lg">
              <div className="flex flex-col gap-xs">
                <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>Items Subtotal</span>
                  <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-body text-body-md text-light-on-surface-variant">
                  <span>Shipping (Jim Valley CD free)</span>
                  <span className="tabular-nums">${shippingTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-headline text-headline-md text-deep-charcoal pt-xs">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>
              <Link
                to="/shared/checkout"
                className="w-full py-md px-xl rounded-full bg-deep-charcoal text-on-deep-charcoal text-center font-label text-label-lg"
              >
                Proceed to Checkout
              </Link>
            </section>
          </>
        )}
      </main>
    </AppShell>
  );
}
