import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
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
    `Hello Dreambox Studios! I'd like to check availability for: ${
      form.packageSummary
    }. Name: ${form.name || 'Guest'}, Date: ${form.eventDate || 'TBD'}, Venue: ${
      form.venue || 'Bangalore'
    }.`
  );

  return (
    <>
      <section
        id="contact"
        className="border-t border-[#E4E0D8] bg-[#FAF8F5] px-4 pb-16 pt-20 sm:px-8 lg:pt-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Studio Info, Hours, WhatsApp & Collapsible FAQs */}
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
                Check Date Availability
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-[#161618] sm:text-5xl">
                Let&apos;s plan your shoot together.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#52525B]">
                Visit our Indiranagar or Koramangala studio by appointment, or drop your event dates below for a tailored lookbook and availability confirmation.
              </p>

              <div className="mt-7 space-y-3.5 border-y border-[#E4E0D8] py-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5E3C]" />
                  <div>
                    <p className="font-semibold text-[#161618]">{STUDIO_INFO.city}</p>
                    <p className="text-xs text-[#52525B]">{STUDIO_INFO.address}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#8B5E3C]" />
                  <span className="text-xs text-[#52525B]">{STUDIO_INFO.hours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#8B5E3C]" />
                  <a
                    href={`tel:${STUDIO_INFO.phone.replace(/\s+/g, '')}`}
                    className="font-medium text-[#161618] hover:text-[#8B5E3C]"
                  >
                    {STUDIO_INFO.phone}
                  </a>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <a
                    href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#18181B] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6F4E37]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WHATSAPP CHAT
                  </a>
                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D6D0C4] bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#161618] hover:border-[#8B5E3C] hover:text-[#8B5E3C]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    {STUDIO_INFO.handle}
                  </a>
                </div>
              </div>

              {/* Dedicated Instagram Account Check Card */}
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[#E4E0D8] bg-white p-4 shadow-sm transition-all hover:border-[#8B5E3C]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-[#8B5E3C] border border-[#E4E0D8]">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8B5E3C]">
                      Check Latest Reels &amp; Shoots
                    </p>
                    <p className="text-sm font-semibold text-[#161618]">
                      Instagram · {STUDIO_INFO.handle}
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-[#18181B] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                  OPEN ↗
                </span>
              </a>

              {/* Collapsible Booking & Delivery FAQs */}
              <div className="mt-7">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B5E3C]">
                  Booking &amp; Delivery FAQs
                </p>
                <div className="divide-y divide-[#E4E0D8] rounded-2xl border border-[#E4E0D8] bg-white">
                  {BOOKING_FAQS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.q} className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          className="flex w-full items-center justify-between gap-3 text-left text-xs font-semibold text-[#161618]"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#8B5E3C] transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Availability & Proposal Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E4E0D8] bg-white p-6 shadow-sm sm:p-10">
                {submitted ? (
                  <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F3F1EC] text-[#8B5E3C]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="font-serif text-3xl text-[#161618]">
                      Thank you, {form.name}.
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-[#52525B]">
                      We have received your inquiry for{' '}
                      <span className="font-medium text-[#161618]">{form.packageSummary}</span>. Our Bangalore producer will reply within 24 hours.
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      <a
                        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#18181B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#6F4E37]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        SEND ON WHATSAPP TOO
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="rounded-full border border-[#D6D0C4] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#161618]"
                      >
                        EDIT INQUIRY
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h3 className="font-serif text-2xl text-[#161618]">
                        Check Availability &amp; Request Proposal
                      </h3>
                      <p className="mt-1 text-xs text-[#52525B]">
                        Share your celebration or session details—zero obligation.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52525B]">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Aarav &amp; Meera"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full rounded-xl border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#161618] focus:border-[#8B5E3C] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52525B]">
                          Email or Phone *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="+91 98xxx xxxxx / email"
                          value={form.contact}
                          onChange={(e) => setForm({ ...form, contact: e.target.value })}
                          className="w-full rounded-xl border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#161618] focus:border-[#8B5E3C] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52525B]">
                          Event / Shoot Date
                        </label>
                        <input
                          type="date"
                          value={form.eventDate}
                          onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                          className="w-full rounded-xl border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#161618] focus:border-[#8B5E3C] focus:bg-white focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52525B]">
                          Venue / City
                        </label>
                        <input
                          type="text"
                          placeholder="Taj West End / Indiranagar / Coorg"
                          value={form.venue}
                          onChange={(e) => setForm({ ...form, venue: e.target.value })}
                          className="w-full rounded-xl border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#161618] focus:border-[#8B5E3C] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52525B]">
                        Selected Package / Session Estimate
                      </label>
                      <input
                        type="text"
                        value={form.packageSummary}
                        onChange={(e) => setForm({ ...form, packageSummary: e.target.value })}
                        className="w-full rounded-xl border border-[#8B5E3C]/40 bg-[#FAF8F5] px-4 py-3 text-xs font-medium text-[#161618] focus:border-[#8B5E3C] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#52525B]">
                        Shoot Notes
                      </label>
                      <textarea
                        rows="4"
                        placeholder="Tell us about your ceremonies, mood, guest count, or portrait goals..."
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        className="w-full rounded-xl border border-[#E4E0D8] bg-[#FAF8F5] px-4 py-3 text-sm text-[#161618] focus:border-[#8B5E3C] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button
                        type="submit"
                        className="flex-1 rounded-full bg-[#18181B] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6F4E37]"
                      >
                        REQUEST AVAILABILITY
                      </button>
                      <a
                        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D6D0C4] bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#161618] hover:border-[#8B5E3C] hover:text-[#8B5E3C]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        SEND VIA WHATSAPP
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Structured Gallery Footer */}
      <footer className="border-t border-[#E4E0D8] bg-white px-4 pb-24 pt-10 text-xs text-[#52525B] sm:px-8 lg:pb-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-lg font-medium text-[#161618]">
              {STUDIO_INFO.name} · {STUDIO_INFO.handle}
            </p>
            <p className="mt-1">
              {STUDIO_INFO.address} · {STUDIO_INFO.hours}
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-[11px] font-medium uppercase tracking-[0.16em]">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-[#161618]">
                {item.label}
              </a>
            ))}
          </div>

          <p className="text-[11px]">
            © {new Date().getFullYear()} Dreambox Studios. Booking Terms &amp; Privacy Policy apply.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Pill (Lifted above Mobile Bottom Nav) */}
      <a
        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${whatsappText}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Dreambox Studios"
        className="fixed bottom-20 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-[#E4E0D8] bg-[#18181B] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-xl transition-all hover:bg-[#6F4E37] lg:bottom-6 lg:right-6"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp Studio</span>
      </a>
    </>
  );
}
