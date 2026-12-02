import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { LoadingState } from '@/components/shared/PageStates';

const SplashPage = lazy(() =>
  import('@/pages/SplashPage').then((m) => ({ default: m.SplashPage }))
);
const JimValleyHomePage = lazy(() =>
  import('@/pages/jim-valley/JimValleyHomePage').then((m) => ({
    default: m.JimValleyHomePage,
  }))
);
const JimValleyBioPage = lazy(() =>
  import('@/pages/jim-valley/JimValleyBioPage').then((m) => ({
    default: m.JimValleyBioPage,
  }))
);
const JimValleyJvpPage = lazy(() =>
  import('@/pages/jim-valley/JimValleyJvpPage').then((m) => ({
    default: m.JimValleyJvpPage,
  }))
);
const JimValleyDiscographyPage = lazy(() =>
  import('@/pages/jim-valley/JimValleyDiscographyPage').then((m) => ({
    default: m.JimValleyDiscographyPage,
  }))
);
const AlbumDetailPage = lazy(() =>
  import('@/pages/jim-valley/AlbumDetailPage').then((m) => ({
    default: m.AlbumDetailPage,
  }))
);
const JimValleyShopPage = lazy(() =>
  import('@/pages/jim-valley/JimValleyShopPage').then((m) => ({
    default: m.JimValleyShopPage,
  }))
);
const JimValleyBookingPage = lazy(() =>
  import('@/pages/jim-valley/JimValleyBookingPage').then((m) => ({
    default: m.JimValleyBookingPage,
  }))
);
const RainbowPlanetHomePage = lazy(() =>
  import('@/pages/rainbow-planet/RainbowPlanetHomePage').then((m) => ({
    default: m.RainbowPlanetHomePage,
  }))
);
const RainbowProgramsPage = lazy(() =>
  import('@/pages/rainbow-planet/RainbowProgramsPage').then((m) => ({
    default: m.RainbowProgramsPage,
  }))
);
const ProgramDetailPage = lazy(() =>
  import('@/pages/rainbow-planet/ProgramDetailPage').then((m) => ({
    default: m.ProgramDetailPage,
  }))
);
const SchoolProgramBookingPage = lazy(() =>
  import('@/pages/rainbow-planet/SchoolProgramBookingPage').then((m) => ({
    default: m.SchoolProgramBookingPage,
  }))
);
const TeachersHubPage = lazy(() =>
  import('@/pages/rainbow-planet/TeachersHubPage').then((m) => ({
    default: m.TeachersHubPage,
  }))
);
const TeachersResourcesPage = lazy(() =>
  import('@/pages/rainbow-planet/TeachersResourcesPage').then((m) => ({
    default: m.TeachersResourcesPage,
  }))
);
const KidsZoneHomePage = lazy(() =>
  import('@/pages/rainbow-planet/KidsZoneHomePage').then((m) => ({
    default: m.KidsZoneHomePage,
  }))
);
const ColoringCanvasPage = lazy(() =>
  import('@/pages/rainbow-planet/ColoringCanvasPage').then((m) => ({
    default: m.ColoringCanvasPage,
  }))
);
const KidsArtGalleryPage = lazy(() =>
  import('@/pages/rainbow-planet/KidsArtGalleryPage').then((m) => ({
    default: m.KidsArtGalleryPage,
  }))
);
const KidsPoetryPage = lazy(() =>
  import('@/pages/rainbow-planet/KidsPoetryPage').then((m) => ({
    default: m.KidsPoetryPage,
  }))
);
const RainbowStorePage = lazy(() =>
  import('@/pages/rainbow-planet/RainbowStorePage').then((m) => ({
    default: m.RainbowStorePage,
  }))
);
const GlobalSearchPage = lazy(() =>
  import('@/pages/shared/GlobalSearchPage').then((m) => ({
    default: m.GlobalSearchPage,
  }))
);
const ShoppingCartPage = lazy(() =>
  import('@/pages/shared/ShoppingCartPage').then((m) => ({
    default: m.ShoppingCartPage,
  }))
);
const CheckoutPage = lazy(() =>
  import('@/pages/shared/CheckoutPage').then((m) => ({
    default: m.CheckoutPage,
  }))
);
const OrderConfirmationPage = lazy(() =>
  import('@/pages/shared/OrderConfirmationPage').then((m) => ({
    default: m.OrderConfirmationPage,
  }))
);
const ContactPage = lazy(() =>
  import('@/pages/shared/ContactPage').then((m) => ({
    default: m.ContactPage,
  }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  }))
);

export function AppRouter() {
  return (
    <Suspense fallback={<LoadingState />}>
      <Routes>
        <Route path="/" element={<SplashPage />} />

        {/* Jim Valley Experience */}
        <Route path="/jim-valley" element={<JimValleyHomePage />} />
        <Route path="/jim-valley/about" element={<JimValleyBioPage />} />
        <Route path="/jim-valley/bio" element={<JimValleyBioPage />} />
        <Route path="/jim-valley/jvp" element={<JimValleyJvpPage />} />
        <Route path="/jim-valley/music" element={<JimValleyDiscographyPage />} />
        <Route path="/jim-valley/discography" element={<JimValleyDiscographyPage />} />
        <Route path="/jim-valley/albums/:slug" element={<AlbumDetailPage />} />
        <Route path="/jim-valley/shop" element={<JimValleyShopPage />} />
        <Route path="/jim-valley/booking" element={<JimValleyBookingPage />} />

        {/* Rainbow Planet Experience */}
        <Route path="/rainbow-planet" element={<RainbowPlanetHomePage />} />
        <Route path="/rainbow-planet/about" element={<RainbowPlanetHomePage />} />
        <Route path="/rainbow-planet/programs" element={<RainbowProgramsPage />} />
        <Route path="/rainbow-planet/programs/booking" element={<SchoolProgramBookingPage />} />
        <Route path="/rainbow-planet/programs/:slug" element={<ProgramDetailPage />} />
        <Route path="/rainbow-planet/teachers" element={<TeachersHubPage />} />
        <Route path="/rainbow-planet/teachers/:category" element={<TeachersResourcesPage />} />
        <Route path="/rainbow-planet/kids-zone" element={<KidsZoneHomePage />} />
        <Route path="/rainbow-planet/kids-zone/coloring" element={<ColoringCanvasPage />} />
        <Route path="/rainbow-planet/kids-zone/art" element={<KidsArtGalleryPage />} />
        <Route path="/rainbow-planet/kids-zone/poetry" element={<KidsPoetryPage />} />
        <Route path="/rainbow-planet/music" element={<RainbowStorePage />} />
        <Route path="/rainbow-planet/store" element={<RainbowStorePage />} />

        {/* Shared Services */}
        <Route path="/shared/search" element={<GlobalSearchPage />} />
        <Route path="/shared/cart" element={<ShoppingCartPage />} />
        <Route path="/shared/checkout" element={<CheckoutPage />} />
        <Route path="/shared/confirmation" element={<OrderConfirmationPage />} />
        <Route path="/shared/contact" element={<ContactPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
