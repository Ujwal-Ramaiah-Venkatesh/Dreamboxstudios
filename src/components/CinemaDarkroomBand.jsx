import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import StudioImage from './StudioImage';
import { ALBUM_SPREADS, STUDIO_VIDEO_REELS } from '../data/studioData';

export default function CinemaDarkroomBand() {
  const stripRef = useRef(null);
  const [activeVideoReel, setActiveVideoReel] = useState(null);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [flipDirection, setFlipDirection] = useState(null);

  const totalSpreads = ALBUM_SPREADS.length;
  const currentSpread = ALBUM_SPREADS[spreadIndex];

  const scrollStrip = (dir) => {
    if (!stripRef.current) return;
    stripRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' });
  };

  const turnPage = (dir) => {
    if (dir === 'next' && spreadIndex < totalSpreads - 1) {
      setFlipDirection('next');
      setTimeout(() => {
        setSpreadIndex((prev) => prev + 1);
        setFlipDirection(null);
      }, 280);
    } else if (dir === 'prev' && spreadIndex > 0) {
      setFlipDirection('prev');
      setTimeout(() => {
        setSpreadIndex((prev) => prev - 1);
        setFlipDirection(null);
      }, 280);
    }
  };

  return (
    <section
      id="stories"
      className="bg-[#0E0E0F] px-5 py-24 text-[#FAF9F6] sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Cinema Films Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#C9A88D]">
              Motion &amp; Sound
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#FAF9F6] sm:text-6xl">
              Cinema <span className="italic text-[#D8C5B4]">Films</span>
            </h2>
          </div>

          <div className="flex items-center gap-5">
            <span className="hidden text-[10px] uppercase tracking-[0.22em] text-white/55 sm:inline">
              Select a reel to watch
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollStrip(-1)}
                aria-label="Scroll films left"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                <ChevronLeft className="h-4 w-4 stroke-[1.3]" />
              </button>
              <button
                type="button"
                onClick={() => scrollStrip(1)}
                aria-label="Scroll films right"
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white/80 transition-colors hover:border-white hover:text-white"
              >
                <ChevronRight className="h-4 w-4 stroke-[1.3]" />
              </button>
            </div>
          </div>
        </div>

        {/* Sharp Borderless 9:16 Cinema Reels Strip */}
        <div
          ref={stripRef}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {STUDIO_VIDEO_REELS.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setActiveVideoReel(reel)}
              className="group w-[235px] shrink-0 snap-start cursor-pointer sm:w-[270px]"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden bg-black">
                <video
                  src={reel.videoSrc}
                  poster={reel.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/5" />
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/45 bg-black/30 text-white backdrop-blur-sm transition-transform group-hover:scale-105">
                    <Play className="ml-0.5 h-4 w-4 fill-white" />
                  </span>
                </div>
              </div>

              <div className="mt-3.5">
                <p className="text-[9px] uppercase tracking-[0.24em] text-[#C9A88D]">
                  {reel.category}
                </p>
                <h3 className="mt-1 font-serif text-xl font-normal text-[#FAF9F6]">
                  {reel.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Archival Hand-Bound Linen Album Spread */}
        <div className="mt-28 border-t border-white/15 pt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#C9A88D]">
              Archival Keepsake
            </p>
            <h3 className="mt-3 font-serif text-4xl font-light text-[#FAF9F6] sm:text-5xl">
              Made to <span className="italic text-[#D8C5B4]">be held.</span>
            </h3>
            <p className="mt-4 text-xs font-light leading-[1.8] text-white/65">
              Hand-bound Belgian linen wedding monographs printed on 320 GSM cotton rag paper. Click any page to turn.
            </p>
          </div>

          <div className="perspective-2000 mx-auto mt-12 max-w-5xl">
            <div className="border border-white/15 bg-[#1B1A19] p-3 sm:p-5">
              <div className="preserve-3d relative grid min-h-[360px] grid-cols-1 overflow-hidden bg-[#FAF9F6] text-[#141413] md:min-h-[440px] md:grid-cols-2">
                <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-7 -translate-x-1/2 bg-gradient-to-r from-black/5 via-black/15 to-black/5 md:block" />

                <button
                  type="button"
                  onClick={() => turnPage('prev')}
                  disabled={spreadIndex === 0}
                  style={{ transformOrigin: 'right center' }}
                  className={`flex flex-col justify-between border-b border-[#E5E0D8] bg-[#FAF9F6] p-6 text-left transition-transform duration-500 sm:p-9 md:border-b-0 md:border-r ${
                    flipDirection === 'prev' ? 'md:[transform:rotateY(16deg)]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-[#66635E]">
                    <span>{currentSpread.chapter}</span>
                    <span>P. {spreadIndex * 2 + 1}</span>
                  </div>
                  <div className="my-5 bg-white p-2">
                    <StudioImage
                      src={currentSpread.leftPhoto}
                      alt={currentSpread.leftCaption}
                      className="aspect-[4/5] max-h-[340px] w-full"
                    />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#7C5D43]">
                    {currentSpread.leftCaption}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => turnPage('next')}
                  disabled={spreadIndex === totalSpreads - 1}
                  style={{ transformOrigin: 'left center' }}
                  className={`flex flex-col justify-between bg-[#F2EFE9] p-6 text-left transition-transform duration-500 sm:p-9 ${
                    flipDirection === 'next' ? 'md:[transform:rotateY(-18deg)]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-[#66635E]">
                    <span>Dreambox Archival Edition</span>
                    <span>P. {spreadIndex * 2 + 2}</span>
                  </div>
                  <div className="my-4 space-y-4">
                    <div className="bg-white p-2">
                      <StudioImage
                        src={currentSpread.rightPhoto}
                        alt={currentSpread.rightCaption}
                        className="aspect-[4/5] max-h-[290px] w-full"
                      />
                    </div>
                    <blockquote className="font-serif text-lg italic text-[#141413]">
                      {currentSpread.quote}
                    </blockquote>
                  </div>
                  <p className="text-[10px] text-[#66635E]">{currentSpread.rightCaption}</p>
                </button>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-8 text-[10px] uppercase tracking-[0.24em]">
              <button
                type="button"
                onClick={() => turnPage('prev')}
                disabled={spreadIndex === 0}
                className="border-b border-transparent pb-1 text-white/70 hover:border-white hover:text-white disabled:opacity-30"
              >
                ← PREV
              </button>
              <button
                type="button"
                onClick={() =>
                  spreadIndex < totalSpreads - 1 ? turnPage('next') : setSpreadIndex(0)
                }
                className="border-b border-[#D8C5B4] pb-1 text-[#D8C5B4] hover:border-white hover:text-white"
              >
                {spreadIndex < totalSpreads - 1 ? 'TURN THE PAGE' : 'RESTART ALBUM'}
              </button>
              <button
                type="button"
                onClick={() => turnPage('next')}
                disabled={spreadIndex === totalSpreads - 1}
                className="border-b border-transparent pb-1 text-white/70 hover:border-white hover:text-white disabled:opacity-30"
              >
                NEXT →
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Compact 9:16 Cinema Video Player Modal */}
      <AnimatePresence>
        {activeVideoReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideoReel(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/92 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92svh] w-full max-w-md overflow-y-auto bg-[#0E0E0F] p-4"
            >
              <button
                type="button"
                onClick={() => setActiveVideoReel(null)}
                aria-label="Close cinema player"
                className="absolute right-5 top-5 z-20 inline-flex h-8 w-8 items-center justify-center bg-black/70 text-white hover:text-[#D8C5B4]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto aspect-[9/16] h-[64svh] max-h-[660px] w-auto overflow-hidden bg-black">
                <video
                  src={activeVideoReel.videoSrc}
                  poster={activeVideoReel.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.22em] text-[#C9A88D]">
                    {activeVideoReel.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl text-white">{activeVideoReel.title}</h3>
                </div>
                <span className="text-[10px] text-white/55">{activeVideoReel.camera}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
