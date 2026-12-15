import React, { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import StudioImage from './StudioImage';
import { COLOR_GRADING_PRESETS } from '../data/studioData';

export default function ColorGradingShowcase() {
  const [activeId, setActiveId] = useState(COLOR_GRADING_PRESETS[0].id);
  const current =
    COLOR_GRADING_PRESETS.find((p) => p.id === activeId) || COLOR_GRADING_PRESETS[0];

  return (
    <section className="border-y border-[#E4E0D8] bg-[#FAF8F5] px-4 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Featured Portrait with Live Grading Filter */}
        <div className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-[#E4E0D8] bg-white p-3 shadow-sm">
            <StudioImage
              src="/assets/gallery/photo-4.png"
              alt="Dreambox Color Grading Study"
              className="aspect-[4/5] w-full rounded-xl"
              imgClassName="transition-all duration-500"
              style={{ filter: current.filterStyle }}
              fallbackTitle="Color Grading Study"
              fallbackSubtitle={current.name}
            />
            <div className="mt-3 flex items-center justify-between px-1 text-xs">
              <span className="font-serif text-base italic text-[#161618]">
                {current.name}
              </span>
              <div className="flex items-center gap-1.5">
                {current.swatch.map((hex) => (
                  <span
                    key={hex}
                    className="h-3.5 w-3.5 rounded-full border border-[#E4E0D8]"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Style Switcher */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Post-Production Mastery
          </div>
          <h2 className="mt-3 font-serif text-4xl font-normal text-[#161618] sm:text-5xl">
            Crafted in <span className="italic text-[#8B5E3C]">light &amp; tone.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
            Every celebration carries its own palette. Preview how our in-house colorists finish your gallery—preserving authentic skin tones and archival richness.
          </p>

          <div className="mt-8 space-y-3.5">
            {COLOR_GRADING_PRESETS.map((preset) => {
              const active = preset.id === current.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setActiveId(preset.id)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all ${
                    active
                      ? 'border-[#8B5E3C] bg-white shadow-sm'
                      : 'border-[#E4E0D8] bg-[#F3F1EC]/70 hover:border-[#8B5E3C]/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl text-[#161618]">{preset.name}</h3>
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] ${
                        active
                          ? 'bg-[#18181B] text-white'
                          : 'bg-white text-[#52525B] border border-[#E4E0D8]'
                      }`}
                    >
                      {active ? 'Active Tone' : 'Preview'}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#8B5E3C]">
                    {preset.tagline}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#52525B]">
                    {preset.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
