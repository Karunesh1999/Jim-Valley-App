import { useState } from 'react';
import { format, parseISO } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

interface DatePickerProps {
  id?: string;
  value?: string;
  onChange: (isoDate: string) => void;
  placeholder?: string;
  variant?: 'jim-valley' | 'rainbow-planet';
}

export function DatePicker({
  id,
  value,
  onChange,
  placeholder = 'Pick a date',
  variant = 'jim-valley',
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const selectedDate = value ? parseISO(value) : undefined;
  const isRainbow = variant === 'rainbow-planet';

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          className={cn(
            'flex h-11 w-full items-center justify-between gap-sm rounded border px-md py-sm text-left font-body text-body-md transition-colors focus:outline-none',
            isRainbow
              ? 'rounded-md bg-rp-warm-white border-lavender-border focus:border-rainbow-purple'
              : 'bg-warm-white border-cream-border focus:border-deep-charcoal',
            selectedDate ? 'text-deep-charcoal' : 'text-light-on-surface-variant'
          )}
        >
          <span className="truncate">
            {selectedDate ? format(selectedDate, 'PPP') : placeholder}
          </span>
          <CalendarIcon
            className={cn(
              'h-4 w-4 shrink-0',
              isRainbow ? 'text-rainbow-purple' : 'text-light-on-surface-variant'
            )}
            aria-hidden="true"
          />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className={cn(
          isRainbow ? 'bg-rp-warm-white border-lavender-border' : 'bg-warm-white border-cream-border'
        )}
      >
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => {
            onChange(date ? format(date, 'yyyy-MM-dd') : '');
            setOpen(false);
          }}
          classNames={
            isRainbow
              ? {
                  selected:
                    '[&>button]:bg-rainbow-purple [&>button]:text-on-rainbow-purple [&>button]:hover:bg-rainbow-purple',
                  day_button:
                    'h-8 w-8 rounded-full flex items-center justify-center hover:bg-soft-lavender transition-colors focus:outline-none',
                }
              : undefined
          }
          autoFocus
        />
      </PopoverContent>
    </Popover>
  );
}
