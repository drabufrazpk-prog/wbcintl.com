import { GLOBAL_COUNTRIES, TOTAL_COUNTRIES, type CountryEntry } from '../data/globalNetwork';
import { CountryFlag } from './CountryFlag';

interface FlagMarqueeProps {
  onSelectCountry: (country: CountryEntry) => void;
}

export function FlagMarquee({ onSelectCountry }: FlagMarqueeProps) {
  const rowA = GLOBAL_COUNTRIES;
  const rowB = [...GLOBAL_COUNTRIES, ...GLOBAL_COUNTRIES];

  return (
    <section
      aria-label={`${TOTAL_COUNTRIES} Countries Global Flag Showcase`}
      className="bg-gradient-to-r from-[#fef3c7] via-[#fde68a] to-[#fef3c7] border-y border-[#d9b24c]/60 py-5 overflow-hidden select-none"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 mb-3 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#050f1e]">
        <span className="font-bold tracking-wide text-[#050f1e]">
          {TOTAL_COUNTRIES} Target Countries · 1,000 Major Business Cities
        </span>
        <span className="hidden sm:inline font-medium text-[#050f1e]/75">
          Hover to pause · Select any flag to inspect cities
        </span>
      </div>

      <div dir="ltr" className="relative w-full overflow-hidden wbc-marquee-ltr">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-28 bg-gradient-to-r from-[#fef3c7] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-28 bg-gradient-to-l from-[#fef3c7] to-transparent z-10"
        />

        <div className="animate-wbc-marquee flex items-center gap-3.5 py-1">
          {rowB.map((country, idx) => (
            <button
              key={`${country.code}-${idx}`}
              type="button"
              onClick={() => onSelectCountry(country)}
              aria-label={`View ${country.name} business cities`}
              title={`${country.name} — ${country.cities.length} cities`}
              className="group flex items-center gap-3.5 px-4 py-3 rounded-lg bg-white border border-[#cfa438]/40 hover:border-[#9f791e] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
            >
              <CountryFlag
                code={country.code}
                label={country.name}
                className="w-14 h-9 sm:w-16 sm:h-11 rounded-[4px] shrink-0 shadow-sm border border-slate-100"
              />
              <div className="flex flex-col items-start leading-tight">
                <span className="text-sm font-bold text-[#050f1e] transition-colors">
                  {country.name}
                </span>
                <span className="text-[11px] font-medium text-[#050f1e]/70">
                  {country.cities.length} cities
                  {country.hub && idx < rowA.length ? ' · Hub' : ''}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
