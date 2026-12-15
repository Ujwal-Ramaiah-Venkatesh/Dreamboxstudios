import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Camera, MapPin, X } from 'lucide-react';
import StudioImage from './StudioImage';
import { REAL_STORY_ESSAYS } from '../data/studioData';

export default function StoryEssaysSection({ onInquireStory }) {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section id="essays" className="bg-[#FAF8F5] px-4 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Editorial Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B5E3C]">
              Curated Photo Essays
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#161618] sm:text-5xl">
              Real Stories &amp; <span className="italic text-[#8B5E3C]">Monographs</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
            Select any celebration, fashion lookbook, or maternity story to open its multi-frame visual essay.
          </p>
        </div>

        {/* Asymmetric 2-Column Magazine Spread Grid */}
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:gap-14">
          {REAL_STORY_ESSAYS.map((story, idx) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              onClick={() => setActiveStory(story)}
              className={`group cursor-pointer ${
                idx % 2 === 1 ? 'md:mt-12' : ''
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-[#E4E0D8] bg-white p-2.5 shadow-sm transition-all duration-300 group-hover:border-[#8B5E3C]/60 group-hover:shadow-md">
                <StudioImage
                  src={story.coverSrc}
                  alt={story.title}
                  className="aspect-[4/5] w-full rounded-xl"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.03]"
                  fallbackTitle={story.title}
                  fallbackSubtitle={story.location}
                />
              </div>

              <div className="mt-4 px-1">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
                  <span>{story.branch}</span>
                  <span className="text-[#52525B]">{story.frames.length} Frames</span>
                </div>
                <h3 className="mt-2 font-serif text-3xl font-normal text-[#161618] transition-colors group-hover:text-[#8B5E3C]">
                  {story.title}
                </h3>
                <p className="mt-1 font-serif text-lg italic text-[#52525B]">
                  {story.subtitle}
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-[#E4E0D8] pt-3 text-xs text-[#52525B]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#8B5E3C]" />
                    {story.location}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#161618] group-hover:text-[#8B5E3C]">
                    OPEN ESSAY <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Multi-Frame Story Monograph Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStory(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#141416]/85 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E4E0D8] bg-[#FAF8F5] p-5 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                aria-label="Close story monograph"
                onClick={() => setActiveStory(null)}
                className="sticky float-right top-0 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E0D8] bg-white text-[#161618] shadow-sm hover:border-[#8B5E3C]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8B5E3C]">
                {activeStory.branch}
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#161618] sm:text-5xl">
                {activeStory.title}
              </h3>
              <p className="mt-1 font-serif text-lg italic text-[#52525B]">
                {activeStory.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap gap-4 border-y border-[#E4E0D8] py-3 text-xs text-[#52525B]">
                <span className="inline-flex items-center gap-1.5 text-[#161618]">
                  <MapPin className="h-3.5 w-3.5 text-[#8B5E3C]" />
                  {activeStory.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Camera className="h-3.5 w-3.5 text-[#8B5E3C]" />
                  {activeStory.cameraNotes}
                </span>
              </div>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#52525B] sm:text-base">
                {activeStory.narrative}
              </p>

              {/* Multi-Frame Photo Essay Grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {activeStory.frames.map((frameSrc, i) => (
                  <div
                    key={frameSrc}
                    className="overflow-hidden rounded-xl border border-[#E4E0D8] bg-white p-2 shadow-sm"
                  >
                    <StudioImage
                      src={frameSrc}
                      alt={`${activeStory.title} frame ${i + 1}`}
                      className="aspect-[4/5] w-full rounded-lg"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const note = `Story Inquiry: ${activeStory.title} (${activeStory.branch})`;
                    setActiveStory(null);
                    onInquireStory?.(note);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#18181B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6F4E37]"
                >
                  INQUIRE ABOUT A STORY LIKE THIS
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
