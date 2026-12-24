import { ArrowRight, ArrowUpRight, ImageIcon } from 'lucide-react';
import { DEDICATED_PAGES, type PageRoute } from '../data/programPagesData';
import { buildAdPortalBookingUrl } from '../data/adSlotsData';
import { getActiveCloudFlyers, type CloudMediaItem } from '../data/adminMediaStore';
import { RotatingFlyerCarousel } from './RotatingFlyerCarousel';

interface ProgramsDirectoryGridProps {
  onNavigate: (page: PageRoute) => void;
  cloudMedia?: CloudMediaItem[];
}

export function ProgramsDirectoryGrid({
  onNavigate,
  cloudMedia = [],
}: ProgramsDirectoryGridProps) {
  const posterFlyers = getActiveCloudFlyers(cloudMedia, 'flyer');
  const posterBookingUrl = buildAdPortalBookingUrl({ slot: 'flyer' });

  return (
    <section id="partnerships" className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-2">
            Dedicated Program Pages & Marketplace
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1b34] tracking-tight">
            Explore WBC International Programs &amp; Marketplace
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Open any dedicated page below for complete sector lists, fee schedules, responsibilities, eligibility criteria, and official registration links to <strong>www.wbcportal.com</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {DEDICATED_PAGES.map((page, idx) => (
            <button
              key={page.id}
              type="button"
              onClick={() => onNavigate(page.id)}
              className="group text-left p-6 rounded-lg border transition-colors cursor-pointer flex flex-col justify-between gap-6 bg-slate-50 text-slate-900 border-slate-200 hover:border-[#c59b38] hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#9f791e]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[11px] truncate text-slate-500">
                    {page.kicker}
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-[#0a1b34]">
                  {page.shortTitle}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {page.description}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a1b34] group-hover:text-[#9f791e]">
                <span>Open Full Page</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}

          {/* Single Size Flyer Advertisement Slot filling the remaining 2 grid columns above Membership */}
          <article
            aria-label="TO LET Single Size Flyer Slot"
            className="md:col-span-2 lg:col-span-2 bg-[#050f1e] text-white rounded-lg border border-[#c59b38]/60 p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#ebd189] whitespace-nowrap">
                <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Single Size Flyer</span>
              </span>
              <span className="font-mono tabular-nums text-white font-semibold whitespace-nowrap">
                10s · $100 / £100 / €100 · PKR 25,000
              </span>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <RotatingFlyerCarousel
                items={posterFlyers}
                fallbackTitle="Single Size Flyer"
                fallbackSubtitle="Display your company poster, trade offer, or event flyer directly above WBC Membership. Supports 50+ rotating flyers · Changes every 10 seconds."
                aspectClass="aspect-[16/7]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
              <a
                href={posterBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Book Single Size Flyer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={posterBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#ebd189] hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>Open Booking Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
