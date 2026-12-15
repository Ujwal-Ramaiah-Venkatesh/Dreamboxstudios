import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Film, Play, X } from 'lucide-react';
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
    stripRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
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
      className="bg-[#141416] px-4 py-20 text-[#FAF8F5] sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* Part A: Playable Horizontal Cinema Reels Strip (All 7 Studio Videos) */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B49C]">
              <Film className="h-3.5 w-3.5" />
              Dreambox Cinema Reels
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#FAF8F5] sm:text-5xl">
              Watch our <span className="italic text-[#D2B49C]">recent films.</span>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Swipe horizontally or tap any reel to watch our 4K wedding highlights, couple stories, and commercial productions in full screen.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              aria-label="Scroll reels left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#FAF8F5] transition-colors hover:border-[#D2B49C] hover:text-[#D2B49C]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              aria-label="Scroll reels right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#FAF8F5] transition-colors hover:border-[#D2B49C] hover:text-[#D2B49C]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Swipeable Video Reels */}
        <div
          ref={stripRef}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
        >
          {STUDIO_VIDEO_REELS.map((reel) => (
            <div
              key={reel.id}
              onClick={() => setActiveVideoReel(reel)}
              className="group w-[235px] shrink-0 snap-start cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E22] p-2.5 transition-all hover:border-[#D2B49C]/60 sm:w-[270px]"
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-black">
                <video
                  src={reel.videoSrc}
                  poster={reel.poster}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-black/45 text-white backdrop-blur-md transition-transform group-hover:scale-110">
                    <Play className="ml-0.5 h-5 w-5 fill-white" />
                  </span>
                </div>
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#D2B49C] backdrop-blur-sm">
                  {reel.category}
                </span>
              </div>

              <div className="mt-3 px-1 pb-1">
                <h3 className="font-serif text-lg text-[#FAF8F5]">{reel.title}</h3>
                <p className="mt-0.5 text-[11px] text-white/60">{reel.camera}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Part B: Interactive 3D Lay-Flat Album Preview */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B49C]">
              Archival Keepsake
            </p>
            <h3 className="mt-2 font-serif text-3xl font-normal text-[#FAF8F5] sm:text-5xl">
              Made to <span className="italic text-[#D2B49C]">be held.</span>
            </h3>
            <p className="mt-3 text-sm text-white/70">
              Hand-bound Belgian linen wedding albums on 320 GSM lay-flat cotton paper. Click a page or turn the spread below.
            </p>
          </div>

          <div className="perspective-2000 mx-auto mt-10 max-w-5xl">
            <div className="rounded-2xl border border-white/15 bg-[#232120] p-3 shadow-2xl sm:p-5">
              <div className="preserve-3d relative grid min-h-[360px] grid-cols-1 overflow-hidden rounded-lg bg-[#FAF8F5] text-[#161618] md:min-h-[430px] md:grid-cols-2">
                <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-7 -translate-x-1/2 bg-gradient-to-r from-black/5 via-black/15 to-black/5 md:block" />

                <button
                  type="button"
                  onClick={() => turnPage('prev')}
                  disabled={spreadIndex === 0}
                  style={{ transformOrigin: 'right center' }}
                  className={`flex flex-col justify-between border-b border-[#E4E0D8] bg-[#FAF8F5] p-6 text-left transition-transform duration-500 sm:p-8 md:border-b-0 md:border-r ${
                    flipDirection === 'prev' ? 'md:[transform:rotateY(16deg)]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-[#52525B]">
                    <span>{currentSpread.chapter}</span>
                    <span>P. {spreadIndex * 2 + 1}</span>
                  </div>
                  <div className="my-4 overflow-hidden rounded border border-[#E4E0D8] bg-white p-2 shadow-sm">
                    <StudioImage
                      src={currentSpread.leftPhoto}
                      alt={currentSpread.leftCaption}
                      className="aspect-[4/5] w-full max-h-[340px]"
                    />
                  </div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8B5E3C]">
                    {currentSpread.leftCaption}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => turnPage('next')}
                  disabled={spreadIndex === totalSpreads - 1}
                  style={{ transformOrigin: 'left center' }}
                  className={`flex flex-col justify-between bg-[#F3F1EC] p-6 text-left transition-transform duration-500 sm:p-8 ${
                    flipDirection === 'next' ? 'md:[transform:rotateY(-18deg)]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.18em] text-[#52525B]">
                    <span>Dreambox Archival Edition</span>
                    <span>P. {spreadIndex * 2 + 2}</span>
                  </div>
                  <div className="my-4 space-y-3">
                    <div className="overflow-hidden rounded border border-[#E4E0D8] bg-white p-2 shadow-sm">
                      <StudioImage
                        src={currentSpread.rightPhoto}
                        alt={currentSpread.rightCaption}
                        className="aspect-[4/5] w-full max-h-[290px]"
                      />
                    </div>
                    <blockquote className="font-serif text-lg italic text-[#161618]">
                      {currentSpread.quote}
                    </blockquote>
                  </div>
                  <p className="text-[11px] text-[#52525B]">{currentSpread.rightCaption}</p>
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => turnPage('prev')}
                disabled={spreadIndex === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#FAF8F5] disabled:opacity-35"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  spreadIndex < totalSpreads - 1 ? turnPage('next') : setSpreadIndex(0)
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F5] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#141416] transition-colors hover:bg-[#D2B49C]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {spreadIndex < totalSpreads - 1 ? 'TURN THE PAGE' : 'RESTART ALBUM'}
              </button>
              <button
                type="button"
                onClick={() => turnPage('next')}
                disabled={spreadIndex === totalSpreads - 1}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#FAF8F5] disabled:opacity-35"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Video Player Modal */}
      <AnimatePresence>
        {activeVideoReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideoReel(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92svh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/15 bg-[#141416] p-3 shadow-2xl sm:p-4"
            >
              <button
                type="button"
                onClick={() => setActiveVideoReel(null)}
                aria-label="Close video player"
                className="absolute right-5 top-5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white hover:bg-black"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="mx-auto aspect-[9/16] h-[64svh] max-h-[660px] w-auto overflow-hidden rounded-xl bg-black">
                <video
                  src={activeVideoReel.videoSrc}
                  poster={activeVideoReel.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 pb-1">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D2B49C]">
                    {activeVideoReel.category}
                  </p>
                  <h3 className="font-serif text-xl text-white">{activeVideoReel.title}</h3>
                </div>
                <span className="text-xs text-white/60">{activeVideoReel.camera}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
