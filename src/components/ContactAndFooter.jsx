import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronDown, Instagram, MessageCircle } from 'lucide-react';
import {
  ADDONS,
  BOOKING_FAQS,
  NAV_ITEMS,
  STUDIO_INFO,
  WEDDING_PACKAGES,
  formatINR,
} from '../data/studioData';

export default function ContactAndFooter({
  selectedPackageId,
  selectedAddons,
  customSessionNote,
}) {
  const activePackage =
    WEDDING_PACKAGES.find((p) => p.id === selectedPackageId) || WEDDING_PACKAGES[1];

  const chosenAddons = ADDONS.filter((a) => selectedAddons.includes(a.id));
  const totalEstimate =
    activePackage.price + chosenAddons.reduce((acc, a) => acc + a.price, 0);

  const computedSummary = customSessionNote
    ? customSessionNote
    : `${activePackage.name} (${formatINR(activePackage.price)})${
        chosenAddons.length
          ? ` + ${chosenAddons.map((a) => a.label).join(', ')}`
          : ''
      } — Est. ${formatINR(totalEstimate)}`;

  const [form, setForm] = useState({
    name: '',
    contact: '',
    eventDate: '',
    venue: '',
    guestCount: '',
    packageSummary: computedSummary,
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      packageSummary: computedSummary,
    }));
  }, [computedSummary]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Dreambox Studios! I would love to inquire about: ${
      form.packageSummary
    }. Name: ${form.name || 'Guest'}, Date: ${form.eventDate || 'TBD'}, Venue: ${
      form.venue || 'Bangalore'
    }.`
  );

  return (
    <>
      <section
        id="contact"
        className="border-t border-[#E5E0D8] bg-[#FAF9F6] px-5 pb-20 pt-24 sm:px-10 lg:pt-32"
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-16 lg:grid-cols-12">
            {/* Left Editorial Coordinates & Instagram Check */}
            <div className="lg:col-span-5">
              <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#7C5D43]">
                Get In Touch
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light text-[#141413] sm:text-6xl">
                Write to <span className="italic text-[#7C5D43]">us.</span>
              </h2>
              <p className="mt-5 max-w-md text-sm font-light leading-[1.85] text-[#66635E]">
                We take on a curated number of celebrations, model editorials, and intimate sessions each season so every story receives our undivided attention.
              </p>

              <div className="mt-10 space-y-5 border-t border-[#E5E0D8] pt-8 text-xs font-light text-[#141413]">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#7C5D43]">
                    The Studio
                  </p>
                  <p className="mt-1">{STUDIO_INFO.address}</p>
                  <p className="mt-0.5 text-[#66635E]">{STUDIO_INFO.hours}</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#7C5D43]">
                    Direct Line
                  </p>
                  <p className="mt-1">
                    {STUDIO_INFO.phone} · {STUDIO_INFO.email}
                  </p>
                </div>

                {/* Dedicated Instagram Account Check Card */}
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between border border-[#E5E0D8] bg-white px-5 py-4 transition-colors hover:border-[#7C5D43]"
                >
                  <div className="flex items-center gap-3.5">
                    <Instagram className="h-4 w-4 text-[#7C5D43]" />
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.24em] text-[#7C5D43]">
                        Follow &amp; Check Latest Reels
                      </p>
                      <p className="mt-0.5 text-sm font-normal text-[#141413]">
                        Instagram · {STUDIO_INFO.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#141413]" />
                </a>
              </div>

              {/* Minimalist Hairline FAQs */}
              <div className="mt-12">
                <p className="mb-4 text-[10px] uppercase tracking-[0.26em] text-[#7C5D43]">
                  Common Questions
                </p>
                <div className="divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
                  {BOOKING_FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.q} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="flex w-full items-center justify-between gap-4 text-left text-xs font-normal text-[#141413]"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 shrink-0 text-[#7C5D43] transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2.5 text-xs font-light leading-[1.8] text-[#66635E]">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Minimalist Underline Inquiry Form */}
            <div className="lg:col-span-7 lg:pl-8">
              <div className="border border-[#E5E0D8] bg-white p-7 sm:p-12">
                {submitted ? (
                  <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                    <p className="text-[10px] uppercase tracking-[0.28em] text-[#7C5D43]">
                      Note Received
                    </p>
                    <h3 className="mt-3 font-serif text-4xl font-light text-[#141413]">
                      Thank you, {form.name}.
                    </h3>
                    <p className="mt-4 max-w-md text-sm font-light leading-[1.8] text-[#66635E]">
                      Our Bangalore producer will respond within 24 hours regarding availability for{' '}
                      <span className="text-[#141413]">{form.packageSummary}</span>.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-6">
                      <a
                        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="border-b border-[#141413] pb-1 text-[10px] uppercase tracking-[0.24em] text-[#141413] hover:border-[#7C5D43] hover:text-[#7C5D43]"
                      >
                        CONTINUE ON WHATSAPP →
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="border-b border-transparent pb-1 text-[10px] uppercase tracking-[0.24em] text-[#66635E] hover:text-[#141413]"
                      >
                        EDIT NOTE
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid gap-8 sm:grid-cols-2">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.24em] text-[#66635E]">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Aarav & Meera"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="mt-2 w-full border-b border-[#E5E0D8] bg-transparent pb-2.5 text-sm font-light text-[#141413] placeholder:text-[#66635E]/45 focus:border-[#7C5D43] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.24em] text-[#66635E]">
                          Email or Phone *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="+91 98xxx xxxxx / email"
                          value={form.contact}
                          onChange={(e) => setForm({ ...form, contact: e.target.value })}
                          className="mt-2 w-full border-b border-[#E5E0D8] bg-transparent pb-2.5 text-sm font-light text-[#141413] placeholder:text-[#66635E]/45 focus:border-[#7C5D43] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-3">
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.24em] text-[#66635E]">
                          Event Date
                        </label>
                        <input
                          type="date"
                          value={form.eventDate}
                          onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                          className="mt-2 w-full border-b border-[#E5E0D8] bg-transparent pb-2.5 text-sm font-light text-[#141413] focus:border-[#7C5D43] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.24em] text-[#66635E]">
                          Venue / City
                        </label>
                        <input
                          type="text"
                          placeholder="Bangalore / Destination"
                          value={form.venue}
                          onChange={(e) => setForm({ ...form, venue: e.target.value })}
                          className="mt-2 w-full border-b border-[#E5E0D8] bg-transparent pb-2.5 text-sm font-light text-[#141413] placeholder:text-[#66635E]/45 focus:border-[#7C5D43] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-[0.24em] text-[#66635E]">
                          Guest Count / Shoot
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 250 guests / Model"
                          value={form.guestCount}
                          onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
                          className="mt-2 w-full border-b border-[#E5E0D8] bg-transparent pb-2.5 text-sm font-light text-[#141413] placeholder:text-[#66635E]/45 focus:border-[#7C5D43] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.24em] text-[#66635E]">
                        Selected Commission Summary
                      </label>
                      <input
                        type="text"
                        value={form.packageSummary}
                        onChange={(e) => setForm({ ...form, packageSummary: e.target.value })}
                        className="mt-2 w-full border-b border-[#7C5D43]/40 bg-transparent pb-2.5 text-xs font-normal text-[#141413] focus:border-[#7C5D43] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.24em] text-[#66635E]">
                        Tell us your story
                      </label>
                      <textarea
                        rows="3"
                        placeholder="Share the rhythm of your celebrations, aesthetic notes, or portrait vision..."
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        className="mt-2 w-full border-b border-[#E5E0D8] bg-transparent pb-2 text-sm font-light text-[#141413] placeholder:text-[#66635E]/45 focus:border-[#7C5D43] focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-5 pt-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        className="bg-[#141413] px-9 py-4 text-[10px] font-medium uppercase tracking-[0.26em] text-white transition-colors hover:bg-[#7C5D43]"
                      >
                        SEND INQUIRY
                      </button>

                      <a
                        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 border-b border-[#141413] pb-1 text-[10px] uppercase tracking-[0.22em] text-[#141413] hover:border-[#7C5D43] hover:text-[#7C5D43]"
                      >
                        MESSAGE ON WHATSAPP
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Museum Footer */}
      <footer className="border-t border-[#E5E0D8] bg-white px-5 pb-24 pt-10 text-[10px] uppercase tracking-[0.2em] text-[#66635E] sm:px-10 lg:pb-12">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <img
              src="/logo/logo.png"
              alt="Dreambox Studios"
              className="h-8 w-8 rounded-full border border-[#E5E0D8] bg-white object-contain p-0.5"
            />
            <span>
              {STUDIO_INFO.name} · {STUDIO_INFO.city}
            </span>
          </div>

          <div className="flex flex-wrap gap-6">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-[#141413]">
                {item.label}
              </a>
            ))}
          </div>

          <span>© {new Date().getFullYear()} {STUDIO_INFO.handle}</span>
        </div>
      </footer>

      {/* Discreet Floating WhatsApp Concierge Icon */}
      <a
        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Dreambox Studios"
        className="fixed bottom-20 right-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E0D8] bg-[#141413] text-[#FAF9F6] shadow-lg transition-colors hover:bg-[#7C5D43] lg:bottom-6 lg:right-6"
      >
        <MessageCircle className="h-4 w-4" />
      </a>
    </>
  );
}
