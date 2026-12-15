import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpenText, X } from 'lucide-react';
import StudioImage from './StudioImage';
import { JOURNAL_GUIDES } from '../data/studioData';

export default function JournalSection() {
  const [activeGuide, setActiveGuide] = useState(null);

  return (
    <section id="journal" className="bg-white px-4 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
              Studio Journal &amp; Prep Guides
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#161618] sm:text-5xl">
              Planning notes for better photographs
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#52525B]">
            Practical lighting, wardrobe, and timeline insights from our Bangalore studio team.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {JOURNAL_GUIDES.map((guide) => (
            <article
              key={guide.id}
              onClick={() => setActiveGuide(guide)}
              className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#E4E0D8] bg-[#FAF8F5] transition-all hover:border-[#8B5E3C]/60 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="overflow-hidden">
                  <StudioImage
                    src={guide.src}
                    alt={guide.title}
                    className="aspect-[4/5] w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
                    <span>{guide.tag}</span>
                    <span className="text-[#52525B]">{guide.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-2xl leading-snug text-[#161618]">
                    {guide.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#52525B]">
                    {guide.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#161618] group-hover:text-[#8B5E3C]">
                  <BookOpenText className="h-3.5 w-3.5" />
                  READ GUIDE
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeGuide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveGuide(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141416]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E4E0D8] bg-white p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                aria-label="Close article"
                onClick={() => setActiveGuide(null)}
                className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E0D8] text-[#161618] hover:border-[#8B5E3C]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B5E3C]">
                {activeGuide.tag} · {activeGuide.readTime}
              </p>
              <h3 className="mt-2 pr-8 font-serif text-3xl text-[#161618]">
                {activeGuide.title}
              </h3>

              <StudioImage
                src={activeGuide.src}
                alt={activeGuide.title}
                fit="contain"
                className="mt-5 max-h-[42vh] w-full rounded-xl bg-[#F3F1EC]"
              />

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#52525B]">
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
