import { useNavigate } from 'react-router-dom';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AppShell } from '@/components/layout/AppShell';
import { ContextualHeader } from '@/components/layout/ContextualHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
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
    control,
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
            <div className="flex flex-col gap-xs">
              <Label htmlFor="checkout-name">Full Name (for autograph)</Label>
              <Input
                id="checkout-name"
                type="text"
                placeholder="Recipient name"
                {...register('fullName')}
              />
              {errors.fullName && (
                <span className="font-body text-body-sm text-error">{errors.fullName.message}</span>
              )}
            </div>
            <div className="flex flex-col gap-xs">
              <Label htmlFor="checkout-address">Street Address</Label>
              <Input
                id="checkout-address"
                type="text"
                placeholder="123 Pacific Ave"
                {...register('address')}
              />
              {errors.address && (
                <span className="font-body text-body-sm text-error">{errors.address.message}</span>
              )}
            </div>
          </section>

          <section className="flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-deep-charcoal">Payment Method</h2>
            <div className="bg-warm-cream rounded-md border border-cream-border p-md flex flex-col gap-sm">
              <Controller
                control={control}
                name="paymentMethod"
                render={({ field }) => (
                  <RadioGroup value={field.value} onValueChange={field.onChange}>
                    <div className="flex items-center gap-md">
                      <RadioGroupItem value="card" id="pay-card" />
                      <Label htmlFor="pay-card" className="text-label-lg cursor-pointer">
                        Credit or Debit Card
                      </Label>
                    </div>
                    <div className="flex items-center gap-md">
                      <RadioGroupItem value="paypal" id="pay-paypal" />
                      <Label htmlFor="pay-paypal" className="text-label-lg cursor-pointer">
                        PayPal Checkout
                      </Label>
                    </div>
                  </RadioGroup>
                )}
              />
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

          <Button type="submit" disabled={isSubmitting} className="w-full">
            Place Order
          </Button>
        </form>
      </main>
    </AppShell>
  );
}
