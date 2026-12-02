import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  GraduationCap,
  Home,
  Library,
  Palette,
  Store,
  User,
} from 'lucide-react';
import { useBrandMode } from '@/contexts/BrandModeContext';
import { cn } from '@/lib/utils';

const JIM_VALLEY_NAV = [
  { to: '/jim-valley', label: 'Home', icon: Home, end: true },
  { to: '/jim-valley/about', label: 'About', icon: User, end: false },
  { to: '/jim-valley/music', label: 'Music', icon: Library, end: false },
  { to: '/jim-valley/shop', label: 'Shop', icon: Store, end: false },
  { to: '/jim-valley/booking', label: 'Booking', icon: Calendar, end: false },
];

const RAINBOW_PLANET_NAV = [
  { to: '/rainbow-planet', label: 'Home', icon: Home, end: true },
  { to: '/rainbow-planet/programs', label: 'Programs', icon: GraduationCap, end: false },
  { to: '/rainbow-planet/teachers', label: 'Teachers', icon: BookOpen, end: false },
  { to: '/rainbow-planet/kids-zone', label: 'Kids Zone', icon: Palette, end: false },
  { to: '/rainbow-planet/store', label: 'Store', icon: Store, end: false },
];

export function BottomNavigation() {
  const { mode } = useBrandMode();
  const isRainbow = mode === 'rainbow-planet';
  const items = isRainbow ? RAINBOW_PLANET_NAV : JIM_VALLEY_NAV;

  return (
    <nav
      aria-label={isRainbow ? 'Rainbow Planet Navigation' : 'Jim Valley Navigation'}
      className={cn(
        'sticky bottom-0 z-30 border-t px-sm py-sm transition-colors duration-mode-switch ease-mode-switch',
        isRainbow
          ? 'bg-rp-warm-white border-lavender-border'
          : 'bg-warm-white border-cream-border'
      )}
    >
      <div className="grid grid-cols-5 items-center">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-xs py-xs transition-colors duration-state-change',
                  isActive
                    ? isRainbow
                      ? 'text-rainbow-purple'
                      : 'text-deep-charcoal'
                    : isRainbow
                      ? 'text-light-on-surface-variant hover:text-rainbow-purple'
                      : 'text-light-on-surface-variant hover:text-deep-charcoal'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className="w-5 h-5"
                    strokeWidth={isActive ? 2.4 : 1.8}
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-sm">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
