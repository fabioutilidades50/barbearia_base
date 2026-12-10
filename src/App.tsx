import { useCallback, useEffect, useRef, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { CookieBanner } from './components/CookieBanner';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { business, type LegalRouteId } from './config/business';
import { useCookieConsent } from './hooks/useCookieConsent';
import { useRouter } from './hooks/useRouter';
import { GalleryPage } from './pages/GalleryPage';
import { LegalPage } from './pages/LegalPage';
import { LocationPage } from './pages/LocationPage';
import { RitualPage } from './pages/RitualPage';
import { ServicesPage } from './pages/ServicesPage';
import { injectBarberShopJsonLd, syncPageSeo } from './utils/seo';

function isLegalRoute(route: string): route is LegalRouteId {
  return (
    route === 'termos' ||
    route === 'privacidade' ||
    route === 'cookies' ||
    route === 'litigios'
  );
}

interface BookingModalState {
  open: boolean;
  service?: string;
  barber?: string;
}

export function App() {
  const heroTrackRef = useRef<HTMLElement>(null);
  const { route, navigate } = useRouter();
  const {
    consent,
    preferencesOpen,
    acceptAll,
    acceptEssentialOnly,
    savePreferences,
    enableExternalMedia,
    openPreferences,
    closePreferences,
  } = useCookieConsent();

  const [bookingState, setBookingState] = useState<BookingModalState>({
    open: false,
  });

  const openBooking = useCallback(
    (preset?: { service?: string; barber?: string }) => {
      setBookingState({
        open: true,
        service: preset?.service,
        barber: preset?.barber,
      });
    },
    []
  );

  const closeBooking = useCallback(() => {
    setBookingState({ open: false });
  }, []);

  useEffect(() => {
    injectBarberShopJsonLd();
  }, []);

  useEffect(() => {
    syncPageSeo(route);
  }, [route]);

  const hideMobileActionBar =
    bookingState.open || !consent.decided || preferencesOpen;

  return (
    <div className="min-h-screen bg-[var(--obsidian)] text-[var(--alabaster)] flex flex-col">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[var(--copper)] focus:px-4 focus:py-3 focus:text-[11px] focus:uppercase focus:tracking-[0.18em] focus:text-[var(--alabaster)]"
      >
        {business.navigation.skipToContentLabel}
      </a>

      <Navbar
        route={route}
        onNavigate={navigate}
        onOpenBooking={() => openBooking()}
        heroRef={heroTrackRef}
      />

      <main id="conteudo" className="flex-1">
        {route === 'ritual' && (
          <RitualPage
            heroRef={heroTrackRef}
            onNavigate={navigate}
            onOpenBooking={openBooking}
          />
        )}
        {route === 'servicos' && <ServicesPage onOpenBooking={openBooking} />}
        {route === 'galeria' && <GalleryPage onOpenBooking={openBooking} />}
        {route === 'localizacao' && (
          <LocationPage
            externalMediaAllowed={consent.externalMedia}
            onEnableExternalMedia={enableExternalMedia}
            onOpenBooking={() => openBooking()}
          />
        )}
        {isLegalRoute(route) && (
          <LegalPage
            route={route}
            onNavigate={navigate}
            onOpenCookiePreferences={openPreferences}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenCookiePreferences={openPreferences} />

      <MobileActionBar
        hidden={hideMobileActionBar}
        onOpenBooking={() => openBooking()}
      />

      <BookingModal
        open={bookingState.open}
        initialService={bookingState.service}
        initialBarber={bookingState.barber}
        onClose={closeBooking}
      />

      <CookieBanner
        consent={consent}
        preferencesOpen={preferencesOpen}
        onAcceptAll={acceptAll}
        onAcceptEssential={acceptEssentialOnly}
        onSavePreferences={savePreferences}
        onClosePreferences={closePreferences}
        onNavigate={navigate}
      />
    </div>
  );
}

export default App;
