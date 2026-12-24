import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ASSETS, portalLink } from '../data/wbcData';
import type { CoreUiTranslation } from '../data/languagesData';
import heroInternationalBg from '../assets/images/wbc_hero_flags_eu_clean_1797957443823.jpg';

interface HeroVideoProps {
  t: CoreUiTranslation;
  onExplore: () => void;
  onOpenEvents?: () => void;
}

const GOLD_TEXT_SHADOW = {
  textShadow: '0 2px 12px rgba(5, 15, 30, 0.92), 0 1px 3px rgba(5, 15, 30, 0.95)',
};

export function HeroVideo({ t, onExplore, onOpenEvents }: HeroVideoProps) {
  const [bgSrc, setBgSrc] = useState(heroInternationalBg);

  return (
    <section
      id="home"
      className="relative w-full min-h-[78vh] lg:min-h-[84vh] bg-[#050f1e] overflow-hidden flex flex-col justify-between"
    >
      {/* Static international skyline & world flags backdrop (no video / no animation) */}
      <img
        src={bgSrc}
        alt="International business skyline and world flags plaza"
        referrerPolicy="no-referrer"
        onError={() => {
          if (bgSrc !== ASSETS.worldMap) {
            setBgSrc(ASSETS.worldMap);
          }
        }}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Soft left-side navy gradient keeps hero text legible while white buildings & front flags shine brightly */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#050f1e]/68 via-[#050f1e]/20 to-transparent pointer-events-none"
      />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-10 flex-1 flex items-center">
        <div className="max-w-2xl bg-[#050f1e]/48 backdrop-blur-[2px] rounded-xl p-6 sm:p-8 border border-[#fccd6f]/35">
          <div
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#fccd6f] font-semibold mb-4 tracking-wide"
            style={GOLD_TEXT_SHADOW}
          >
            <span className="notranslate wbc-ltr-isolate">www.wbcintl.com</span>
            <span aria-hidden="true">·</span>
            <span>100 Countries</span>
            <span aria-hidden="true">·</span>
            <span>1,000 Cities</span>
          </div>

          <div className="flex items-center gap-3.5 mb-3">
            <img
              src={ASSETS.logo}
              alt="WBC International"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-16 md:h-20 w-auto object-contain shrink-0"
            />
            <div className="leading-tight">
              <div
                className="font-display font-bold tracking-tight text-[#fccd6f] flex flex-wrap items-baseline gap-2 notranslate wbc-ltr-isolate"
                style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3.1rem)', ...GOLD_TEXT_SHADOW }}
              >
                <span>WBC</span>
                <span className="font-sans text-xs sm:text-sm md:text-base font-bold tracking-[0.22em] text-[#fccd6f] uppercase">
                  International
                </span>
              </div>
              <p
                className="font-display italic text-lg sm:text-2xl text-[#fccd6f] font-semibold tracking-wide"
                style={GOLD_TEXT_SHADOW}
              >
                {t.heroSubtitle}
              </p>
            </div>
          </div>

          <h1
            className="font-display font-bold tracking-tight text-[#fccd6f] leading-[1.08] sr-only"
          >
            {t.heroTitle}
          </h1>

          <p
            className="mt-5 text-sm sm:text-base lg:text-lg text-[#fccd6f] leading-relaxed max-w-2xl font-semibold tracking-[0.02em]"
            style={GOLD_TEXT_SHADOW}
          >
            {t.heroTagline}
          </p>

          <p
            className="mt-4 text-sm sm:text-base text-[#fccd6f] leading-relaxed max-w-xl font-medium"
            style={GOLD_TEXT_SHADOW}
          >
            An independent private global business networking, trade, investment, and collaboration platform connecting entrepreneurs, companies, investors, women leaders, and students worldwide.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={portalLink('register')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] border border-[#fccd6f] font-semibold text-sm rounded-md whitespace-nowrap shrink-0 shadow-md transition-colors"
            >
              <span>{t.ctaJoin}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] border border-[#fccd6f] font-semibold text-sm rounded-md whitespace-nowrap shrink-0 cursor-pointer shadow-md transition-colors"
            >
              {t.ctaExplore}
            </button>
            {onOpenEvents && (
              <button
                type="button"
                onClick={onOpenEvents}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] border border-[#fccd6f] font-semibold text-sm rounded-md whitespace-nowrap shrink-0 cursor-pointer shadow-md transition-colors"
              >
                <span>Events, Competitions &amp; Conferences</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Bottom KPI strip */}
      <div className="relative z-10 w-full bg-white/92 backdrop-blur-md border-t border-slate-200/80">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-3">
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#9f791e] tabular-nums notranslate wbc-ltr-isolate">500+</div>
              <div className="text-xs text-slate-600 font-medium mt-0.5">Member Companies</div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#9f791e] tabular-nums notranslate wbc-ltr-isolate">20+</div>
              <div className="text-xs text-slate-600 font-medium mt-0.5">Global Representatives</div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#9f791e] tabular-nums notranslate wbc-ltr-isolate">100</div>
              <div className="text-xs text-slate-600 font-medium mt-0.5">Target Countries</div>
            </div>
            <div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-[#9f791e] tabular-nums notranslate wbc-ltr-isolate">1,000</div>
              <div className="text-xs text-slate-600 font-medium mt-0.5">Global Business Cities</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
