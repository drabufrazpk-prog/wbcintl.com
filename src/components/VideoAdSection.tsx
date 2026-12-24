import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { ASSETS, portalLink } from '../data/wbcData';
import { type AdSlotId, buildAdPortalBookingUrl } from '../data/adSlotsData';
import { DEFAULT_PLAYLISTS } from '../data/videoPlaylistsStore';
import { cloudVideosToPlaylistItems, type CloudMediaItem } from '../data/adminMediaStore';
import { MultiVideoSlotPlayer } from './MultiVideoSlotPlayer';

interface VideoAdSectionProps {
  onBookSlot?: (slotId: AdSlotId) => void;
  cloudMedia?: CloudMediaItem[];
}

const EXCELLENCE_SLIDES = [
  {
    kicker: 'World-Leading Companies',
    headline: 'Celebrating the Pioneers Shaping Global Commerce',
    quote:
      'Honoring visionary enterprises setting international benchmarks in trade, trust, innovation, and sustainable growth across continents.',
  },
  {
    kicker: 'Global Award Winners',
    headline: 'Recognizing Excellence, Integrity & Leadership',
    quote:
      'Saluting outstanding CEOs, exporters, women entrepreneurs, and changemakers whose achievements inspire markets in 100 nations.',
  },
  {
    kicker: 'Remarkable Achievements',
    headline: 'Where Great Ambitions Become Lasting Legacies',
    quote:
      'Connecting high-achieving founders, distinguished corporate leaders, and rising innovators to create meaningful global impact.',
  },
  {
    kicker: 'Global Champions of Progress',
    headline: 'Building Bridges of Prosperity Worldwide',
    quote:
      'Every milestone earned through dedication, partnership, and bold vision deserves a stage that unites the business world.',
  },
];

export function VideoAdSection({ cloudMedia }: VideoAdSectionProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [slidePaused, setSlidePaused] = useState(false);

  useEffect(() => {
    if (slidePaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % EXCELLENCE_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [slidePaused]);

  const activeSlide = EXCELLENCE_SLIDES[slideIdx];
  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + EXCELLENCE_SLIDES.length) % EXCELLENCE_SLIDES.length);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % EXCELLENCE_SLIDES.length);

  const executivePortalUrl = buildAdPortalBookingUrl({ slot: 'executive-10s' });

  return (
    <section
      id="video-ad"
      aria-label="World-Leading Companies Showcase and Executive Video"
      className="bg-white py-12 lg:py-16 border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Recognition Slide Placed Directly Above the Executive Video */}
        <div
          onMouseEnter={() => setSlidePaused(true)}
          onMouseLeave={() => setSlidePaused(false)}
          className="bg-[#050f1e] text-white rounded-lg border border-[#c59b38]/40 px-6 py-5 sm:px-8 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        >
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#ebd189] tracking-wide mb-2">
              <span className="inline-flex items-center gap-1.5">
                <Award className="w-4 h-4 shrink-0" />
                <span>{activeSlide.kicker}</span>
              </span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="font-mono tabular-nums text-slate-300">
                {String(slideIdx + 1).padStart(2, '0')} / {String(EXCELLENCE_SLIDES.length).padStart(2, '0')}
              </span>
            </div>

            <h2
              key={activeSlide.kicker}
              className="font-display text-2xl sm:text-3xl font-bold text-[#ebd189] tracking-tight leading-snug"
            >
              {activeSlide.headline}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
              {activeSlide.quote}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous recognition slide"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSlidePaused((p) => !p)}
                aria-label={slidePaused ? 'Resume slide rotation' : 'Pause slide rotation'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
              >
                {slidePaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next recognition slide"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              {EXCELLENCE_SLIDES.map((s, idx) => (
                <button
                  key={s.kicker}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Show slide ${idx + 1}: ${s.kicker}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === slideIdx ? 'w-7 bg-[#ebd189]' : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Executive Video Player + Compact ~1-Inch Horizontal Info & Rate Bar Below */}
        <div className="bg-[#050f1e] text-white rounded-lg overflow-hidden border border-slate-200">
          <div className="relative w-full bg-black">
            <MultiVideoSlotPlayer
              slotKey="executive-ad"
              slotLabel="Executive Class Video"
              defaultItems={DEFAULT_PLAYLISTS['executive-ad']}
              cloudItems={cloudMedia ? cloudVideosToPlaylistItems(cloudMedia, 'executive-10s') : undefined}
              objectFit="contain"
            />
            {/* Subtle non-blocking WBC INTERNATIONAL globe overlay inside video frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 flex items-center gap-2.5 px-3 py-1.5 rounded-md bg-[#050f1e]/80 backdrop-blur-sm border border-[#fde68a]/40 shadow-md"
            >
              <img
                src={ASSETS.logo}
                alt="WBC International"
                referrerPolicy="no-referrer"
                className="h-9 sm:h-10 w-auto object-contain shrink-0"
              />
              <div className="leading-none">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-sm sm:text-base font-bold text-[#fde68a] tracking-tight">
                    WBC
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-white uppercase">
                    International
                  </span>
                </div>
                <div className="text-[9px] text-slate-300 mt-0.5 tracking-wide">
                  World Business Collaboration
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#0a1b34] border-t border-white/15 px-4 sm:px-6 py-3 min-h-[1in] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            {/* Compact Title + Description */}
            <div className="min-w-0 flex-1 space-y-0.5">
              <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                WBC International — Executive Class Video
              </h3>
              <p className="text-[11px] text-slate-300 leading-snug max-w-2xl">
                Official introduction and flagship Executive Class showcase connecting enterprises, investors, women leaders, and students across 100 countries.
              </p>
            </div>

            {/* Compact Executive Class Pricing Line */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] shrink-0 lg:border-l lg:border-white/15 lg:pl-4">
              <div>
                <div className="text-[10px] text-slate-300">Executive Class Video · 10-Sec (Intl)</div>
                <div className="font-mono text-xs font-bold text-[#ebd189] tabular-nums whitespace-nowrap">
                  $500 / £500 / €500 <span className="font-sans font-normal text-slate-300">/ 30 Days</span>
                </div>
              </div>
              <div>
                <div className="text-[10px] text-slate-300">Executive Class Video · 10-Sec (Pakistan)</div>
                <div className="font-mono text-xs font-bold text-white tabular-nums whitespace-nowrap">
                  PKR 100,000 <span className="font-sans font-normal text-slate-300">/ 30 Days</span>
                </div>
              </div>
            </div>

            {/* Compact Action Links */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={executivePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-[11px] font-semibold rounded transition-colors whitespace-nowrap"
              >
                <span>Book Slot</span>
                <ArrowRight className="w-3 h-3" />
              </a>
              <a
                href={executivePortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-white/25 hover:border-[#ebd189] text-white hover:text-[#ebd189] text-[11px] font-semibold rounded transition-colors whitespace-nowrap"
              >
                <span>Portal</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={portalLink('membership')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#ebd189] hover:text-white underline underline-offset-4 whitespace-nowrap"
              >
                <span>Membership</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
