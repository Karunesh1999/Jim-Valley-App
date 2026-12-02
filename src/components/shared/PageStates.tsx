import React from 'react';
import { Loader2, SearchX } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LoadingState({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-4xl px-xl gap-md text-center">
      <Loader2 className="w-7 h-7 animate-spin text-muted-gold" aria-hidden="true" />
      <p className="font-body text-body-md text-light-on-surface-variant">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-cream-border bg-warm-cream/60 p-2xl flex flex-col items-center text-center gap-md">
      <SearchX className="w-8 h-8 text-light-on-surface-variant" aria-hidden="true" />
      <div className="flex flex-col gap-xs">
        <h2 className="font-headline text-headline-md text-deep-charcoal">{title}</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function SectionHeader({
  title,
  action,
  variant = 'jim-valley',
}: {
  title: string;
  action?: React.ReactNode;
  variant?: 'jim-valley' | 'rainbow-planet';
}) {
  return (
    <div className="flex items-baseline justify-between gap-md">
      <h2
        className={cn(
          variant === 'rainbow-planet'
            ? 'font-playful text-playful-md text-deep-charcoal'
            : 'font-headline text-headline-md text-deep-charcoal'
        )}
      >
        {title}
      </h2>
      {action}
    </div>
  );
}
