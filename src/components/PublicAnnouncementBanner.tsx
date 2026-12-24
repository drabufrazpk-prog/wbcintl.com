import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Megaphone,
  Pause,
  Play,
} from 'lucide-react';
import { portalLink } from '../data/wbcData';
import { type AdSlotId, buildAdPortalBookingUrl } from '../data/adSlotsData';
import { getActiveCloudFlyers, type CloudMediaItem } from '../data/adminMediaStore';
import { RotatingFlyerCarousel } from './RotatingFlyerCarousel';
import announcementGlobeBg from '../assets/images/wbc_global_notice_globe_1797956545126.jpg';

interface PublicAnnouncementBannerProps {
  cloudMedia?: CloudMediaItem[];
  onBookSlot: (slotId: AdSlotId) => void;
}

const DEFAULT_ANNOUNCEMENTS = [
  {
    id: 'global-expansion-2027',
    kicker: 'Official Global Notice',
    headline: 'WBC International 2027 Expansion & Membership Enrollment Open',
    body: 'Applications are now open for Business Members, Country & City Joint Venture Partners, Global Ambassadors, and Corporate Discount Partners across 100 target countries and 1,000 major business cities.',
    ctaLabel: 'Apply on Official Portal',
    ctaHref: portalLink('membership'),
  },
  {
    id: 'wbc-international-expo',
    kicker: 'Official Flagship Events in the World',
    headline: 'WBC International Expo — Call for Delegations',
    body: 'Manufacturers, exporters, and corporate leaders covering Health, Food, Beauty, Cloth & Textile, Machinery, and Robotics across Europe, Asia, Americas, Africa, Pakistan, and Qatar — dates under process.',
    ctaLabel: 'Explore Expo & Events',
    ctaHref: portalLink('events', { event: 'wbc-international-expo' }),
  },
  {
    id: 'verified-portal-notice',
    kicker: 'Public Advisory',
    headline: 'Official Registrations & Payments Exclusively via www.wbcportal.com',
    body: 'To ensure transparency and member verification, all official WBC International fees, advertising bookings, digital membership cards, and agreements are issued solely through the central portal.',
    ctaLabel: 'Open Verified Portal',
    ctaHref: portalLink(),
  },
];

const ROTATION_MS = 10000;

export function PublicAnnouncementBanner({
  cloudMedia = [],
}: PublicAnnouncementBannerProps) {
  const cloudAnnouncements = getActiveCloudFlyers(cloudMedia, 'public-announcement');
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (cloudAnnouncements.length > 0 || paused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % DEFAULT_ANNOUNCEMENTS.length);
    }, ROTATION_MS);
    return () => window.clearInterval(timer);
  }, [cloudAnnouncements.length, paused]);

  const active = DEFAULT_ANNOUNCEMENTS[slideIdx % DEFAULT_ANNOUNCEMENTS.length];
  const prev = () =>
    setSlideIdx((i) => (i - 1 + DEFAULT_ANNOUNCEMENTS.length) % DEFAULT_ANNOUNCEMENTS.length);
  const next = () => setSlideIdx((i) => (i + 1) % DEFAULT_ANNOUNCEMENTS.length);

  return (
    <section
      id="public-announcement"
      aria-label="Double-Size Public Announcement Banner"
      className="bg-[#f8fafc] pt-10 pb-2 lg:pt-12 lg:pb-4 border-b border-slate-200/70"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <article className="rounded-xl overflow-hidden border border-[#c59b38]/45 bg-[#050f1e] text-white shadow-[0_12px_32px_rgba(5,15,30,0.16)]">
          {/* Top quiet editorial metadata header */}
          <div className="px-6 sm:px-8 py-3.5 bg-[#071529] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#ebd189] font-semibold tracking-wide">
              <Megaphone className="w-4 h-4 shrink-0" />
              <span>Public Announcement</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="text-slate-200 font-normal">Double Size Flyer Banner</span>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <span className="text-slate-300 font-normal">10-Sec Auto Rotation</span>
            </div>

            <div className="font-mono font-bold text-white tabular-nums whitespace-nowrap">
              $200 / £200 / €200 · PKR 50,000{' '}
              <span className="font-sans font-normal text-slate-300">/ 30 Days</span>
            </div>
          </div>

          {cloudAnnouncements.length > 0 ? (
            <div className="p-5 sm:p-7">
              <RotatingFlyerCarousel
                items={cloudAnnouncements}
                fallbackTitle="Double-Size Public Announcement Space"
                fallbackSubtitle="Upload up to 50+ international public announcements and featured double-size flyers via the Admin Media Portal."
                aspectClass="aspect-[21/9]"
                large
              />
            </div>
          ) : (
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="relative min-h-[290px] sm:min-h-[340px] flex flex-col justify-between overflow-hidden"
            >
              {/* Bespoke International Globe Backdrop */}
              <img
                src={announcementGlobeBg}
                alt="WBC International glowing gold and sapphire globe"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-right opacity-100"
              />
              {/* Soft left-weighted scrim keeping headline legible while the globe shines brightly */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#050f1e]/88 via-[#050f1e]/52 to-transparent"
              />

              <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 flex-1">
                <div className="max-w-2xl space-y-3.5">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#fde68a] tracking-wide">
                    <span>{active.kicker}</span>
                    <span aria-hidden="true" className="text-white/35">
                      ·
                    </span>
                    <span className="font-mono tabular-nums text-slate-300">
                      {String(slideIdx + 1).padStart(2, '0')} /{' '}
                      {String(DEFAULT_ANNOUNCEMENTS.length).padStart(2, '0')}
                    </span>
                  </div>

                  <h2
                    key={active.id}
                    className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-[1.15] tracking-tight"
                  >
                    {active.headline}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                    {active.body}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={active.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#fde68a] hover:bg-[#fcd34d] text-[#050f1e] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>{active.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <a
                      href={buildAdPortalBookingUrl({ slot: 'public-announcement' })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>Publish Announcement</span>
                      <ArrowRight className="w-4 h-4 text-[#fde68a]" />
                    </a>
                  </div>
                </div>

                {/* Minimal Carousel Controls */}
                <div className="flex items-center gap-2 shrink-0 self-start lg:self-end">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous announcement"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#050f1e]/75 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? 'Resume announcements' : 'Pause announcements'}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#050f1e]/75 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
                  >
                    {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next announcement"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#050f1e]/75 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Subtle bottom progress indicators */}
              <div className="relative z-10 px-6 sm:px-10 lg:px-12 pb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {DEFAULT_ANNOUNCEMENTS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Show announcement ${idx + 1}: ${item.kicker}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === slideIdx
                          ? 'w-10 bg-[#fde68a]'
                          : 'w-4 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
                <a
                  href={buildAdPortalBookingUrl({ slot: 'public-announcement' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-medium text-[#ebd189] hover:text-white underline underline-offset-4 whitespace-nowrap"
                >
                  Open Booking Portal →
                </a>
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
