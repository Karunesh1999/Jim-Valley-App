# Asset-to-Screen Mapping

Every screen in the React application consumes centralized, verified asset constants from [`src/data/assets.ts`](src/data/assets.ts).

## Jim Valley Screens

| Screen | Route | Asset Constant(s) | File Path |
|---|---|---|---|
| Jim Valley Home | `/jim-valley` | `jimValleyAssets.heroPortrait`, `jimValleyAssets.hiddenGemsCover` | `/assets/jim-valley-with-acoustic-guitar-19b1e3ea7301.jpg`, `/assets/jim-valley/albums/hidden-gems/hidden-gems-front-final-728.webp` |
| Biography & Timeline | `/jim-valley/about` | `jimValleyAssets.raiders1966`, `jimValleyAssets.viceroysParkers`, `jimValleyAssets.shoestringOrchestra` | `/assets/jim-valley/artist/historical-bands/jim-raiders-1966.webp`, etc. |
| The Jim Valley Project | `/jim-valley/jvp` | `jimValleyAssets.jvpBandPhoto`, `jimValleyAssets.jvpLogo` | `/assets/jim-valley/jvp/photographs/1.webp`, `/assets/jim-valley/branding/logo/jim-valley-project-logo-2.webp` |
| Discography | `/jim-valley/music` | All 5 `jimValleyAssets.*Cover` | `/assets/jim-valley/albums/*/*.webp` |
| Hidden Gems Detail | `/jim-valley/albums/hidden-gems` | `jimValleyAssets.hiddenGemsCover` | `/assets/jim-valley/albums/hidden-gems/hidden-gems-front-final-728.webp` |
| Toward the Sacred Detail | `/jim-valley/albums/toward-the-sacred` | `jimValleyAssets.towardTheSacredCover` | `/assets/jim-valley/albums/toward-the-sacred/tts-front-cover-3-600.webp` |
| Sit Upon the Moon Detail | `/jim-valley/albums/sit-upon-the-moon` | `jimValleyAssets.sitUponTheMoonCover` | `/assets/jim-valley/albums/sit-upon-the-moon/sotm-cover-800.webp` |
| A Garden Faire Detail | `/jim-valley/albums/a-garden-faire` | `jimValleyAssets.aGardenFaireCover` | `/assets/jim-valley/albums/a-garden-faire/gardenfaire-cover-800.webp` |
| Rolling Sea Detail | `/jim-valley/albums/rolling-sea` | `jimValleyAssets.rollingSeaCover` | `/assets/jim-valley/albums/rolling-sea/rolling-sea-cover3.webp` |
| Music Shop | `/jim-valley/shop` | All 5 `jimValleyAssets.*Cover` | `/assets/jim-valley/albums/*/*.webp` |

## Rainbow Planet Screens

| Screen | Route | Asset Constant(s) | File Path |
|---|---|---|---|
| Rainbow Planet Home | `/rainbow-planet` | `rainbowPlanetAssets.heroIllustration`, `rainbowPlanetAssets.rainbowDreamsCover` | `/assets/rainbow-planet-illustrated-rainbow-over--f1b920d6d9f3.jpg`, `/assets/rainbow-planet/products/cds/rainbowdreams-frontcover.webp` |
| Programs Overview | `/rainbow-planet/programs` | `rainbowPlanetAssets.workshopPhoto` | `/assets/rainbow-planet/programs/school-assemblies/workshop.webp` |
| Program Details | `/rainbow-planet/programs/:slug` | `rainbowPlanetAssets.workshopPhoto`, `schoolAssembliesKids`, `workshopsTeaching`, `familyConcertNight`, `conferenceBangkok` | `/assets/rainbow-planet/programs/*/*.webp` |
| Kids Zone Home | `/rainbow-planet/kids-zone` | `rainbowPlanetAssets.coloringRainbowGarden` | `/assets/rainbow-garden-coloring-outline-8700ab212569.png` |
| Coloring Canvas | `/rainbow-planet/kids-zone/coloring` | `rainbowPlanetAssets.coloringRainbowGarden`, `coloringWhales` | `/assets/rainbow-garden-coloring-outline-8700ab212569.png`, `/assets/rainbow-planet/kids-zone/coloring-pages/diverwhales2.webp` |
| Children's Art Gallery | `/rainbow-planet/kids-zone/art` | `rainbowPlanetAssets.artDiversity`, `artHoldingHands`, `artChangeWorld`, `artSunMoon`, `artSpaceship`, `artCastles`, `artSmile`, `artUnicorn` | `/assets/rainbow-planet/kids-zone/artwork/*.webp` |
| Rainbow Planet Store | `/rainbow-planet/store` | `rainbowDreamsCover`, `rainbowPlanetCdCover`, `mcfiddleCdCover`, `dinosaurRideCdCover`, `booksFan`, `posterKuwait` | `/assets/rainbow-planet/products/*/*.webp` |
