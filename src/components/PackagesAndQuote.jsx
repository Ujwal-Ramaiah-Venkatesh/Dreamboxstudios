import React, { useState } from 'react';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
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
  const [tab, setTab] = useState('weddings');

  const activePackage =
    WEDDING_PACKAGES.find((p) => p.id === selectedPackageId) || WEDDING_PACKAGES[1];

  const addonsTotal = ADDONS.reduce(
    (sum, addon) => (selectedAddons.includes(addon.id) ? sum + addon.price : sum),
    0
  );
  const totalEstimate = activePackage.price + addonsTotal;

  return (
    <section
      id="packages"
      className="border-t border-[#E5E0D8] bg-white px-5 py-24 sm:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Architectural Header & Hairline Tab Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#E5E0D8] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-normal uppercase tracking-[0.3em] text-[#7C5D43]">
              Commissions &amp; Investment
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#141413] sm:text-6xl">
              Investment <span className="italic text-[#7C5D43]">Guide</span>
            </h2>
          </div>

          <div className="flex items-center gap-7">
            <button
              type="button"
              onClick={() => setTab('weddings')}
              className={`border-b pb-1 text-[10px] uppercase tracking-[0.22em] transition-colors ${
                tab === 'weddings'
                  ? 'border-[#7C5D43] font-medium text-[#141413]'
                  : 'border-transparent font-light text-[#66635E] hover:text-[#141413]'
              }`}
            >
              Wedding Collections
            </button>
            <button
              type="button"
              onClick={() => setTab('sessions')}
              className={`border-b pb-1 text-[10px] uppercase tracking-[0.22em] transition-colors ${
                tab === 'sessions'
                  ? 'border-[#7C5D43] font-medium text-[#141413]'
                  : 'border-transparent font-light text-[#66635E] hover:text-[#141413]'
              }`}
            >
              Private Studio Sessions
            </button>
          </div>
        </div>

        {tab === 'weddings' ? (
          <>
            {/* 3-Column Architectural Wedding Guide */}
            <div className="mt-12 grid divide-y divide-[#E5E0D8] border border-[#E5E0D8] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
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
                    className={`flex cursor-pointer flex-col justify-between p-8 transition-colors sm:p-10 ${
                      isSelected ? 'bg-[#FAF9F6]' : 'bg-white hover:bg-[#FAF9F6]/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em]">
                        <span className="text-[#7C5D43]">{pkg.tag}</span>
                        {isSelected && <span className="text-[#141413]">SELECTED</span>}
                      </div>

                      <h3 className="mt-5 font-serif text-3xl font-light text-[#141413]">
                        {pkg.name}
                      </h3>
                      <p className="mt-2 font-serif text-3xl font-normal text-[#141413]">
                        {formatINR(pkg.price)}
                      </p>
                      <p className="mt-4 text-xs font-light leading-[1.8] text-[#66635E]">
                        {pkg.subtitle}
                      </p>

                      <ul className="mt-8 space-y-3 border-t border-[#E5E0D8] pt-6">
                        {pkg.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-xs font-light text-[#141413]/85"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#7C5D43]" />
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
                      className={`mt-10 w-full border py-3.5 text-[10px] uppercase tracking-[0.24em] transition-colors ${
                        isSelected
                          ? 'border-[#141413] bg-[#141413] text-white'
                          : 'border-[#E5E0D8] text-[#141413] hover:border-[#141413]'
                      }`}
                    >
                      {isSelected ? 'SELECTED COLLECTION' : `SELECT ${pkg.name.toUpperCase()}`}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Quiet Bespoke Add-On Checklist */}
            <div className="mt-12 grid gap-10 border border-[#E5E0D8] bg-[#FAF9F6] p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#7C5D43]">
                  Bespoke Additions
                </p>
                <h3 className="mt-2 font-serif text-2xl font-light text-[#141413] sm:text-3xl">
                  Tailor your documentation
                </h3>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {ADDONS.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => onToggleAddon(addon.id)}
                        className={`flex items-center justify-between border px-4 py-3.5 text-left transition-colors ${
                          active
                            ? 'border-[#7C5D43] bg-white'
                            : 'border-[#E5E0D8] bg-transparent hover:border-[#7C5D43]/60'
                        }`}
                      >
                        <div className="pr-2">
                          <p className="text-xs font-normal text-[#141413]">{addon.label}</p>
                          <p className="mt-0.5 text-[10px] tracking-wide text-[#66635E]">
                            +{formatINR(addon.price)}
                          </p>
                        </div>
                        <span className="text-[#7C5D43]">
                          {active ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5 opacity-50" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-[#E5E0D8] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#7C5D43]">
                    Estimated Commission
                  </p>
                  <p className="mt-2 font-serif text-4xl font-light text-[#141413]">
                    {formatINR(totalEstimate)}
                  </p>
                  <p className="mt-3 text-xs font-light text-[#66635E]">
                    {activePackage.name} + {selectedAddons.length} bespoke additions
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onRequestQuote}
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[#141413] py-4 text-[10px] font-medium uppercase tracking-[0.24em] text-white transition-colors hover:bg-[#7C5D43]"
                >
                  REQUEST THIS COMMISSION
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Clean Architectural Private Session Index */
          <div className="mt-12 divide-y divide-[#E5E0D8] border-b border-[#E5E0D8]">
            {SINGLE_SESSIONS.map((session) => (
              <div
                key={session.id}
                className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center"
              >
                <div className="max-w-xl">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#7C5D43]">
                    {session.duration}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#141413] sm:text-3xl">
                    {session.name}
                  </h3>
                  <p className="mt-2 text-xs font-light leading-[1.8] text-[#66635E]">
                    {session.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-8 sm:justify-end">
                  <span className="font-serif text-2xl font-light text-[#141413]">
                    {formatINR(session.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectSingleSession?.(session)}
                    className="inline-flex items-center gap-1.5 border-b border-[#141413] pb-0.5 text-[10px] uppercase tracking-[0.22em] text-[#141413] hover:border-[#7C5D43] hover:text-[#7C5D43]"
                  >
                    INQUIRE <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
