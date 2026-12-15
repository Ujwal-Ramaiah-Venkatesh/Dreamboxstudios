import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Film, MapPin, Play, Sparkles, X } from 'lucide-react';
import StudioImage from './StudioImage';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/studioData';

export default function PortfolioGrid({ onBookSimilar }) {
  const [activeCategory, setActiveCategory] = useState('All Work');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems =
    activeCategory === 'All Work'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="work" className="bg-white px-4 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header & Category Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E4E0D8] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
              Photos &amp; Videos Gallery
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#161618] sm:text-5xl">
              Selected Work
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#52525B]">
              Browse curated wedding photography, model &amp; fashion portfolios, family milestones, and 4K cinema reels. Tap any photo or video to view full-screen.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] transition-all ${
                    active
                      ? 'bg-[#18181B] text-white'
                      : 'border border-[#E4E0D8] bg-[#FAF8F5] text-[#52525B] hover:border-[#8B5E3C] hover:text-[#161618]'
                  }`}
                >
                  {category === 'Videos & Reels' && <Film className="h-3 w-3" />}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Editorial Masonry Grid (Photos + Videos) */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item) => {
            const isVideo = item.mediaType === 'video';
            return (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedItem(item)}
                className="group break-inside-avoid cursor-pointer overflow-hidden rounded-xl border border-[#E4E0D8] bg-[#FAF8F5] transition-all duration-300 hover:border-[#8B5E3C]/60 hover:shadow-lg"
              >
                <div className="relative overflow-hidden">
                  {isVideo ? (
                    <div className="relative aspect-[9/16] w-full bg-[#141416]">
                      <video
                        src={item.videoSrc}
                        poster={item.src}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                        onMouseLeave={(e) => e.currentTarget.pause()}
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/10" />
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-black/45 text-white backdrop-blur-sm transition-transform group-hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5 fill-white" />
                        </span>
                      </div>
                      <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                        <Film className="h-2.5 w-2.5" /> Video
                      </span>
                    </div>
                  ) : (
                    <StudioImage
                      src={item.src}
                      alt={item.title}
                      className={`${item.tall ? 'aspect-[3/4]' : 'aspect-[4/5]'} w-full`}
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                      fallbackTitle={item.title}
                      fallbackSubtitle={item.location}
                    />
                  )}
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.16em] text-[#8B5E3C]">
                    <span>{item.category}</span>
                    <span className="text-[#52525B]">{item.couple}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-xl font-medium text-[#161618]">
                    {item.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#52525B]">
                    <MapPin className="h-3.5 w-3.5 text-[#8B5E3C]" />
                    {item.location}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Full-Screen High-Res Lightbox Modal (Photo or Video) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#141416]/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[90svh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E4E0D8] bg-white shadow-2xl md:grid-cols-12 md:overflow-hidden"
            >
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setSelectedItem(null)}
                className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E0D8] bg-white/95 text-[#161618] shadow-sm hover:border-[#8B5E3C]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center justify-center bg-[#141416] p-3 sm:p-4 md:col-span-6">
                {selectedItem.mediaType === 'video' ? (
                  <div className="aspect-[9/16] h-[54svh] max-h-[600px] w-auto overflow-hidden rounded-xl bg-black md:h-[74vh]">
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
                    className="h-[50svh] max-h-[640px] w-full rounded-xl bg-[#141416] md:h-[74vh]"
                    fallbackTitle={selectedItem.title}
                    fallbackSubtitle={selectedItem.location}
                  />
                )}
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-8 md:col-span-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B5E3C]">
                    <Sparkles className="h-3 w-3" />
                    {selectedItem.category}
                  </span>
                  <h3 className="mt-2 font-serif text-3xl text-[#161618]">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1 font-serif text-lg italic text-[#52525B]">
                    {selectedItem.couple}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                    {selectedItem.story}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#E4E0D8] pt-5">
                  <div className="flex items-center gap-2 text-xs text-[#161618]">
                    <MapPin className="h-3.5 w-3.5 text-[#8B5E3C]" />
                    <span>{selectedItem.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#161618]">
                    <Camera className="h-3.5 w-3.5 text-[#8B5E3C]" />
                    <span>{selectedItem.camera}</span>
                  </div>
                  <p className="rounded-lg bg-[#F3F1EC] px-3 py-2 font-mono text-[11px] text-[#52525B]">
                    {selectedItem.exif}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      const note = `${selectedItem.category} — ${selectedItem.title}`;
                      setSelectedItem(null);
                      onBookSimilar?.(note);
                    }}
                    className="mt-2 w-full rounded-full bg-[#18181B] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6F4E37]"
                  >
                    BOOK A SIMILAR SHOOT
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
