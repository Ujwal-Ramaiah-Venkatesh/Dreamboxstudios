import React, { useState } from 'react';

export default function BrandLogo({ darkText = true, showWordmark = true, className = '' }) {
  const [logoSrc, setLogoSrc] = useState('/logo/logo.jpg');
  const [imgUnavailable, setImgUnavailable] = useState(false);

  const handleImageError = () => {
    if (logoSrc === '/logo/logo.png') {
      setImgUnavailable(true);
    } else {
      setLogoSrc('/logo/logo.png');
    }
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border ${
          darkText
            ? 'border-[#E4E0D8] bg-[#FAF8F5]'
            : 'border-white/20 bg-[#1E1E22]'
        }`}
      >
        {!imgUnavailable ? (
          <img
            src={logoSrc}
            alt="Dreambox Studios Logo"
            onError={handleImageError}
            className="h-full w-full object-cover"
          />
        ) : (
          <svg
            viewBox="0 0 40 40"
            className="h-6 w-6 text-[#8B5E3C]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <rect x="7" y="11" width="26" height="19" rx="2.5" />
            <circle cx="20" cy="20.5" r="5.5" />
            <path d="M14 11l2-3.5h8L26 11" />
          </svg>
        )}
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-serif text-lg font-medium tracking-[0.06em] ${
              darkText ? 'text-[#161618]' : 'text-[#FAF8F5]'
            }`}
          >
            Dreambox Studios
          </span>
          <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-[#8B5E3C]">
            Bangalore · Photo &amp; Cinema
          </span>
        </div>
      )}
    </div>
  );
}
