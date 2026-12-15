import React, { useState } from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import {
  ADDONS,
  SINGLE_SESSIONS,
  WEDDING_PACKAGES,
  formatINR,
} from '../data/studioData';

export default function PackagesAndQuote({
  selectedPackageId,
  onSelectPackage,
  selectedAddons,
  onToggleAddon,
  onRequestQuote,
  onSelectSingleSession,
}) {
  const [tab, setTab] = useState('weddings'); // 'weddings' | 'sessions'

  const activePackage =
    WEDDING_PACKAGES.find((p) => p.id === selectedPackageId) || WEDDING_PACKAGES[1];

  const addonsTotal = ADDONS.reduce(
    (sum, addon) => (selectedAddons.includes(addon.id) ? sum + addon.price : sum),
    0
  );
  const totalEstimate = activePackage.price + addonsTotal;

  return (
    <section id="packages" className="bg-white px-4 py-20 sm:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Header & Tab Switcher */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#E4E0D8] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
              Transparent Pricing
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#161618] sm:text-5xl">
              Collections &amp; Session Booking
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#52525B]">
              Clear investment tiers in INR with no hidden deliverables—choose a multi-day wedding collection or book a dedicated studio session.
            </p>
          </div>

          <div className="inline-flex rounded-full border border-[#E4E0D8] bg-[#FAF8F5] p-1">
            <button
              type="button"
              onClick={() => setTab('weddings')}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                tab === 'weddings'
                  ? 'bg-[#18181B] text-white'
                  : 'text-[#52525B] hover:text-[#161618]'
              }`}
            >
              Wedding Collections
            </button>
            <button
              type="button"
              onClick={() => setTab('sessions')}
              className={`rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all ${
                tab === 'sessions'
                  ? 'bg-[#18181B] text-white'
                  : 'text-[#52525B] hover:text-[#161618]'
              }`}
            >
              Single-Session Shoots
            </button>
          </div>
        </div>

        {tab === 'weddings' ? (
          <>
            {/* 3-Column Wedding Tier Cards */}
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {WEDDING_PACKAGES.map((pkg) => {
                const isSelected = pkg.id === activePackage.id;
                return (
                  <div
                    key={pkg.id}
                    onClick={() => onSelectPackage(pkg.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectPackage(pkg.id);
                      }
                    }}
                    className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-7 transition-all duration-300 ${
                      isSelected
                        ? 'border-[#8B5E3C] bg-[#FAF8F5] shadow-md'
                        : 'border-[#E4E0D8] bg-white hover:border-[#8B5E3C]/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#F3F1EC] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
                          {pkg.tag}
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B5E3C]">
                            <Check className="h-3.5 w-3.5" /> Selected
                          </span>
                        )}
                      </div>

                      <h3 className="mt-5 font-serif text-3xl text-[#161618]">{pkg.name}</h3>
                      <p className="mt-2 font-serif text-3xl font-medium text-[#161618]">
                        {formatINR(pkg.price)}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#52525B]">
                        {pkg.subtitle}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-[#E4E0D8] pt-5">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-xs text-[#161618]">
                            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B5E3C]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPackage(pkg.id);
                      }}
                      className={`mt-7 w-full rounded-full py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                        isSelected
                          ? 'bg-[#18181B] text-white'
                          : 'border border-[#D6D0C4] bg-white text-[#161618] hover:border-[#8B5E3C] hover:text-[#8B5E3C]'
                      }`}
                    >
                      {isSelected ? 'SELECTED COLLECTION' : `CHOOSE ${pkg.name.toUpperCase()}`}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Customize Your Coverage Add-On Calculator */}
            <div className="mt-10 grid gap-8 rounded-3xl border border-[#E4E0D8] bg-[#FAF8F5] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8B5E3C]">
                  Customize Your Coverage
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#161618] sm:text-3xl">
                  Add bespoke films, drone, or heirloom prints
                </h3>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => onToggleAddon(addon.id)}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                          active
                            ? 'border-[#8B5E3C] bg-white shadow-sm'
                            : 'border-[#E4E0D8] bg-[#F3F1EC]/70 hover:border-[#8B5E3C]/50 hover:bg-white'
                        }`}
                      >
                        <div className="pr-2">
                          <p className="text-xs font-semibold text-[#161618]">{addon.label}</p>
                          <p className="mt-0.5 text-[11px] text-[#52525B]">
                            +{formatINR(addon.price)} · {addon.detail}
                          </p>
                        </div>
                        <span
                          className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                            active
                              ? 'border-[#18181B] bg-[#18181B] text-white'
                              : 'border-[#D6D0C4] bg-white text-[#52525B]'
                          }`}
                        >
                          {active ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#E4E0D8] bg-white p-6 shadow-sm lg:col-span-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8B5E3C]">
                    Estimated Total
                  </p>
                  <p className="mt-2 font-serif text-4xl font-medium text-[#161618]">
                    {formatINR(totalEstimate)}
                  </p>
                  <div className="mt-4 space-y-1.5 border-t border-[#E4E0D8] pt-4 text-xs text-[#52525B]">
                    <div className="flex justify-between">
                      <span>{activePackage.name}</span>
                      <span className="font-medium text-[#161618]">
                        {formatINR(activePackage.price)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Add-ons ({selectedAddons.length})</span>
                      <span className="font-medium text-[#161618]">
                        {formatINR(addonsTotal)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="mt-6 w-full rounded-full bg-[#18181B] py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6F4E37]"
                >
                  REQUEST THIS QUOTE
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Single-Session Storefront Cards */
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SINGLE_SESSIONS.map((session) => (
              <div
                key={session.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E4E0D8] bg-[#FAF8F5] p-6 transition-all hover:border-[#8B5E3C]/60 hover:bg-white hover:shadow-md"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B5E3C]">
                    {session.duration}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[#161618]">{session.name}</h3>
                  <p className="mt-2 font-serif text-3xl font-medium text-[#161618]">
                    {formatINR(session.price)}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#52525B]">
                    {session.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectSingleSession?.(session)}
                  className="mt-6 w-full rounded-full bg-[#18181B] py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#6F4E37]"
                >
                  BOOK THIS SESSION
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
