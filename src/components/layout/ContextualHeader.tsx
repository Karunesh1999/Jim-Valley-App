import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ContextualHeaderProps {
  title: string;
  backTo?: string;
  backLabel?: string;
  variant?: 'jim-valley' | 'rainbow-planet';
  rightSlot?: React.ReactNode;
  centered?: boolean;
}

export function ContextualHeader({
  title,
  backTo,
  backLabel = 'Back',
  variant = 'jim-valley',
  rightSlot,
  centered = false,
}: ContextualHeaderProps) {
  const navigate = useNavigate();
  const isRainbow = variant === 'rainbow-planet';

  const handleBack = () => {
    if (backTo) {
      navigate(backTo);
    } else {
      navigate(-1);
    }
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b px-xl py-md flex items-center gap-md',
        centered && 'justify-between',
        isRainbow
          ? 'bg-rp-warm-white border-lavender-border'
          : 'bg-warm-white border-cream-border'
      )}
    >
      <button
        type="button"
        onClick={handleBack}
        aria-label={backLabel}
        className={cn(
          'w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-state-change',
          isRainbow
            ? 'bg-soft-lavender border-lavender-border text-rainbow-purple hover:border-rainbow-purple'
            : 'bg-warm-cream border-cream-border text-deep-charcoal hover:border-muted-gold'
        )}
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
      </button>

      <h1
        className={cn(
          isRainbow
            ? 'font-playful text-playful-md text-rainbow-purple'
            : 'font-headline text-headline-md text-deep-charcoal',
          centered && 'truncate'
        )}
      >
        {title}
      </h1>

      {centered ? rightSlot ?? <span className="w-9 h-9 shrink-0" /> : rightSlot}
    </header>
  );
}
