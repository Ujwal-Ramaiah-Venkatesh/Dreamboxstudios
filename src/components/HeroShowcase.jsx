import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { CREDIBILITY_METRICS, HERO_FEATURED_VIDEO } from '../data/studioData';

export default function HeroShowcase({ onViewPackages, onBookConsultation, onViewWork }) {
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
    <section id="top" className="bg-[#FAF8F5]">
      {/* Mobile: Full-Bleed Vertical Video | Desktop: Crisp Split Cinema Showcase (No Cropping) */}
      <div className="relative flex min-h-[calc(100svh-132px)] w-full items-center overflow-hidden bg-[#141215] px-4 py-12 sm:px-8 lg:min-h-[600px] lg:h-[calc(100vh-148px)] lg:max-h-[760px] lg:py-8">
        {/* Subtle Desktop Ambient Glow */}
        <div className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_72%_50%,rgba(201,150,132,0.16)_0%,rgba(20,18,21,0.96)_60%)] lg:block" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 mx-auto flex w-full max-w-2xl flex-col items-center text-center lg:col-span-7 lg:mx-0 lg:items-start lg:text-left"
          >
            {/* Location Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#1E161C]/80 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F5] backdrop-blur-md sm:text-[11px]">
              <Sparkles className="h-3 w-3 text-[#D6A695]" />
              BANGALORE • KARNATAKA
            </div>

            {/* Serif Display Title */}
            <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-white sm:text-5xl xl:text-6xl">
              Crafting Timeless{' '}
              <span className="italic font-normal text-[#E5BCAE]">Visual Stories</span>
            </h1>

            {/* Dot-Separated Specialty Line */}
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-xs">
              WEDDINGS • PRE-WEDDING • MODEL PORTFOLIOS • FILMS
            </p>

            {/* Italic Tagline */}
            <p className="mt-2 font-serif text-lg italic text-white/85 sm:text-xl">
              You Dream It, We Frame It
            </p>

            {/* Dual Stacked/Inline App-Style Pill CTA Buttons */}
            <div className="mt-7 flex w-full max-w-sm flex-col gap-3 sm:max-w-lg sm:flex-row sm:justify-center lg:justify-start">
              <button
                type="button"
                onClick={onViewPackages}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C99684] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#161618] shadow-lg transition-all hover:bg-[#D7A796] sm:w-auto sm:rounded-full"
              >
                VIEW PACKAGES
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-[#1E161C]/90 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-lg backdrop-blur-md transition-all hover:border-[#C99684] hover:bg-[#2A1F27] sm:w-auto sm:rounded-full"
              >
                BOOK CONSULTATION
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onViewWork}
              className="mt-5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/75 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              Explore Photos &amp; Videos Gallery ↓
            </button>
          </motion.div>

          {/* Single Responsive Video Container: Full-Bleed on Mobile, Crisp Uncropped 9:16 Cinema Frame on Desktop */}
          <div className="absolute inset-0 z-0 overflow-hidden lg:relative lg:inset-auto lg:z-10 lg:col-span-5 lg:mx-auto lg:aspect-[9/16] lg:h-[66vh] lg:max-h-[630px] lg:w-auto lg:rounded-3xl lg:border lg:border-white/20 lg:bg-black lg:shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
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

            {/* Mobile Contrast Scrim (Light subtle edge fade only on desktop) */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141013]/65 via-[#141013]/55 to-[#141013]/80 lg:bg-gradient-to-t lg:from-black/50 lg:via-transparent lg:to-black/15" />

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? 'Unmute hero video' : 'Mute hero video'}
              className="absolute bottom-4 right-4 z-30 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-[#141013]/75 px-3.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md transition-colors hover:border-[#C99684]"
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              <span>{muted ? 'Muted' : 'Sound On'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Immediate Credibility Strip */}
      <div className="border-b border-[#E4E0D8] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#E4E0D8] sm:grid-cols-4 sm:divide-y-0">
          {CREDIBILITY_METRICS.map((metric) => (
            <div key={metric.label} className="px-4 py-4 text-center sm:px-5 sm:py-6">
              <p className="font-serif text-xl font-medium text-[#161618] sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#52525B] sm:text-[11px]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
