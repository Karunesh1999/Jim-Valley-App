import type { ProgramItem } from '@/types';
import { rainbowPlanetAssets } from '@/data/assets';

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'school-assemblies',
    slug: 'school-assemblies',
    title: 'School Assemblies',
    badge: 'All Grades',
    image: rainbowPlanetAssets.schoolAssembliesKids,
    description:
      'High-energy musical assemblies centering on friendship, self-esteem, diversity, and caring for our planet.',
    audience: 'Elementary & Middle School (K–6 / All Grades)',
    duration: '45–50 minutes',
    activities: [
      'Cooperative singing & call-and-response',
      'Movement & hand-jive choreography',
      'Storytelling on friendship & caring for Earth',
    ],
    objectives: [
      'Build school-wide community and belonging',
      'Encourage creative self-expression through music',
      'Reinforce kindness, diversity, and environmental stewardship',
    ],
    tintClass: 'bg-soft-lavender text-on-soft-lavender border border-lavender-border',
    ctaLabel: 'Book Assembly',
  },
  {
    id: 'school-workshops',
    slug: 'workshops',
    title: 'School Workshops',
    badge: '1 Day – 1 Week',
    image: rainbowPlanetAssets.workshopsTeaching,
    description:
      'One-day programs include three 40–50 minute sessions by grade level, or week-long songwriting residencies.',
    audience: 'K–5 Classrooms & Grade-Level Groups',
    duration: 'Three 40–50 minute sessions (1 Day) or Week-Long Residency',
    activities: [
      'Collaborative classroom songwriting',
      'Rainbow Poetry writing & rhythm exercises',
      'Culminating school-wide sharing concert',
    ],
    objectives: [
      'Integrate music and poetry into language arts',
      'Teach songwriting structure and collaborative listening',
      'Empower every student as a songwriter and performer',
    ],
    tintClass: 'bg-sky-tint text-on-sky-tint',
    ctaLabel: 'Book Workshop',
  },
  {
    id: 'family-concerts',
    slug: 'family-concerts',
    title: 'Family Concerts',
    image: rainbowPlanetAssets.familyConcertNight,
    description:
      "Interactive musical adventures for the whole family blending Rainbow Planet originals with classic rock 'n roll.",
    audience: 'Families, Communities, Festivals & Performing Arts Centers',
    duration: '60 minutes',
    activities: [
      'Sing-along favorites like Friendship Train and Rainbow Planet',
      'Family dance & movement participation',
      "Classic rock 'n roll stories from Jim's career",
    ],
    objectives: [
      'Bring multiple generations together through live music',
      'Inspire joyful family singing at home',
    ],
    tintClass: 'bg-sunshine-tint text-on-sunshine-tint',
    ctaLabel: 'Book Family Concert',
  },
  {
    id: 'school-adventures',
    slug: 'adventures',
    title: 'School Adventures & Conferences',
    image: rainbowPlanetAssets.conferenceBangkok,
    description:
      '30+ years of stories from schools worldwide, plus keynote musical sessions for educational conferences.',
    audience: 'Educators, International Schools & Conferences',
    duration: 'Keynote & Breakout Sessions',
    activities: [
      'Stories from 20 countries across five continents',
      'Practical classroom movement & lyric workshops for teachers',
      'Interactive keynote performances',
    ],
    objectives: [
      'Equip teachers with ready-to-use musical classroom tools',
      'Celebrate global cultural connection through song',
    ],
    tintClass: 'bg-mint-tint text-on-mint-tint',
    ctaLabel: 'Inquire for Conference',
  },
];

export const SCHOOL_TESTIMONIAL = {
  quote:
    '"Jim brings something special to our schools—music, song, dance, poetry and a sense of community and friendship. Every visit is positive, rejuvenating and full of memories."',
  attribution: 'Taipei American School (3 visits over 10 years)',
};
