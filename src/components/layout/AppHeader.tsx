import { Link } from 'react-router-dom';
import { Search, ShoppingBag } from 'lucide-react';
import { useBrandMode } from '@/contexts/BrandModeContext';
import { useCart } from '@/contexts/CartContext';
import { BrandModeSwitcher } from './BrandModeSwitcher';
import { cn } from '@/lib/utils';

export function AppHeader() {
  const { mode } = useBrandMode();
  const { itemCount } = useCart();
  const isRainbow = mode === 'rainbow-planet';

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b px-xl py-md flex flex-col gap-md transition-colors duration-mode-switch ease-mode-switch',
        isRainbow
          ? 'bg-rp-warm-white border-lavender-border'
          : 'bg-warm-white border-cream-border'
      )}
    >
      <div className="flex items-center justify-between gap-md">
        <Link
          to="/"
          className={cn(
            isRainbow
              ? 'font-playful text-playful-md text-rainbow-purple'
              : 'font-headline text-headline-md text-deep-charcoal'
          )}
        >
          {isRainbow ? 'Rainbow Planet' : 'Jim Valley'}
        </Link>

        <div className="flex items-center gap-sm">
          <Link
            to="/shared/search"
            aria-label="Search"
            className={cn(
              'w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-state-change',
              isRainbow
                ? 'bg-soft-lavender border-lavender-border text-rainbow-purple hover:border-rainbow-purple'
                : 'bg-warm-cream border-cream-border text-deep-charcoal hover:border-muted-gold'
            )}
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </Link>

          <Link
            to="/shared/cart"
            aria-label="Shopping Cart"
            className={cn(
              'relative w-9 h-9 rounded-full border flex items-center justify-center transition-colors duration-state-change',
              isRainbow
                ? 'bg-soft-lavender border-lavender-border text-rainbow-purple hover:border-rainbow-purple'
                : 'bg-warm-cream border-cream-border text-deep-charcoal hover:border-muted-gold'
            )}
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            {itemCount > 0 && (
              <span
                className={cn(
                  'absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center tabular-nums',
                  isRainbow
                    ? 'bg-rainbow-purple text-on-rainbow-purple'
                    : 'bg-deep-charcoal text-on-deep-charcoal'
                )}
              >
                {itemCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      <BrandModeSwitcher />
    </header>
  );
}
