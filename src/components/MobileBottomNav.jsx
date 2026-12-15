import React, { useEffect, useState } from 'react';
import { BookOpen, Home, Image as ImageIcon, LayoutGrid, Phone } from 'lucide-react';

const APP_TABS = [
  { id: 'home', label: 'Home', href: '#top', icon: Home },
  { id: 'services', label: 'Services', href: '#services', icon: LayoutGrid },
  { id: 'gallery', label: 'Gallery', href: '#work', icon: ImageIcon },
  { id: 'packages', label: 'Packages', href: '#packages', icon: BookOpen },
  { id: 'contact', label: 'Contact', href: '#contact', icon: Phone },
];

export default function MobileBottomNav({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const sections = [
      { id: 'home', selector: '#top' },
      { id: 'gallery', selector: '#work' },
      { id: 'services', selector: '#services' },
      { id: 'packages', selector: '#packages' },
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
      aria-label="Mobile App Navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E4E0D8] bg-white/95 px-2 pb-2 pt-1.5 shadow-[0_-8px_28px_rgba(22,22,24,0.06)] backdrop-blur-lg lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
        {APP_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTap(tab)}
              className="flex flex-col items-center justify-center py-0.5 focus:outline-none"
            >
              <span
                className={`flex h-8 w-14 items-center justify-center rounded-xl transition-colors ${
                  isActive
                    ? 'bg-[#F4ECE9] text-[#8B5E3C]'
                    : 'text-[#52525B]'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.1 : 1.7} />
              </span>
              <span
                className={`mt-1 text-[10px] leading-none tracking-wide ${
                  isActive
                    ? 'font-semibold text-[#161618]'
                    : 'font-medium text-[#52525B]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
