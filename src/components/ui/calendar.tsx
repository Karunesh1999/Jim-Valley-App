import * as React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DayPicker } from 'react-day-picker';
import { cn } from '@/lib/utils';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-md w-full max-w-[310px]', className)}
      classNames={{
        months: 'flex flex-col gap-md',
        month: 'flex flex-col gap-md w-full',
        month_caption: 'flex justify-center pt-xs relative items-center',
        caption_label: 'font-label text-label-lg text-deep-charcoal',
        nav: 'flex items-center gap-xs',
        button_previous:
          'absolute left-1 top-0 h-8 w-8 rounded-full border border-cream-border bg-warm-cream/60 flex items-center justify-center text-deep-charcoal hover:bg-warm-cream',
        button_next:
          'absolute right-1 top-0 h-8 w-8 rounded-full border border-cream-border bg-warm-cream/60 flex items-center justify-center text-deep-charcoal hover:bg-warm-cream',
        month_grid: 'w-full border-collapse',
        weekdays: 'grid grid-cols-7',
        weekday:
          'text-light-on-surface-variant font-label text-label-sm text-center py-xs',
        week: 'grid grid-cols-7 mt-xs',
        day: 'h-9 w-full flex items-center justify-center p-0 font-body text-body-sm',
        day_button:
          'h-8 w-8 rounded-full flex items-center justify-center hover:bg-warm-cream transition-colors focus:outline-none',
        selected:
          '[&>button]:bg-deep-charcoal [&>button]:text-on-deep-charcoal [&>button]:hover:bg-deep-charcoal',
        today: '[&>button]:border [&>button]:border-muted-gold',
        outside: 'text-light-on-surface-variant/45',
        disabled: 'text-light-on-surface-variant/35 opacity-50',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === 'left' ? (
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          ),
      }}
      {...props}
    />
  );
}
