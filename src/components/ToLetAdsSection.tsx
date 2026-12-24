import { ArrowRight, ArrowUpRight, Film, ImageIcon } from 'lucide-react';
import {
  type AdSlotId,
  FREE_WBC_VIDEOS,
  buildAdPortalBookingUrl,
} from '../data/adSlotsData';
import { DEFAULT_PLAYLISTS } from '../data/videoPlaylistsStore';
import {
  cloudVideosToPlaylistItems,
  getActiveCloudFlyers,
  type CloudMediaItem,
} from '../data/adminMediaStore';
import { MultiVideoSlotPlayer } from './MultiVideoSlotPlayer';
import { RotatingFlyerCarousel } from './RotatingFlyerCarousel';

interface ToLetAdsSectionProps {
  onBookSlot: (slotId: AdSlotId) => void;
  onOpenAdvertising?: () => void;
  cloudMedia?: CloudMediaItem[];
}

const FLYER_SLOTS: { id: AdSlotId; slotNumber: string; title: string; subtitle: string }[] = [
  {
    id: 'flyer',
    slotNumber: '1',
    title: 'Single Size Flyer Slot (Front Page) — 1',
    subtitle: 'Supports 50+ rotating flyers · Changes automatically every 10 seconds.',
  },
  {
    id: 'flyer-2',
    slotNumber: '2',
    title: 'Single Size Flyer Slot (Front Page) — 2',
    subtitle: 'Supports 50+ rotating flyers · Changes automatically every 10 seconds.',
  },
];

export function ToLetAdsSection({ onOpenAdvertising, cloudMedia = [] }: ToLetAdsSectionProps) {
  const generalPortalUrl = buildAdPortalBookingUrl({});

  return (
    <section
      id="to-let"
      aria-label="TO LET Homepage Advertising Spaces"
      className="bg-[#f8fafc] py-12 lg:py-16 border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1.5">
              Homepage Advertising Space · Available Now
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] tracking-tight">
              Flyer Slot (Front Page) &amp; Business Class Video
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onOpenAdvertising && (
              <button
                type="button"
                onClick={onOpenAdvertising}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-300 bg-white hover:border-[#c59b38] text-[#0a1b34] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>View Ad Rates</span>
              </button>
            )}
            <a
              href={generalPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Register &amp; Book Slot</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={generalPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Booking Portal</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#d9b65c]" />
            </a>
          </div>
        </div>

        {/* Portion 1: Rotating Front Page Flyer Slots 1 & 2 (50+ Flyers · 10-Sec Auto Rotation) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {FLYER_SLOTS.map((slot) => {
            const slotPortalUrl = buildAdPortalBookingUrl({ slot: slot.id });
            const slotFlyers = getActiveCloudFlyers(cloudMedia, slot.id);
            return (
              <article
                key={slot.id}
                className="bg-[#050f1e] text-white rounded-lg border border-[#1c3b67] p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#ebd189] whitespace-nowrap">
                    <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Flyer Slot {slot.slotNumber} · Front Page</span>
                  </span>
                  <span className="font-mono tabular-nums text-white font-semibold whitespace-nowrap">
                    10s · $100 / £100 / €100 · PKR 25,000
                  </span>
                </div>

                <RotatingFlyerCarousel
                  items={slotFlyers}
                  fallbackTitle={slot.title}
                  fallbackSubtitle={slot.subtitle}
                  aspectClass="aspect-[16/9]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
                  <a
                    href={slotPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Book Flyer {slot.slotNumber}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={slotPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#ebd189] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    <span>Open Booking Portal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean 4-Category Official Rate Strip (Front Page Flyer · Double Size Flyer · Business Class Video · Executive Class Video) */}
        <div className="mt-4 mb-9 bg-white border border-slate-200 rounded-md px-4 py-3.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-0 lg:divide-x lg:divide-slate-200 text-xs">
          <div className="lg:pr-3 flex flex-col gap-0.5">
            <span className="font-semibold text-[#0a1b34]">Single Size Flyer Slot (Front Page)</span>
            <span className="font-mono font-bold text-[#9f791e] tabular-nums">
              $100 / £100 / €100 · PKR 25,000
            </span>
            <span className="text-[11px] text-slate-500">10-Sec Rotation · 30 Days</span>
          </div>
          <div className="lg:px-3 flex flex-col gap-0.5">
            <span className="font-semibold text-[#0a1b34]">Double Size Flyer Slot</span>
            <span className="font-mono font-bold text-[#9f791e] tabular-nums">
              $200 / £200 / €200 · PKR 50,000
            </span>
            <span className="text-[11px] text-slate-500">2× Full Width · 10-Sec · 30 Days</span>
          </div>
          <div className="lg:px-3 flex flex-col gap-0.5">
            <span className="font-semibold text-[#0a1b34]">Business Class Video</span>
            <span className="font-mono font-bold text-[#9f791e] tabular-nums">
              $200 / £200 / €200 · PKR 50,000
            </span>
            <span className="text-[11px] text-slate-500">10-Sec Video · 30 Days</span>
          </div>
          <div className="lg:pl-3 flex flex-col gap-0.5">
            <span className="font-semibold text-[#9f791e]">Executive Class Video</span>
            <span className="font-mono font-bold text-[#0a1b34] tabular-nums">
              $500 / £500 / €500 · PKR 100,000
            </span>
            <span className="text-[11px] text-slate-500">Flagship 10-Sec · 30 Days</span>
          </div>
        </div>

        {/* Portion 2: Business Class Video 1 & 2 */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0a1b34] tracking-tight">
                Business Class Video (10-Second Ad Space)
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Plays 10 seconds per video · Business Class Video 1 &amp; Business Class Video 2.
              </p>
            </div>
            <div className="font-mono text-xs sm:text-sm font-bold text-[#9f791e] tabular-nums shrink-0">
              $200 / £200 / €200 · PKR 50,000 / 30 Days
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {FREE_WBC_VIDEOS.map((video) => {
              const slotKey = video.slotNumber === '1' ? 'slot-01' : 'slot-02';
              const slotPortalUrl = buildAdPortalBookingUrl({ slot: video.slotId });
              return (
                <article
                  key={video.slotId}
                  className="flex flex-col bg-slate-50 border border-slate-200 rounded-lg overflow-hidden"
                >
                  <MultiVideoSlotPlayer
                    slotKey={slotKey}
                    slotLabel={`Business Class Video ${video.slotNumber}`}
                    defaultItems={DEFAULT_PLAYLISTS[slotKey]}
                    cloudItems={cloudVideosToPlaylistItems(cloudMedia, video.slotId)}
                  />

                  <div className="p-4 sm:p-5 flex flex-col justify-between gap-4 flex-1">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 mb-1.5">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#9f791e] whitespace-nowrap">
                          <Film className="w-3.5 h-3.5" />
                          <span>Business Class Video {video.slotNumber}</span>
                        </span>
                        <span className="font-mono tabular-nums text-[#0a1b34] font-semibold whitespace-nowrap">
                          10 sec · $200 / £200 / €200 · PKR 50,000 / 30 Days
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-[#0a1b34] leading-snug">
                        {video.title}
                      </h4>
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                      <a
                        href={slotPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Book Business Video {video.slotNumber}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#ebd189]" />
                      </a>

                      <div className="flex items-center gap-3.5 text-xs">
                        <a
                          href={slotPortalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          <span>Booking Portal</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={video.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-600 hover:text-[#0a1b34] underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          Watch on YouTube
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
