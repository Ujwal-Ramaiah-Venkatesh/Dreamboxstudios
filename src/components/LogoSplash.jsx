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
      setProgress(Math.round(ratio * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setVisible(false);
        setTimeout(() => {
          onComplete?.();
        }, 480);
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

  const circumference = 2 * Math.PI * 106;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="dreambox-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#FAF9F6] px-6 text-center"
        >
          {/* Prominent Hairline Progress Ring + Large Crisp Logo */}
          <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
            <svg viewBox="0 0 224 224" className="absolute inset-0 h-full w-full -rotate-90">
              <circle cx="112" cy="112" r="106" fill="none" stroke="#E5E0D8" strokeWidth="1" />
              <circle
                cx="112"
                cy="112"
                r="106"
                fill="none"
                stroke="#7C5D43"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference - (circumference * progress) / 100}
              />
            </svg>

            <div className="flex h-48 w-48 items-center justify-center overflow-hidden rounded-full sm:h-56 sm:w-56">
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
            </div>
          </div>

          <p className="mt-7 font-serif text-3xl font-light tracking-[0.06em] text-[#141413] sm:text-4xl">
            Dreambox Studios
          </p>
          <p className="mt-2 text-[10px] font-normal uppercase tracking-[0.3em] text-[#66635E]">
            Bangalore · Photography &amp; Cinema
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
