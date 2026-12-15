import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Volume2, VolumeX } from 'lucide-react';
import { HERO_FEATURED_VIDEO } from '../data/studioData';

export default function HeroShowcase({ onExploreStories, onInquire }) {
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleSound = () => {
    setMuted((prev) => {
      const next = !prev;
      if (videoRef.current) videoRef.current.muted = next;
      return next;
    });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#0E0E0F] px-5 pb-20 pt-24 text-white sm:px-10 lg:py-0"
    >
      {/* Subtle Desktop Radial Depth */}
      <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_70%_50%,rgba(124,93,67,0.12)_0%,rgba(14,14,15,0.98)_65%)] lg:block" />

      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-12 lg:grid-cols-12">
        {/* Minimalist Poetic Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mx-auto flex max-w-2xl flex-col items-center text-center lg:col-span-7 lg:mx-0 lg:items-start lg:text-left"
        >
          <p className="text-[10px] font-light uppercase tracking-[0.32em] text-white/75">
            Bangalore · Destination
          </p>

          <h1 className="mt-6 font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#FAF9F6] sm:text-6xl xl:text-[4.4rem]">
            Quietly observing life’s{' '}
            <span className="italic text-[#D8C5B4]">truest chapters.</span>
          </h1>

          <p className="mt-6 text-[10px] font-light uppercase tracking-[0.28em] text-white/65">
            Weddings · Model Editorial · Maternity · Cinema
          </p>

          {/* Whisper-Quiet Text Links (Zero Chunky Pill Clutter) */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8 lg:justify-start">
            <button
              type="button"
              onClick={onExploreStories}
              className="group inline-flex items-center gap-2.5 border-b border-white/40 pb-1.5 text-[10px] font-normal uppercase tracking-[0.26em] text-white transition-colors hover:border-[#D8C5B4] hover:text-[#D8C5B4]"
            >
              EXPLORE STORIES
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onInquire}
              className="border-b border-transparent pb-1.5 text-[10px] font-light uppercase tracking-[0.26em] text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              INQUIRE
            </button>
          </div>
        </motion.div>

        {/* Single Responsive Reel 3 Container: Full-Bleed Mobile / Uncropped 9:16 Cinema Frame Desktop */}
        <div className="absolute inset-0 z-0 overflow-hidden lg:relative lg:inset-auto lg:z-10 lg:col-span-5 lg:mx-auto lg:aspect-[9/16] lg:h-[76vh] lg:max-h-[700px] lg:w-auto lg:bg-black">
          <video
            ref={videoRef}
            src={HERO_FEATURED_VIDEO.src}
            poster={HERO_FEATURED_VIDEO.poster}
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover object-[50%_20%]"
          />

          {/* Moody Editorial Scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/75 lg:bg-gradient-to-t lg:from-black/40 lg:via-transparent lg:to-black/15" />
        </div>
      </div>

      {/* Discreet Sound Toggle */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={muted ? 'Unmute hero video' : 'Mute hero video'}
        className="absolute bottom-20 right-5 z-30 inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[10px] font-light uppercase tracking-[0.24em] text-white/80 transition-colors hover:border-white hover:text-white sm:right-10 lg:bottom-8"
      >
        {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        <span>{muted ? 'SOUND OFF' : 'SOUND ON'}</span>
      </button>
    </section>
  );
}
