import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Play, X } from 'lucide-react';
import StudioImage from './StudioImage';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/studioData';

export default function PortfolioGrid({ onBookSimilar }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="work" className="border-t border-[#E5E0D8] bg-white px-5 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        {/* Header & Hairline Text Tabs */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#E5E0D8] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#7C5D43]">
              Photography &amp; Cinema Archive
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#141413] sm:text-6xl">
              Selected <span className="italic text-[#7C5D43]">Work</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`border-b pb-1 text-[10px] uppercase tracking-[0.22em] transition-colors ${
                    active
                      ? 'border-[#7C5D43] font-medium text-[#141413]'
                      : 'border-transparent font-light text-[#66635E] hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sharp Borderless Masonry Grid (Photos + Videos) */}
        <div className="mt-12 columns-1 gap-8 space-y-10 sm:columns-2 lg:columns-3">
          {filteredItems.map((item) => {
            const isVideo = item.mediaType === 'video';
            return (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
                onClick={() => setSelectedItem(item)}
                className="group break-inside-avoid cursor-pointer"
              >
                <div className="relative overflow-hidden bg-[#F2EFE9]">
                  {isVideo ? (
                    <div className="relative aspect-[9/16] w-full bg-[#0E0E0F]">
                      <video
                        src={item.videoSrc}
                        poster={item.src}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                        className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/5" />
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-black/35 text-white backdrop-blur-sm transition-transform group-hover:scale-105">
                          <Play className="ml-0.5 h-4 w-4 fill-white" />
                        </span>
                      </div>
                      <span className="pointer-events-none absolute left-3 top-3 text-[9px] uppercase tracking-[0.24em] text-white/85">
                        FILM
                      </span>
                    </div>
                  ) : (
                    <StudioImage
                      src={item.src}
                      alt={item.title}
                      className={`${item.tall ? 'aspect-[3/4]' : 'aspect-[4/5]'} w-full`}
                      imgClassName="transition-transform duration-1000 group-hover:scale-[1.03]"
                      fallbackTitle={item.title}
                      fallbackSubtitle={item.location}
                    />
                  )}
                </div>

                {/* Minimal 2-Line Caption */}
                <div className="mt-3.5 flex items-baseline justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-xl font-normal text-[#141413] transition-colors group-hover:text-[#7C5D43]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#66635E]">
                      {item.couple} · {item.location}
                    </p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#7C5D43] opacity-0 transition-opacity group-hover:opacity-100">
                    {isVideo ? 'PLAY' : 'VIEW'}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Serene Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0E0E0F]/90 p-3 backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90svh] w-full max-w-4xl overflow-y-auto bg-[#FAF9F6] md:grid-cols-12 md:overflow-hidden"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setSelectedItem(null)}
                className="absolute right-4 top-4 z-20 inline-flex items-center gap-1 bg-[#FAF9F6]/90 px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-[#141413] hover:text-[#7C5D43]"
              >
                CLOSE <X className="h-4 w-4 stroke-[1.4]" />
              </button>

              <div className="flex items-center justify-center bg-[#0E0E0F] p-3 sm:p-5 md:col-span-6">
                {selectedItem.mediaType === 'video' ? (
                  <div className="aspect-[9/16] h-[54svh] max-h-[600px] w-auto overflow-hidden bg-black md:h-[74vh]">
                    <video
                      src={selectedItem.videoSrc}
                      poster={selectedItem.src}
                      controls
                      autoPlay
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <StudioImage
                    src={selectedItem.src}
                    alt={selectedItem.title}
                    fit="contain"
                    className="h-[50svh] max-h-[640px] w-full bg-[#0E0E0F] md:h-[74vh]"
                  />
                )}
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-10 md:col-span-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#7C5D43]">
                    {selectedItem.category}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-light text-[#141413]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-[#66635E]">
                    {selectedItem.couple}
                  </p>
                  <p className="mt-5 text-sm font-light leading-[1.8] text-[#141413]/85">
                    {selectedItem.story}
                  </p>
                </div>

                <div className="mt-8 space-y-2 border-t border-[#E5E0D8] pt-5">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#141413]">
                    {selectedItem.location}
                  </p>
                  <p className="text-xs font-light text-[#66635E]">
                    {selectedItem.camera} · {selectedItem.exif}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      const note = `${selectedItem.category} — ${selectedItem.title}`;
                      setSelectedItem(null);
                      onBookSimilar?.(note);
                    }}
                    className="mt-5 inline-flex items-center gap-2 border-b border-[#141413] pb-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#141413] hover:border-[#7C5D43] hover:text-[#7C5D43]"
                  >
                    INQUIRE ABOUT A SIMILAR SHOOT
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
