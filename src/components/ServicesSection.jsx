import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import StudioImage from './StudioImage';
import { SERVICE_CATEGORIES } from '../data/studioData';

export default function ServicesSection({ onInquireService }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SERVICE_CATEGORIES[activeIdx];

  return (
    <section
      id="services"
      className="border-t border-[#E5E0D8] bg-[#FAF9F6] px-5 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E0D8] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#7C5D43]">
              Creative Houses
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#141413] sm:text-6xl">
              Studio <span className="italic text-[#7C5D43]">Disciplines</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs font-light leading-[1.8] text-[#66635E]">
            From multi-day weddings and couture fashion editorials to quiet maternity monographs and executive portraiture.
          </p>
        </div>

        {/* Desktop Split: Typographic Index Left + Live Aspect-[4/5] Preview Right */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="divide-y divide-[#E5E0D8] border-b border-[#E5E0D8] lg:col-span-7">
            {SERVICE_CATEGORIES.map((service, idx) => {
              const isActive = idx === activeIdx;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="group cursor-pointer py-6 transition-colors"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#7C5D43]">
                        {service.num}
                      </span>
                      <h3
                        className={`font-serif text-2xl font-normal transition-colors sm:text-3xl ${
                          isActive ? 'italic text-[#7C5D43]' : 'text-[#141413]'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <span className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-[#66635E]">
                      {service.startingPrice}
                    </span>
                  </div>

                  {/* Mobile Inline Portrait + Description when selected (Zero Clipping) */}
                  {isActive && (
                    <div className="mt-4 space-y-4 pl-8">
                      <div className="overflow-hidden lg:hidden">
                        <StudioImage
                          src={service.src}
                          alt={service.title}
                          className="aspect-[4/5] w-full max-w-sm"
                          imgClassName="object-top"
                        />
                      </div>
                      <p className="max-w-lg text-sm font-light leading-[1.8] text-[#66635E]">
                        {service.summary}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onInquireService?.(service.title);
                        }}
                        className="inline-flex items-center gap-1.5 border-b border-[#141413] pb-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#141413] hover:border-[#7C5D43] hover:text-[#7C5D43]"
                      >
                        INQUIRE ABOUT {service.num}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop Hover-Reactive Portrait Frame */}
          <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
            <div className="mx-auto max-w-md">
              <StudioImage
                src={current.src}
                alt={current.title}
                className="aspect-[4/5] w-full"
                imgClassName="object-top transition-opacity duration-500"
                fallbackTitle={current.title}
                fallbackSubtitle={current.startingPrice}
              />
              <div className="mt-4 flex items-baseline justify-between">
                <span className="font-serif text-lg italic text-[#141413]">
                  {current.title}
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#7C5D43]">
                  {current.startingPrice}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
