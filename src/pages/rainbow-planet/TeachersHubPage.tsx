import { Link } from 'react-router-dom';
import {
  ClipboardList,
  FileText,
  Image,
  PersonStanding,
  Presentation,
  Users,
} from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';

const HUB_CARDS = [
  {
    to: '/rainbow-planet/teachers/lyrics',
    title: 'Song Lyrics',
    subtitle: 'Rainbow Planet & McFiddle Dee Dee',
    icon: FileText,
    cardClass: 'bg-soft-lavender text-on-soft-lavender border border-lavender-border',
    iconClass: 'text-rainbow-purple',
  },
  {
    to: '/rainbow-planet/teachers/movements',
    title: 'Movements',
    subtitle: 'Hand Jive, Splish Splash & more',
    icon: PersonStanding,
    cardClass: 'bg-sky-tint text-on-sky-tint',
    iconClass: '',
  },
  {
    to: '/rainbow-planet/teachers/lesson-plans',
    title: 'Lesson Plans',
    subtitle: 'Writing Rainbow Poetry',
    icon: ClipboardList,
    cardClass: 'bg-sunshine-tint text-on-sunshine-tint',
    iconClass: '',
  },
  {
    to: '/rainbow-planet/teachers/posters',
    title: 'Posters',
    subtitle: 'Student welcome posters',
    icon: Image,
    cardClass: 'bg-mint-tint text-on-mint-tint',
    iconClass: '',
  },
  {
    to: '/rainbow-planet/teachers/workshops',
    title: 'Workshop Guides',
    subtitle: 'Pre-visit classroom prep',
    icon: Presentation,
    cardClass: 'bg-coral-tint text-on-coral-tint',
    iconClass: '',
  },
  {
    to: '/rainbow-planet/kids-zone',
    title: 'Activities',
    subtitle: 'Group singing & art',
    icon: Users,
    cardClass: 'bg-rp-warm-white border border-lavender-border',
    iconClass: 'text-rainbow-purple',
    titleClass: 'text-deep-charcoal',
    subtitleClass: 'text-light-on-surface-variant',
  },
];

export function TeachersHubPage() {
  return (
    <AppShell surface="rainbow-planet">
      <main className="flex-1 px-xl py-2xl pb-4xl flex flex-col gap-2xl">
        <section className="flex flex-col gap-xs">
          <h1 className="font-playful text-playful-lg text-rainbow-purple">Teachers Hub</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Classroom-ready song lyrics, movement sheets, poetry lesson plans, and welcome posters.
          </p>
        </section>

        {/* 6 Resource Category Cards */}
        <section className="grid grid-cols-2 gap-md">
          {HUB_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                to={card.to}
                className={`rounded-xl p-lg flex flex-col gap-sm hover:opacity-95 transition-opacity ${card.cardClass}`}
              >
                <Icon className={`w-6 h-6 ${card.iconClass}`} aria-hidden="true" />
                <h2 className={`font-playful text-playful-sm ${card.titleClass ?? ''}`}>
                  {card.title}
                </h2>
                <p className={`font-body text-body-sm ${card.subtitleClass ?? ''}`}>
                  {card.subtitle}
                </p>
              </Link>
            );
          })}
        </section>
      </main>
    </AppShell>
  );
}
