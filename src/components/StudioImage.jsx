import React, { useState } from 'react';

export default function StudioImage({
  src,
  alt = 'Dreambox Studios Editorial Frame',
  className = '',
  imgClassName = '',
  fit = 'cover',
  fallbackTitle = 'Dreambox Studios',
  fallbackSubtitle = 'Bangalore · Editorial Archive',
  loading = 'lazy',
  style,
}) {
  const [failed, setFailed] = useState(false);

  const fitClasses =
    fit === 'contain'
      ? 'object-contain object-center'
      : 'object-cover object-[50%_18%]';

  return (
    <div className={`relative overflow-hidden bg-[#F3F1EC] ${className}`}>
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          draggable={false}
          style={style}
          onError={() => setFailed(true)}
          className={`h-full w-full select-none ${fitClasses} ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F3F1EC] p-6 text-center">
          <svg
            viewBox="0 0 64 64"
            className="mb-3 h-9 w-9 text-[#8B5E3C]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <rect x="10" y="16" width="44" height="32" rx="3" />
            <circle cx="32" cy="32" r="9" />
            <circle cx="32" cy="32" r="4" />
            <path d="M22 16l3-5h14l3 5" />
          </svg>
          <p className="font-serif text-base italic text-[#161618]">{fallbackTitle}</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#52525B]">
            {fallbackSubtitle}
          </p>
        </div>
      )}
    </div>
  );
}
