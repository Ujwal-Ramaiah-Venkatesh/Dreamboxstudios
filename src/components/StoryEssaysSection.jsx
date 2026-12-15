import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import StudioImage from './StudioImage';
import { REAL_STORY_ESSAYS } from '../data/studioData';

export default function StoryEssaysSection({ onInquireStory }) {
  const [activeStory, setActiveStory] = useState(null);

  return (
    <section id="essays" className="bg-[#FAF9F6] px-5 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        {/* Understated Chapter Heading */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E0D8] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#7C5D43]">
              Selected Monographs
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#141413] sm:text-6xl">
              Real <span className="italic text-[#7C5D43]">Stories</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs font-light leading-[1.8] text-[#66635E]">
            Unhurried visual essays across heritage weddings, destination journeys, fashion editorials, and motherhood.
          </p>
        </div>

        {/* Staggered Sharp Borderless 2-Column Magazine Spreads */}
        <div className="mt-14 grid gap-14 md:grid-cols-2 lg:gap-20">
          {REAL_STORY_ESSAYS.map((story, idx) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, delay: (idx % 2) * 0.1 }}
              onClick={() => setActiveStory(story)}
              className={`group cursor-pointer ${idx % 2 === 1 ? 'md:mt-24' : ''}`}
            >
              <div className="overflow-hidden bg-[#F2EFE9]">
                <StudioImage
                  src={story.coverSrc}
                  alt={story.title}
                  className="aspect-[4/5] w-full"
                  imgClassName="transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  fallbackTitle={story.title}
                  fallbackSubtitle={story.location}
                />
              </div>

              {/* Clean Minimal 2-Line Caption (No Boxes or Pills) */}
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-normal text-[#141413] transition-colors group-hover:text-[#7C5D43] sm:text-3xl">
                    {story.title}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#66635E]">
                    {story.branch} · {story.location}
                  </p>
                </div>
                <span className="shrink-0 text-[10px] uppercase tracking-[0.22em] text-[#141413] opacity-70 transition-opacity group-hover:opacity-100">
                  VIEW ESSAY →
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Serene Story Monograph Reader Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStory(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0E0E0F]/88 p-4 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-4xl overflow-y-auto bg-[#FAF9F6] p-6 sm:p-12"
            >
              <button
                type="button"
                aria-label="Close essay"
                onClick={() => setActiveStory(null)}
                className="sticky float-right top-0 z-20 inline-flex items-center gap-1.5 bg-[#FAF9F6] px-2 py-1 text-[10px] uppercase tracking-[0.24em] text-[#141413] hover:text-[#7C5D43]"
              >
                CLOSE <X className="h-4 w-4 stroke-[1.4]" />
              </button>

              <p className="text-[10px] uppercase tracking-[0.26em] text-[#7C5D43]">
                {activeStory.branch} · {activeStory.location}
              </p>
              <h3 className="mt-3 font-serif text-4xl font-light text-[#141413] sm:text-5xl">
                {activeStory.title}
              </h3>
              <p className="mt-2 font-serif text-xl italic text-[#66635E]">
                {activeStory.subtitle}
              </p>

              <p className="mt-6 max-w-2xl border-t border-[#E5E0D8] pt-6 text-sm font-light leading-[1.85] text-[#141413]/85">
                {activeStory.narrative}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[#66635E]">
                {activeStory.cameraNotes}
              </p>

              {/* Borderless Multi-Frame Essay Grid */}
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {activeStory.frames.map((frameSrc, i) => (
                  <StudioImage
                    key={frameSrc}
                    src={frameSrc}
                    alt={`${activeStory.title} ${i + 1}`}
                    className="aspect-[4/5] w-full"
                  />
                ))}
              </div>

              <div className="mt-10 flex justify-end border-t border-[#E5E0D8] pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const note = `Story Inquiry: ${activeStory.title} (${activeStory.branch})`;
                    setActiveStory(null);
                    onInquireStory?.(note);
                  }}
                  className="inline-flex items-center gap-2 border-b border-[#141413] pb-1 text-[11px] uppercase tracking-[0.24em] text-[#141413] transition-colors hover:border-[#7C5D43] hover:text-[#7C5D43]"
                >
                  INQUIRE ABOUT A SIMILAR STORY
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
