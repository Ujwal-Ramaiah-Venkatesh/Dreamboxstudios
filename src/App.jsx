import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

import LogoSplash from './components/LogoSplash';
import Navbar from './components/Navbar';
import HeroShowcase from './components/HeroShowcase';
import PortfolioGrid from './components/PortfolioGrid';
import ColorGradingShowcase from './components/ColorGradingShowcase';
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
      duration: 1.0,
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
      lenisRef.current.scrollTo(el, { offset: -64 });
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
    <div className="min-h-screen bg-white text-[#161618]">
      {/* 2-Second Logo Splash Screen on Load & Every Refresh */}
      {!splashDone && <LogoSplash onComplete={() => setSplashDone(true)} />}

      {/* Section 1: Sticky App-Style Header */}
      <Navbar onNavigate={scrollToTarget} />

      <main>
        {/* Section 2: Full-Bleed Video Hero (Mobile & Desktop) + Trust Fold */}
        <HeroShowcase
          onViewPackages={() => scrollToTarget('#packages')}
          onBookConsultation={() => scrollToTarget('#contact')}
          onViewWork={() => scrollToTarget('#work')}
        />

        {/* Section 3: Filterable Signature Portfolio Grid */}
        <PortfolioGrid
          onBookSimilar={(note) => {
            setCustomSessionNote(note);
            scrollToTarget('#contact');
          }}
        />

        {/* Section 4: Interactive Color-Grading & Style Showcase */}
        <ColorGradingShowcase />

        {/* Section 5: Comprehensive Service Categories & Traditional Milestones */}
        <ServicesSection
          onInquireService={(title) => {
            setCustomSessionNote(`Service Inquiry: ${title}`);
            scrollToTarget('#contact');
          }}
        />

        {/* Section 6: Playable 7-Reel Cinema & 3D Album Contrast Band */}
        <CinemaDarkroomBand />

        {/* Section 7: Transparent Packages, Session Storefront & Quote Builder */}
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

        {/* Section 8: Client Testimonials, Google Reviews & Trust Proof */}
        <ReviewsSection />

        {/* Section 9: Studio Journal & Shoot Prep Guides */}
        <JournalSection />

        {/* Section 10: Date Availability, Studio Contact, FAQs & Footer */}
        <ContactAndFooter
          selectedPackageId={selectedPackageId}
          selectedAddons={selectedAddons}
          customSessionNote={customSessionNote}
        />
      </main>

      {/* Mobile App-Style Fixed Bottom Navigation Bar */}
      <MobileBottomNav onNavigate={scrollToTarget} />
    </div>
  );
}
