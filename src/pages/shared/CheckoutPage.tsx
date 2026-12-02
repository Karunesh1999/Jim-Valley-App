import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { useCart } from '@/contexts/CartContext';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Please enter recipient name for autograph'),
  address: z.string().min(5, 'Please enter a street address'),
  paymentMethod: z.enum(['card', 'paypal']),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export function CheckoutPage() {
  const navigate = useNavigate();
  const { total, clearCart } = useCart();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'card',
    },
  });

  const onSubmit = () => {
    clearCart();
    navigate('/shared/confirmation', {
      state: {
        type: 'order',
      },
    });
  };

  return (
    <AppShell
      surface="jim-valley"
      showBottomNav={false}
      customHeader={<ContextualHeader title="Checkout" backTo="/shared/cart" backLabel="Back to Cart" />}
    >
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-xl">
          <section className="flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-deep-charcoal">Shipping Details</h2>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-deep-charcoal">
                Full Name (for autograph)
              </span>
              <input
                type="text"
                placeholder="Recipient name"
                {...register('fullName')}
                className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal focus:outline-none focus:border-deep-charcoal"
              />
              {errors.fullName && (
                <span className="font-body text-body-sm text-error">{errors.fullName.message}</span>
              )}
            </label>
            <label className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-deep-charcoal">Street Address</span>
              <input
                type="text"
                placeholder="123 Pacific Ave"
                {...register('address')}
                className="w-full rounded px-md py-md bg-warm-white border border-cream-border text-body-md text-deep-charcoal focus:outline-none focus:border-deep-charcoal"
              />
              {errors.address && (
                <span className="font-body text-body-sm text-error">{errors.address.message}</span>
              )}
            </label>
          </section>

          <section className="flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-deep-charcoal">Payment Method</h2>
            <div className="bg-warm-cream rounded-md border border-cream-border p-md flex flex-col gap-sm">
              <label className="flex items-center gap-md cursor-pointer">
                <input
                  type="radio"
                  value="card"
                  {...register('paymentMethod')}
                  className="text-deep-charcoal focus:ring-deep-charcoal"
                />
                <span className="font-label text-label-lg text-deep-charcoal">
                  Credit or Debit Card
                </span>
              </label>
              <label className="flex items-center gap-md cursor-pointer">
                <input
                  type="radio"
                  value="paypal"
                  {...register('paymentMethod')}
                  className="text-deep-charcoal focus:ring-deep-charcoal"
                />
                <span className="font-label text-label-lg text-deep-charcoal">PayPal Checkout</span>
              </label>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                No PayPal account required to pay by credit card. Payment processing is handled externally upon backend integration.
              </p>
            </div>
          </section>

          {total > 0 && (
            <div className="flex justify-between font-headline text-headline-md text-deep-charcoal border-t border-cream-border pt-md">
              <span>Order Total</span>
              <span className="tabular-nums">${total.toFixed(2)}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-md px-xl rounded-full bg-deep-charcoal text-on-deep-charcoal font-label text-label-lg"
          >
            Place Order
          </button>
        </form>
      </main>
    </AppShell>
  );
}
