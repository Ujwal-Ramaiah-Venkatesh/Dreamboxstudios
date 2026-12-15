import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LogoSplash({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logoSrc, setLogoSrc] = useState('/logo/logo.png');
  const [logoFailed, setLogoFailed] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = 2000;
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Smooth ease-out curve for the progress arc
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVisible(false);
        setTimeout(() => {
          onComplete?.();
        }, 520);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleImgError = () => {
    if (logoSrc === '/logo/logo.png') {
      setLogoSrc('/logo/logo.jpg');
    } else {
      setLogoFailed(true);
    }
  };

  const outerCircumference = 2 * Math.PI * 116;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="dreambox-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-[#FAF9F6] px-6 text-center"
        >
          {/* Ambient Soft Radial Glow Breathing Behind Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 0.9, 0.65], scale: [0.7, 1.08, 1] }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(124,93,67,0.14)_0%,rgba(250,249,246,0)_70%)]"
          />

          {/* Concentric Orbital Rings + Focus-Pull Logo Emblem */}
          <div className="relative flex h-60 w-60 items-center justify-center sm:h-68 sm:w-68">
            {/* Outer Sweeping Progress Ring */}
            <svg viewBox="0 0 244 244" className="absolute inset-0 h-full w-full -rotate-90">
              <circle cx="122" cy="122" r="116" fill="none" stroke="#E5E0D8" strokeWidth="1" />
              <circle
                cx="122"
                cy="122"
                r="116"
                fill="none"
                stroke="#7C5D43"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={outerCircumference}
                strokeDashoffset={outerCircumference - (outerCircumference * progress) / 100}
              />
            </svg>

            {/* Counter-Rotating Inner Fine-Art Aperture Ring */}
            <motion.svg
              viewBox="0 0 244 244"
              initial={{ rotate: 0, opacity: 0 }}
              animate={{ rotate: -90, opacity: 0.55 }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <circle
                cx="122"
                cy="122"
                r="104"
                fill="none"
                stroke="#7C5D43"
                strokeWidth="0.75"
                strokeDasharray="4 8"
              />
            </motion.svg>

            {/* Focus-Pull Logo Reveal + Diagonal Light Sheen Sweep */}
            <motion.div
              initial={{ opacity: 0, scale: 0.78, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full sm:h-56 sm:w-56"
            >
              {!logoFailed ? (
                <img
                  src={logoSrc}
                  alt="Dreambox Studios"
                  onError={handleImgError}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#F2EFE9] font-serif text-4xl text-[#7C5D43]">
                  DB
                </div>
              )}

              {/* Subtle Light-Sheen Reflection Sweep */}
              <motion.div
                initial={{ x: '-140%', opacity: 0 }}
                animate={{ x: '160%', opacity: [0, 0.55, 0] }}
                transition={{ duration: 1.15, delay: 0.55, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />
            </motion.div>
          </div>

          {/* Letter-Spacing Compression Title Reveal */}
          <motion.p
            initial={{ opacity: 0, y: 12, letterSpacing: '0.26em' }}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.06em' }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-serif text-3xl font-light text-[#141413] sm:text-4xl"
          >
            Dreambox Studios
          </motion.p>

          {/* Expanding Hairline Rule */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 h-[1px] w-24 origin-center bg-[#7C5D43]/50"
          />

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.75, ease: 'easeOut' }}
            className="mt-3 text-[10px] font-normal uppercase tracking-[0.3em] text-[#66635E]"
          >
            Bangalore · Photography &amp; Cinema
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
