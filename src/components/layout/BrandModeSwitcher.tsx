import { useBrandMode } from '@/contexts/BrandModeContext';
import { cn } from '@/lib/utils';

export function BrandModeSwitcher() {
  const { mode, switchMode } = useBrandMode();
  const isRainbow = mode === 'rainbow-planet';

  return (
    <div
      role="tablist"
      aria-label="Brand Mode Switcher"
      className={cn(
        'grid grid-cols-2 p-xs rounded-full border transition-colors duration-mode-switch ease-mode-switch',
        isRainbow
          ? 'bg-soft-lavender border-lavender-border'
          : 'bg-warm-cream border-cream-border'
      )}
    >
      <button
        type="button"
        role="tab"
        aria-selected={!isRainbow}
        onClick={() => switchMode('jim-valley')}
        className={cn(
          'py-sm px-md rounded-full text-center font-label text-label-md transition-colors duration-mode-switch ease-mode-switch',
          !isRainbow
            ? 'bg-deep-charcoal text-on-deep-charcoal'
            : 'text-on-soft-lavender hover:text-rainbow-purple'
        )}
      >
        Jim Valley
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={isRainbow}
        onClick={() => switchMode('rainbow-planet')}
        className={cn(
          'py-sm px-md rounded-full text-center font-label text-label-md transition-colors duration-mode-switch ease-mode-switch',
          isRainbow
            ? 'bg-rainbow-purple text-on-rainbow-purple'
            : 'text-light-on-surface-variant hover:text-deep-charcoal'
        )}
      >
        Rainbow Planet
      </button>
    </div>
  );
}
