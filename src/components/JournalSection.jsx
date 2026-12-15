import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import StudioImage from './StudioImage';
import { JOURNAL_GUIDES } from '../data/studioData';

export default function JournalSection() {
  const [activeGuide, setActiveGuide] = useState(null);

  return (
    <section
      id="journal"
      className="border-t border-[#E5E0D8] bg-white px-5 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5E0D8] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#7C5D43]">
              Editorial Notes
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#141413] sm:text-6xl">
              Studio <span className="italic text-[#7C5D43]">Journal</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs font-light leading-[1.8] text-[#66635E]">
            Quiet reflections on daylight, wardrobe, and planning timelines from our Bangalore atelier.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3 lg:gap-12">
          {JOURNAL_GUIDES.map((guide) => (
            <article
              key={guide.id}
              onClick={() => setActiveGuide(guide)}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden bg-[#F2EFE9]">
                <StudioImage
                  src={guide.src}
                  alt={guide.title}
                  className="aspect-[4/5] w-full"
                  imgClassName="transition-transform duration-1000 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#7C5D43]">
                  {guide.tag} · {guide.readTime}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-[#141413] transition-colors group-hover:text-[#7C5D43]">
                  {guide.title}
                </h3>
                <p className="mt-2 text-xs font-light leading-[1.8] text-[#66635E]">
                  {guide.excerpt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGuide(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0E0E0F]/88 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto bg-[#FAF9F6] p-6 sm:p-10"
            >
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveGuide(null)}
                className="sticky float-right top-0 inline-flex items-center gap-1 bg-[#FAF9F6] px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-[#141413] hover:text-[#7C5D43]"
              >
                CLOSE <X className="h-4 w-4 stroke-[1.4]" />
              </button>

              <p className="text-[10px] uppercase tracking-[0.24em] text-[#7C5D43]">
                {activeGuide.tag} · {activeGuide.readTime}
              </p>
              <h3 className="mt-2 pr-12 font-serif text-3xl font-light text-[#141413]">
                {activeGuide.title}
              </h3>

              <StudioImage
                src={activeGuide.src}
                alt={activeGuide.title}
                fit="contain"
                className="mt-6 max-h-[42vh] w-full bg-[#F2EFE9]"
              />

              <div className="mt-6 space-y-4 text-sm font-light leading-[1.85] text-[#66635E]">
                {activeGuide.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
