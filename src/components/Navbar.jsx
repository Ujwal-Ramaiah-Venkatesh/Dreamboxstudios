import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { NAV_ITEMS, STUDIO_INFO } from '../data/studioData';

export default function Navbar({ onNavigate }) {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    onNavigate?.(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E4E0D8] bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="focus:outline-none"
        >
          <BrandLogo darkText />
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#52525B] transition-colors hover:text-[#161618]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right App-Style Actions (Book Now pill visible on both Mobile & Desktop like screenshot) */}
        <div className="flex items-center gap-2.5">
          <a
            href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#E4E0D8] bg-[#FAF8F5] text-[#161618] transition-colors hover:border-[#8B5E3C] hover:text-[#8B5E3C] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E161C] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-colors hover:bg-[#6F4E37] sm:rounded-full sm:px-5"
          >
            BOOK NOW
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </nav>
    </header>
  );
}
