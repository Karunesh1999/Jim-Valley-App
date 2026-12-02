import type { KidsArtItem, KidsPoetryItem } from '@/types';
import { rainbowPlanetAssets } from '@/data/assets';

export interface ColoringTemplate {
  id: string;
  title: string;
  subtitle: string;
  outlineImage: string;
}

export const COLORING_TEMPLATES: ColoringTemplate[] = [
  {
    id: 'rainbow-garden',
    title: 'Rainbow Garden',
    subtitle: 'Color the Rainbow Garden, flowers & sunshine',
    outlineImage: rainbowPlanetAssets.coloringRainbowGarden,
  },
  {
    id: 'swimming-with-whales',
    title: 'Swimming with Whales',
    subtitle: 'Original Rainbow Planet ocean coloring page',
    outlineImage: rainbowPlanetAssets.coloringWhales,
  },
  {
    id: 'friendship-train',
    title: 'Friendship Train',
    subtitle: 'All aboard the Friendship Train!',
    outlineImage: rainbowPlanetAssets.coloringRainbowGarden,
  },
  {
    id: 'bunnies-go-bounce',
    title: 'Bunnies Go Bounce',
    subtitle: 'Playful spring meadow coloring sheet',
    outlineImage: rainbowPlanetAssets.coloringRainbowGarden,
  },
];

export const KIDS_ART_GALLERY: KidsArtItem[] = [
  {
    id: 'art-diversity',
    title: 'Diversity Around the World',
    artist: 'Elementary Students',
    school: 'Rainbow Planet International Visits',
    image: rainbowPlanetAssets.artDiversity,
    description: 'Student poster celebrating diversity and friendship.',
  },
  {
    id: 'art-holding-hands',
    title: 'Holding Hands Around the World',
    artist: 'Elementary Students',
    school: 'Rainbow Planet School Workshops',
    image: rainbowPlanetAssets.artHoldingHands,
    description: 'Children holding hands across the globe.',
  },
  {
    id: 'art-change-world',
    title: 'We Can Change the World',
    artist: 'Student Artists',
    school: 'Rainbow Planet Residency',
    image: rainbowPlanetAssets.artChangeWorld,
    description: 'Original student artwork inspired by Rainbow Planet songs.',
  },
  {
    id: 'art-sun-moon',
    title: 'Sun and Moon',
    artist: 'Student Artists',
    school: 'Rainbow Planet Residency',
    image: rainbowPlanetAssets.artSunMoon,
    description: 'Colorful sky illustration created after a school assembly.',
  },
  {
    id: 'art-spaceship',
    title: 'Rainbow Spaceship',
    artist: 'Student Artists',
    school: 'Rainbow Planet Residency',
    image: rainbowPlanetAssets.artSpaceship,
    description: 'Imaginative rainbow spaceship drawing.',
  },
  {
    id: 'art-smile',
    title: 'A Smile Can Change the World',
    artist: 'Student Artists',
    school: 'Rainbow Planet Residency',
    image: rainbowPlanetAssets.artSmile,
    description: 'Poster celebrating kindness and joy.',
  },
];

export const KIDS_POETRY: KidsPoetryItem[] = [
  {
    id: 'poem-1',
    title: 'Colors of Friendship',
    author: '4th Grade Poets',
    school: 'Rainbow Planet Residency',
    lines: [
      'Red is the warmth of a sunny hello,',
      'Orange is the laughter where marigolds grow,',
      'Yellow is kindness we share every day,',
      'Green is the meadow where we run and play,',
      'Blue is the ocean so wide and so free,',
      'Violet is dreaming of all we can be.',
    ],
    tintClass: 'bg-soft-lavender text-on-soft-lavender border border-lavender-border',
  },
  {
    id: 'poem-2',
    title: 'The Singing Rain',
    author: '3rd Grade Class',
    school: 'Pacific Northwest School Visit',
    lines: [
      'Pitter-patter on the window pane,',
      'Playing music in the pouring rain,',
      'When the clouds begin to clear away,',
      'Seven bright ribbons light up the day!',
    ],
    tintClass: 'bg-sky-tint text-on-sky-tint',
  },
  {
    id: 'poem-3',
    title: 'Children of the Same World',
    author: '5th Grade Co-Writers with Jim Valley',
    school: 'Featured on Toward the Sacred',
    lines: [
      'Underneath one big blue sky,',
      'Different voices, hand in hand,',
      'Singing songs of hope and peace,',
      'Across every sea and land.',
    ],
    tintClass: 'bg-sunshine-tint text-on-sunshine-tint',
  },
];
