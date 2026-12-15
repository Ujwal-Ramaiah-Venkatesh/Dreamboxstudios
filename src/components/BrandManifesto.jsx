import React from 'react';
import { motion } from 'framer-motion';

export default function BrandManifesto() {
  return (
    <section className="border-b border-[#E5E0D8] bg-[#FAF9F6] px-5 py-24 sm:px-10 lg:py-36">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-4xl text-center"
      >
        <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#7C5D43]">
          The Philosophy
        </p>

        <h2 className="mt-7 font-serif text-3xl font-light leading-[1.25] text-[#141413] sm:text-5xl">
          We celebrate the unscripted—the quiet breath before the vows, the raw grace of a portrait, and the{' '}
          <span className="italic text-[#7C5D43]">fleeting light</span> that turns a moment into memory.
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm font-light leading-[1.85] text-[#66635E]">
          Rooted in Bangalore and travelling wherever stories unfold, Dreambox Studios documents weddings, model editorials, and intimate family milestones with unhurried museum restraint.
        </p>

        <div className="mx-auto mt-12 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#E5E0D8] pt-8 text-[10px] uppercase tracking-[0.26em] text-[#66635E]">
          <span>Weddings</span>
          <span className="text-[#E5E0D8]">/</span>
          <span>Model &amp; Editorial</span>
          <span className="text-[#E5E0D8]">/</span>
          <span>Maternity &amp; Family</span>
          <span className="text-[#E5E0D8]">/</span>
          <span>4K Cinema</span>
        </div>
      </motion.div>
    </section>
  );
}
