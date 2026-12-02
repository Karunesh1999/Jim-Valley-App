/**
 * Centralized, verified asset path constants for Jim Valley & Rainbow Planet.
 * Every path points to an enhanced WebP asset in `public/assets/` generated
 * from official website originals (with Stitch-provided hero/coloring artwork
 * preserved where appropriate).
 */

export const jimValleyAssets = {
  // Branding & Artist Portraits
  signatureLogo: '/assets/jim-valley/branding/logo/jim-signature-1.webp',
  jvpLogo: '/assets/jim-valley/branding/logo/jim-valley-project-logo-2.webp',
  heroPortrait: '/assets/jim-valley-with-acoustic-guitar-19b1e3ea7301.jpg',
  youngAndOldPiano: '/assets/jim-valley/albums/sit-upon-the-moon/jim-young-and-old.webp',

  // Biography & Historical Bands
  raiders1966: '/assets/jim-valley/artist/historical-bands/jim-raiders-1966.webp',
  viceroysParkers:
    '/assets/jim-valley/artist/historical-bands/viceroys-jv-mikerogers-fredzeufeldt-alberry-budpotter-parkersballroom.webp',
  donAndGoodtimes: '/assets/jim-valley/artist/historical-bands/jim-don-and-the-goodtimes-400.webp',
  shoestringOrchestra:
    '/assets/jim-valley/artist/historical-bands/shoestringorchestra-and-choir.webp',
  harpoFang: '/assets/jim-valley/artist/historical-bands/harpo-fang3.webp',
  sixteenMagazine1967: '/assets/jim-valley/artist/historical-bands/jim-16magazine-1967.webp',

  // The Jim Valley Project (JVP)
  jvpBandPhoto: '/assets/jim-valley/jvp/photographs/1.webp',
  jvpBanner: '/assets/jim-valley/jvp/photographs/jvp-main.webp',

  // Official Album Covers (Enhanced WebP)
  hiddenGemsCover: '/assets/jim-valley/albums/hidden-gems/hidden-gems-front-final-728.webp',
  hiddenGemsBack: '/assets/jim-valley/albums/hidden-gems/hidden-gems-back-cover-600.webp',
  towardTheSacredCover: '/assets/jim-valley/albums/toward-the-sacred/tts-front-cover-3-600.webp',
  towardTheSacredBack: '/assets/jim-valley/albums/toward-the-sacred/tts-back-4-600.webp',
  sitUponTheMoonCover: '/assets/jim-valley/albums/sit-upon-the-moon/sotm-cover-800.webp',
  sitUponTheMoonBack: '/assets/jim-valley/albums/sit-upon-the-moon/sutm-backcover-800.webp',
  aGardenFaireCover: '/assets/jim-valley/albums/a-garden-faire/gardenfaire-cover-800.webp',
  aGardenFaireBack: '/assets/jim-valley/albums/a-garden-faire/gardenfaire-backcover-500.webp',
  rollingSeaCover: '/assets/jim-valley/albums/rolling-sea/rolling-sea-cover3.webp',
  rollingSeaAlt: '/assets/jim-valley/albums/rolling-sea/rolling-sea002.webp',
} as const;

export const rainbowPlanetAssets = {
  // Branding & Hero
  logoBlue: '/assets/rainbow-planet/branding/logos/rainbowplanet-blue.webp',
  heroIllustration: '/assets/rainbow-planet-illustrated-rainbow-over--f1b920d6d9f3.jpg',

  // Programs
  workshopPhoto: '/assets/rainbow-planet/programs/school-assemblies/workshop.webp',
  schoolAssembliesKids: '/assets/rainbow-planet/programs/school-assemblies/kids.webp',
  workshopsTeaching: '/assets/rainbow-planet/programs/workshops/workshops.webp',
  familyConcertNight: '/assets/rainbow-planet/programs/family-concerts/nightconcert.webp',
  conferenceBangkok: '/assets/rainbow-planet/programs/workshops/conference.webp',

  // Products & CDs
  rainbowDreamsCover: '/assets/rainbow-planet/products/cds/rainbowdreams-frontcover.webp',
  rainbowPlanetCdCover: '/assets/rainbow-planet/products/cds/rainbow-planet-cover3.webp',
  mcfiddleCdCover: '/assets/rainbow-planet/products/cds/mcfiddle.webp',
  dinosaurRideCdCover: '/assets/rainbow-planet/products/cds/dinosaurride3.webp',
  booksFan: '/assets/rainbow-planet/products/books/fan-of-books.webp',
  wishesComeTrueBook: '/assets/rainbow-planet/products/books/wishescometrue.webp',

  // Kids Zone
  coloringRainbowGarden: '/assets/rainbow-garden-coloring-outline-8700ab212569.png',
  coloringWhales: '/assets/rainbow-planet/kids-zone/coloring-pages/diverwhales2.webp',
  artDiversity: '/assets/rainbow-planet/kids-zone/artwork/diversity.webp',
  artHoldingHands: '/assets/rainbow-planet/kids-zone/artwork/holding_hands.webp',
  artChangeWorld: '/assets/rainbow-planet/kids-zone/artwork/change_world_poster.webp',
  artSunMoon: '/assets/rainbow-planet/kids-zone/artwork/sun_moon.webp',
  artSpaceship: '/assets/rainbow-planet/kids-zone/artwork/spaceship.webp',
  artCastles: '/assets/rainbow-planet/kids-zone/artwork/kidsart.webp',
  artSmile: '/assets/rainbow-planet/kids-zone/artwork/smile_can_change_world.webp',
  artUnicorn: '/assets/rainbow-planet/kids-zone/artwork/unicorn.webp',

  // Teachers Posters
  posterKuwait: '/assets/rainbow-planet/teachers/posters/poster_kuwait.webp',
  posterHowWeLove: '/assets/rainbow-planet/teachers/posters/poster_howwelove.webp',
  posterWeAreSpecial: '/assets/rainbow-planet/teachers/posters/poster_wearespecial.webp',
  posterChildrenSameWorld:
    '/assets/rainbow-planet/teachers/posters/poster-children-ofthe-same-.webp',
} as const;
