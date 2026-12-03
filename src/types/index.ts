export type BrandMode = 'jim-valley' | 'rainbow-planet';

export interface StreamingLinks {
  spotify?: string;
  appleMusic?: string;
  amazonMusic?: string;
  tidal?: string;
  youtubeMusic?: string;
}

export interface AlbumTrack {
  number: number;
  title: string;
  note?: string;
}

export interface Album {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  releaseYear: number;
  releaseBadge: string;
  artwork: string;
  description: string;
  price: number;
  shippingNote: string;
  tracks?: AlbumTrack[];
  tracksHeading?: string;
  aboutHeading: string;
  streamingLinks: StreamingLinks;
}

export interface Product {
  id: string;
  brand: BrandMode;
  category: 'cd' | 'bundle' | 'book' | 'dvd' | 'poster';
  title: string;
  subtitle: string;
  price?: number;
  priceDisplay: string;
  shippingCost: number;
  image?: string;
  albumSlug?: string;
  tintClass?: string;
  buttonLabel: string;
}

export interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  badge?: string;
  image: string;
  description: string;
  audience: string;
  duration?: string;
  activities: string[];
  objectives: string[];
  tintClass: string;
  ctaLabel?: string;
}

export type TeacherCategory = 'lyrics' | 'movements' | 'lesson-plans' | 'posters' | 'workshops';

export interface TeacherResource {
  id: string;
  title: string;
  subtitle: string;
  category: TeacherCategory;
  featured?: boolean;
  contentText: string;
}

export interface KidsPoetryItem {
  id: string;
  title: string;
  author: string;
  school?: string;
  lines: string[];
  tintClass: string;
}

export interface KidsArtItem {
  id: string;
  title: string;
  artist: string;
  school: string;
  image: string;
  description: string;
}

export interface CartItem {
  productId: string;
  brand: BrandMode;
  title: string;
  subtitle: string;
  price: number;
  shippingCost: number;
  image?: string;
  quantity: number;
}
