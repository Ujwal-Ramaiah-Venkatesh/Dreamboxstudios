import React from 'react';
import StudioImage from './StudioImage';
import { CLIENT_REVIEWS, TRUSTED_VENUES } from '../data/studioData';

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-t border-[#E5E0D8] bg-[#FAF9F6] px-5 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="border-b border-[#E5E0D8] pb-8">
          <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#7C5D43]">
            Words &amp; Reflections
          </p>
          <h2 className="mt-3 font-serif text-4xl font-light text-[#141413] sm:text-6xl">
            From those we’ve <span className="italic text-[#7C5D43]">documented</span>
          </h2>
        </div>

        {/* Quiet Editorial Pull-Quotes */}
        <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-14">
          {CLIENT_REVIEWS.map((review) => (
            <article key={review.id} className="flex flex-col justify-between">
              <p className="font-serif text-2xl font-light italic leading-[1.4] text-[#141413]">
                “{review.quote}”
              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-[#E5E0D8] pt-5">
                <StudioImage
                  src={review.photo}
                  alt={review.name}
                  className="h-12 w-12 shrink-0"
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#141413]">
                    {review.name}
                  </p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#66635E]">
                    {review.event}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Restrained Typographic Venue Strip */}
        <div className="mt-20 border-t border-[#E5E0D8] pt-10 text-center">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#7C5D43]">
            Venues &amp; Heritage Houses
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 font-serif text-lg italic text-[#66635E]">
            {TRUSTED_VENUES.map((venue) => (
              <span key={venue}>{venue}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
