import React, { useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/studioData';

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [logoSrc, setLogoSrc] = useState('/logo/logo.jpg');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e?.preventDefault();
    onNavigate?.(href);
  };

  return (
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
            className={`h-8 w-8 rounded-full border object-cover ${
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

        {/* Clean Desktop Navigation Links */}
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

        {/* Mobile Right Subtle Inquire Link */}
        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, '#contact')}
          className={`border-b pb-0.5 text-[10px] uppercase tracking-[0.22em] lg:hidden ${
            scrolled
              ? 'border-[#7C5D43] text-[#141413]'
              : 'border-white/40 text-white'
          }`}
        >
          INQUIRE
        </a>
      </nav>
    </header>
  );
}
