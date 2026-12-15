import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Menu, X } from 'lucide-react';
import StudioImage from './StudioImage';
import { MENU_CHAPTERS, NAV_ITEMS, STUDIO_INFO } from '../data/studioData';

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoverPreview, setHoverPreview] = useState(MENU_CHAPTERS[0].preview);
  const [logoSrc, setLogoSrc] = useState('/logo/logo.jpg');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e?.preventDefault();
    setMenuOpen(false);
    onNavigate?.(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-[#E5E0D8] bg-[#FAF9F6]/92 text-[#141413] backdrop-blur-md'
            : 'border-b border-white/10 bg-gradient-to-b from-black/55 to-transparent text-white'
        }`}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-10">
          {/* Left Wordmark + Subtle Monogram */}
          <a
            href="#top"
            onClick={(e) => handleLinkClick(e, '#top')}
            className="flex items-center gap-3 focus:outline-none"
          >
            <img
              src={logoSrc}
              alt="Dreambox Studios"
              onError={() => setLogoSrc('/logo/logo.png')}
              className={`h-8 w-8 rounded-full object-cover border ${
                scrolled ? 'border-[#E5E0D8]' : 'border-white/30'
              }`}
            />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg font-normal tracking-[0.08em] sm:text-xl">
                DREAMBOX STUDIOS
              </span>
              <span
                className={`mt-1 text-[9px] uppercase tracking-[0.26em] ${
                  scrolled ? 'text-[#66635E]' : 'text-white/75'
                }`}
              >
                Bangalore · Atelier
              </span>
            </div>
          </a>

          {/* Center/Right Minimal Text Navigation */}
          <div className="flex items-center gap-7">
            <ul className="hidden items-center gap-7 lg:flex">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className={`relative pb-1 text-[10px] font-normal uppercase tracking-[0.24em] transition-opacity after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                      scrolled
                        ? 'text-[#141413]/80 after:bg-[#7C5D43] hover:text-[#141413]'
                        : 'text-white/85 after:bg-white hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open editorial menu"
              className={`inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] transition-opacity hover:opacity-75 ${
                scrolled ? 'text-[#141413]' : 'text-white'
              }`}
            >
              <span>MENU</span>
              <Menu className="h-4 w-4 stroke-[1.4]" />
            </button>
          </div>
        </nav>
      </header>

      {/* House On The Clouds–Inspired Full-Screen Editorial Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[110] flex flex-col justify-between overflow-y-auto bg-[#111110] px-6 py-7 text-[#FAF9F6] sm:px-12 sm:py-10"
          >
            {/* Overlay Top Bar */}
            <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between border-b border-white/10 pb-5">
              <span className="font-serif text-xl tracking-[0.1em]">DREAMBOX STUDIOS</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-white/80 hover:text-white"
              >
                CLOSE <X className="h-4 w-4 stroke-[1.4]" />
              </button>
            </div>

            {/* Split Content: Chapters Left + Preview Portrait Right */}
            <div className="mx-auto my-8 grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-12">
              <ul className="space-y-4 lg:col-span-7">
                {MENU_CHAPTERS.map((ch) => (
                  <li key={ch.num}>
                    <a
                      href={ch.href}
                      onMouseEnter={() => setHoverPreview(ch.preview)}
                      onClick={(e) => handleLinkClick(e, ch.href)}
                      className="group flex items-baseline gap-5 border-b border-white/10 pb-3 transition-colors hover:border-[#7C5D43]"
                    >
                      <span className="font-mono text-[11px] tracking-[0.2em] text-[#7C5D43]">
                        {ch.num}
                      </span>
                      <span className="font-serif text-3xl font-light text-[#FAF9F6] transition-transform duration-300 group-hover:translate-x-2 group-hover:italic sm:text-4xl">
                        {ch.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="hidden lg:col-span-5 lg:block">
                <div className="mx-auto max-w-sm">
                  <StudioImage
                    src={hoverPreview}
                    alt="Dreambox Chapter Preview"
                    className="aspect-[4/5] w-full bg-[#1C1B19]"
                  />
                  <p className="mt-4 text-[10px] uppercase tracking-[0.24em] text-white/55">
                    {STUDIO_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Overlay Footer */}
            <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.24em] text-white/60">
              <span>{STUDIO_INFO.phone} · {STUDIO_INFO.email}</span>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#C99684]"
              >
                <Instagram className="h-3.5 w-3.5" />
                {STUDIO_INFO.handle}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
