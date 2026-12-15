import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import StudioImage from './StudioImage';
import { SERVICE_CATEGORIES } from '../data/studioData';

export default function ServicesSection({ onInquireService }) {
  return (
    <section id="services" className="bg-white px-4 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
              Comprehensive Studio Offerings
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#161618] sm:text-5xl">
              Every milestone, framed with care.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#52525B]">
            From multi-day South &amp; North Indian weddings to maternity, baby milestones, Namakaranam, Langha Voni, and executive headshots.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CATEGORIES.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E0D8] bg-[#FAF8F5] transition-all duration-300 hover:border-[#8B5E3C]/60 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="overflow-hidden bg-[#F3F1EC]">
                  <StudioImage
                    src={service.src}
                    alt={service.title}
                    className="aspect-[4/5] w-full"
                    imgClassName="object-top transition-transform duration-700 group-hover:scale-105"
                    fallbackTitle={service.title}
                    fallbackSubtitle={service.startingPrice}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F3F1EC] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
                      {service.startingPrice}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#161618]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
                    {service.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onInquireService?.(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#161618] transition-colors group-hover:text-[#8B5E3C]"
                >
                  INQUIRE ABOUT THIS SERVICE
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
