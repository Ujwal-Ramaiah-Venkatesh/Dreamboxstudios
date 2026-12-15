import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

import LogoSplash from './components/LogoSplash';
import Navbar from './components/Navbar';
import HeroShowcase from './components/HeroShowcase';
import BrandManifesto from './components/BrandManifesto';
import StoryEssaysSection from './components/StoryEssaysSection';
import PortfolioGrid from './components/PortfolioGrid';
import ServicesSection from './components/ServicesSection';
import CinemaDarkroomBand from './components/CinemaDarkroomBand';
import PackagesAndQuote from './components/PackagesAndQuote';
import ReviewsSection from './components/ReviewsSection';
import JournalSection from './components/JournalSection';
import ContactAndFooter from './components/ContactAndFooter';
import MobileBottomNav from './components/MobileBottomNav';
import { formatINR } from './data/studioData';

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState('story');
  const [selectedAddons, setSelectedAddons] = useState(['heirloom-album']);
  const [customSessionNote, setCustomSessionNote] = useState('');
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const scrollToTarget = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleAddon = (addonId) => {
    setCustomSessionNote('');
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413]">
      {/* Phase 0: 2-Second Logo Splash Screen on Load & Every Refresh */}
      {!splashDone && <LogoSplash onComplete={() => setSplashDone(true)} />}

      {/* Section 1: Whisper-Quiet Transparent Header & Full-Screen Menu Overlay */}
      <Navbar onNavigate={scrollToTarget} />

      <main>
        {/* Section 2: Full-Screen Reel 3 Cinema Hero */}
        <HeroShowcase
          onExploreStories={() => scrollToTarget('#essays')}
          onInquire={() => scrollToTarget('#contact')}
        />

        {/* Section 3: Brand Manifesto */}
        <BrandManifesto />

        {/* Section 4: Asymmetric Real Stories (Monograph Spreads) */}
        <StoryEssaysSection
          onInquireStory={(note) => {
            setCustomSessionNote(note);
            scrollToTarget('#contact');
          }}
        />

        {/* Section 5: Borderless Photography & Videos Archive */}
        <PortfolioGrid
          onBookSimilar={(note) => {
            setCustomSessionNote(note);
            scrollToTarget('#contact');
          }}
        />

        {/* Section 6: Typographic Creative Disciplines Index */}
        <ServicesSection
          onInquireService={(title) => {
            setCustomSessionNote(`Service Inquiry: ${title}`);
            scrollToTarget('#contact');
          }}
        />

        {/* Section 7: Matte Darkroom Cinema Films & Hand-Bound Album */}
        <CinemaDarkroomBand />

        {/* Section 8: Understated Commissions & Investment Guide */}
        <PackagesAndQuote
          selectedPackageId={selectedPackageId}
          onSelectPackage={(pkgId) => {
            setCustomSessionNote('');
            setSelectedPackageId(pkgId);
          }}
          selectedAddons={selectedAddons}
          onToggleAddon={handleToggleAddon}
          onRequestQuote={() => {
            setCustomSessionNote('');
            scrollToTarget('#contact');
          }}
          onSelectSingleSession={(session) => {
            setCustomSessionNote(
              `${session.name} (${formatINR(session.price)} · ${session.duration})`
            );
            scrollToTarget('#contact');
          }}
        />

        {/* Section 9: Pull-Quotes, Venues & Journal Notes */}
        <ReviewsSection />
        <JournalSection />

        {/* Section 10: Get In Touch, Instagram & Museum Footer */}
        <ContactAndFooter
          selectedPackageId={selectedPackageId}
          selectedAddons={selectedAddons}
          customSessionNote={customSessionNote}
        />
      </main>

      {/* Mobile Hairline Bottom Navigation Dock */}
      <MobileBottomNav onNavigate={scrollToTarget} />
    </div>
  );
}
