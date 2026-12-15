import React, { useEffect, useState } from 'react';
import { BookOpen, Film, Home, Image as ImageIcon, Mail } from 'lucide-react';

const APP_TABS = [
  { id: 'home', label: 'Home', href: '#top', icon: Home },
  { id: 'stories', label: 'Stories', href: '#essays', icon: BookOpen },
  { id: 'gallery', label: 'Archive', href: '#work', icon: ImageIcon },
  { id: 'films', label: 'Films', href: '#stories', icon: Film },
  { id: 'contact', label: 'Inquire', href: '#contact', icon: Mail },
];

export default function MobileBottomNav({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const sections = [
      { id: 'home', selector: '#top' },
      { id: 'stories', selector: '#essays' },
      { id: 'gallery', selector: '#work' },
      { id: 'films', selector: '#stories' },
      { id: 'contact', selector: '#contact' },
    ];

    const onScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      let current = 'home';

      for (const sec of sections) {
        const el = document.querySelector(sec.selector);
        if (el && el.offsetTop <= scrollY) {
          current = sec.id;
        }
      }
      setActiveTab(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleTap = (tab) => {
    setActiveTab(tab.id);
    onNavigate?.(tab.href);
  };

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E5E0D8] bg-[#FAF9F6]/95 px-2 pb-2 pt-2 backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5">
        {APP_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTap(tab)}
              className="relative flex flex-col items-center justify-center py-0.5 focus:outline-none"
            >
              <Icon
                className={`h-[17px] w-[17px] transition-colors ${
                  isActive ? 'text-[#7C5D43]' : 'text-[#66635E]'
                }`}
                strokeWidth={isActive ? 1.8 : 1.3}
              />
              <span
                className={`mt-1.5 text-[9px] uppercase tracking-[0.18em] ${
                  isActive ? 'font-medium text-[#141413]' : 'font-light text-[#66635E]'
                }`}
              >
                {tab.label}
              </span>
              {isActive && (
                <span className="mt-1 h-[1px] w-4 bg-[#7C5D43]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
