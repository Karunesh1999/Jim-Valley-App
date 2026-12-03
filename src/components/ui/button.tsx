import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-sm rounded-full font-label transition-colors duration-state-change focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-deep-charcoal text-on-deep-charcoal hover:opacity-90',
        rainbow: 'bg-rainbow-purple text-on-rainbow-purple hover:opacity-90',
        secondary: 'bg-warm-cream text-on-warm-cream border border-cream-border hover:border-muted-gold',
        lavender: 'bg-soft-lavender text-rainbow-purple border border-lavender-border hover:border-rainbow-purple',
      },
      size: {
        default: 'py-md px-xl text-[14px] leading-5 font-semibold',
        sm: 'py-xs px-lg text-[12px] leading-4 font-semibold',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = 'Button';

export { Button, buttonVariants };
