import { useCallback, useEffect, useRef, useState } from 'react';
import {
  legalRouteFromPath,
  pathForSection,
  sectionFromLocation,
} from './utils/navigation';
import { SEO_PAGES, updateSEO } from './utils/seo';
import Navbar from './components/Navbar';
import HeroCanvas from './components/HeroCanvas';
import AboutSection from './components/AboutSection';
import SpecsSection from './components/SpecsSection';
import SavingsCalculatorSection from './components/SavingsCalculatorSection';
import Gen3PlatformSection from './components/Gen3PlatformSection';
import HyperCareSection from './components/HyperCareSection';
import EditionsSection from './components/EditionsSection';
import InstagramReelsSection from './components/InstagramReelsSection';
import ContactSection from './components/ContactSection';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';
import TermsOfUsePage from './components/TermsOfUsePage';
import Footer from './components/Footer';
import FloatingSocialButtons from './components/FloatingSocialButtons';
import LightboxProvider from './components/Lightbox';

export default function App() {
  const heroSectionRef = useRef(null);
  const [selectedEdition, setSelectedEdition] = useState('');
  const [legalRoute, setLegalRoute] = useState(() =>
    legalRouteFromPath(window.location.pathname)
  );

  // Normalize any incoming /#section hash into a clean path and handle browser back/forward
  useEffect(() => {
    const syncFromUrl = (behavior = 'auto') => {
      const targetId = sectionFromLocation();
      const cleanPath = pathForSection(targetId);

      if (window.location.hash || window.location.pathname !== cleanPath) {
        window.history.replaceState(null, '', cleanPath);
      }

      setLegalRoute(legalRouteFromPath(window.location.pathname));

      if (targetId && targetId !== 'home' && !legalRouteFromPath(window.location.pathname)) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior });
        }
      }
    };

    syncFromUrl('auto');
    const onPopState = () => syncFromUrl('smooth');
    const onRouteChange = (event) => {
      setLegalRoute(legalRouteFromPath(event.detail?.path));
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('ola:route-change', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('ola:route-change', onRouteChange);
    };
  }, []);

  // Keep search/social metadata aligned with the active route
  useEffect(() => {
    const applySEO = (path = window.location.pathname) => {
      const key = path.replace(/^\/+|\/+$/g, '') || 'home';
      const page = legalRoute === 'privacy'
        ? SEO_PAGES.privacy
        : legalRoute === 'terms'
          ? SEO_PAGES.terms
          : SEO_PAGES[key] || SEO_PAGES.home;
      updateSEO({ ...page, path });
    };

    applySEO();
    const onRouteChange = (event) => applySEO(event.detail?.path);
    window.addEventListener('ola:route-change', onRouteChange);
    return () => window.removeEventListener('ola:route-change', onRouteChange);
  }, [legalRoute]);

  const handleJumpToChapter = useCallback((anchorProgress) => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return;


    if (window.location.pathname !== '/' || window.location.hash) {
      window.history.pushState(null, '', '/');
      setLegalRoute(null);
    }

    const top = heroEl.offsetTop;
    const scrollable = Math.max(0, heroEl.offsetHeight - window.innerHeight);
    const targetY = top + scrollable * anchorProgress;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }, []);

  const handleSelectEditionForBooking = useCallback((editionName) => {
    setSelectedEdition(editionName);
  }, []);

  return (
    <LightboxProvider>
      <div className="min-h-screen overflow-x-clip bg-black font-sans text-white">
        <Navbar />
        {legalRoute === 'privacy' ? (
          <PrivacyPolicyPage />
        ) : legalRoute === 'terms' ? (
          <TermsOfUsePage />
        ) : (
          <main>
            <HeroCanvas sectionRef={heroSectionRef} />
            <AboutSection />
            <SpecsSection />
            <SavingsCalculatorSection />
            <Gen3PlatformSection />
            <HyperCareSection />
            <EditionsSection
              onJumpToChapter={handleJumpToChapter}
              onSelectEditionForBooking={handleSelectEditionForBooking}
            />
            <InstagramReelsSection />
            <ContactSection selectedEdition={selectedEdition} />
          </main>
        )}
        <Footer />
        <FloatingSocialButtons />
      </div>
    </LightboxProvider>
  );
}
