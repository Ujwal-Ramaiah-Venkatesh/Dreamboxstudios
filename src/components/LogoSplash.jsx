import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function LogoSplash({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logoSrc, setLogoSrc] = useState('/logo/logo.jpg');
  const [logoFailed, setLogoFailed] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const duration = 2000; // Exact 2-second splash on every load & refresh
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      setProgress(Math.round(ratio * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVisible(false);
        setTimeout(() => {
          onComplete?.();
        }, 420);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleImgError = () => {
    if (logoSrc === '/logo/logo.jpg') {
      setLogoSrc('/logo/logo.png');
    } else {
      setLogoFailed(true);
    }
  };

  const circumference = 2 * Math.PI * 52;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="dreambox-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#FAF8F5] px-6 text-center"
        >
          {/* Circular Animated Progress Ring around Dreambox Logo */}
          <div className="relative flex h-32 w-32 items-center justify-center">
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#E4E0D8"
                strokeWidth="2"
              />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#8B5E3C"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - (circumference * progress) / 100}
              />
            </svg>

            <div className="h-24 w-24 overflow-hidden rounded-full border border-[#E4E0D8] bg-white shadow-sm">
              {!logoFailed ? (
                <img
                  src={logoSrc}
                  alt="Dreambox Studios Logo"
                  onError={handleImgError}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#F3F1EC] font-serif text-2xl text-[#8B5E3C]">
                  DB
                </div>
              )}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-6"
          >
            <h1 className="font-serif text-3xl font-medium tracking-wide text-[#161618] sm:text-4xl">
              Dreambox Studios
            </h1>
            <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B5E3C]">
              Bangalore · Photo &amp; Cinema
            </p>
          </motion.div>

          {/* Subtle progress bar */}
          <div className="mt-8 w-44">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#E4E0D8]">
              <div
                className="h-full bg-[#8B5E3C] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
