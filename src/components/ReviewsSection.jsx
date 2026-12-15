import React from 'react';
import { Star } from 'lucide-react';
import StudioImage from './StudioImage';
import { CLIENT_REVIEWS, STUDIO_INFO, TRUSTED_VENUES } from '../data/studioData';

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-y border-[#E4E0D8] bg-[#FAF8F5] px-4 py-20 sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
              Client Trust &amp; Testimonials
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#161618] sm:text-5xl">
              Words from families &amp; leaders we&apos;ve photographed
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E4E0D8] bg-white px-4 py-2 text-xs font-medium text-[#161618]">
            <div className="flex items-center gap-0.5 text-[#8B5E3C]">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="h-3.5 w-3.5 fill-[#8B5E3C]" />
              ))}
            </div>
            <span>{STUDIO_INFO.rating} · {STUDIO_INFO.reviewCount}</span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E4E0D8] bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1 text-[#8B5E3C]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className="h-3.5 w-3.5 fill-[#8B5E3C]" />
                  ))}
                </div>
                <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#161618]">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-[#E4E0D8] pt-4">
                <StudioImage
                  src={review.photo}
                  alt={review.name}
                  className="h-12 w-12 shrink-0 rounded-full border border-[#E4E0D8]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#161618]">{review.name}</p>
                  <p className="text-xs text-[#52525B]">{review.event}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bangalore Venues & Sectors Strip */}
        <div className="mt-12 rounded-2xl border border-[#E4E0D8] bg-white px-6 py-5">
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8B5E3C]">
            Regularly Documenting Celebrations &amp; Commissions At
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-serif text-[#52525B]">
            {TRUSTED_VENUES.map((venue) => (
              <span key={venue}>{venue}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
