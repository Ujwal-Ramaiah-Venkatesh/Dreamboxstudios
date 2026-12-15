import React from 'react';
import { motion } from 'framer-motion';

export default function BrandManifesto() {
  return (
    <section className="border-b border-[#E4E0D8] bg-[#FAF8F5] px-4 py-16 sm:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-4xl text-center"
      >
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8B5E3C] sm:text-[11px]">
          The Dreambox Philosophy · Photography · Cinema · Editorial
        </p>
        <h2 className="mt-5 font-serif text-3xl font-normal leading-[1.2] text-[#161618] sm:text-5xl">
          We document the quiet pauses, the unscripted laughter, and the{' '}
          <span className="italic text-[#8B5E3C]">heirloom moments</span> that outlive trends.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#52525B] sm:text-base">
          Born in Bangalore, Dreambox Studios approaches weddings, fashion portfolios, and intimate family milestones with the patience of a fine-art monograph—stepping back so real emotion leads every frame.
        </p>
      </motion.div>
    </section>
  );
}
