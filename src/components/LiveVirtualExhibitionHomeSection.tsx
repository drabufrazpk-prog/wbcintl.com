import { ArrowRight, ArrowUpRight, Building2, Globe2, Layers } from 'lucide-react';
import { EXHIBITION_CATEGORIES, LVE_IMAGES } from '../data/liveExhibitionData';
import type { ExhibitorRecord } from '../data/liveExhibitionStore';
import { portalLink } from '../data/wbcData';
import { CountryFlag } from './CountryFlag';

interface LiveVirtualExhibitionHomeSectionProps {
  approvedExhibitors: ExhibitorRecord[];
  onOpenExhibition: (initialTab?: string) => void;
  onOpenExhibitor: (slug: string) => void;
}

export function LiveVirtualExhibitionHomeSection({
  approvedExhibitors,
  onOpenExhibition,
  onOpenExhibitor,
}: LiveVirtualExhibitionHomeSectionProps) {
  const featuredCategories = EXHIBITION_CATEGORIES.slice(0, 6);
  const featuredCompanies = approvedExhibitors.filter((e) => e.isFeatured).slice(0, 3);
  const displayCompanies =
    featuredCompanies.length > 0 ? featuredCompanies : approvedExhibitors.slice(0, 3);
  const showcaseProducts = approvedExhibitors
    .flatMap((ex) =>
      (ex.productImages || []).slice(0, 2).map((imgUrl, idx) => ({
        id: `${ex.id}-${idx}`,
        imgUrl,
        companyName: ex.companyName,
        slug: ex.slug,
        country: ex.country,
        countryCode: ex.countryCode,
        category: ex.category,
        summary: ex.productsSummary || ex.description,
      })),
    )
    .slice(0, 4);

  return (
    <section
      id="live-virtual-exhibition"
      aria-label="WBC International Live Virtual Exhibition"
      className="bg-black text-white py-16 lg:py-20 border-b border-white/10"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Main Hero Split Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#ebd189] tracking-wide">
                24/7 International Digital Trade Platform
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight tracking-tight">
                WBC International LIVE VIRTUAL EXHIBITION
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
                Explore the World. Showcase Your Business. Connect Globally.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-neutral-300">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-[#ebd189]" />
                  <span>50 Categories</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#ebd189]" />
                  <span>100 Country Pavilions</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#ebd189]" />
                  <span>{approvedExhibitors.length} Approved Exhibitors</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#ebd189] font-semibold">
                  <span>100 Target Countries · 1,000 Major Business Cities · Contact: Members / Paid Pass</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenExhibition('halls')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-black text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Exhibition</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenExhibition('register')}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Become an Exhibitor</span>
              </button>
              <a
                href={portalLink('exhibition')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-[#ebd189] hover:text-white underline underline-offset-4 whitespace-nowrap"
              >
                <span>Book via Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenExhibition('halls')}
            className="lg:col-span-6 relative rounded-xl overflow-hidden border border-white/15 bg-[#0a0a0a] min-h-[260px] lg:min-h-[340px] group cursor-pointer text-left"
            aria-label="Enter WBC International Live Virtual Exhibition"
          >
            <img
              src={LVE_IMAGES.heroHall}
              alt="WBC International Live Virtual Exhibition main convention hall"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-white">
                  Main International Virtual Exhibition Hall
                </div>
                <div className="text-xs text-[#ebd189]">
                  50 Dedicated Product Halls · Product Galleries · B2B Meetings
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#C9A44C] text-black text-xs font-bold rounded shrink-0">
                <span>Enter</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        </div>

        {/* Short Featured Exhibition Categories (Distinct Product Photos) */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3">
            <h3 className="text-base sm:text-lg font-bold text-white">
              Featured Categories
            </h3>
            <button
              type="button"
              onClick={() => onOpenExhibition('categories')}
              className="text-xs font-semibold text-[#ebd189] hover:text-white inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <span>All 50 Categories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {featuredCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onOpenExhibition(`category:${cat.name}`)}
                className="group bg-[#111111] border border-white/10 hover:border-[#C9A44C] rounded-lg overflow-hidden text-left transition-colors cursor-pointer flex flex-col"
                title={`${cat.num}. ${cat.name} — ${cat.description}`}
              >
                <div className="aspect-[16/10] bg-black overflow-hidden relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                  />
                  <span className="absolute top-2 left-2 font-mono text-[10px] font-bold bg-black/85 text-[#ebd189] border border-[#C9A44C]/60 rounded px-1.5 py-0.5 leading-none">
                    {cat.num}
                  </span>
                </div>
                <div className="p-3 flex-1 flex flex-col justify-between gap-1">
                  <h4 className="text-[11px] sm:text-xs font-bold text-white group-hover:text-[#ebd189] leading-snug line-clamp-1">
                    {cat.name.replace(/ EXPO$/i, '')}
                  </h4>
                  <p className="text-[10px] text-neutral-400 line-clamp-1">
                    {cat.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Live Featured Exhibitors & Products (Real Firestore Data Only) */}
        {(displayCompanies.length > 0 || showcaseProducts.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            {displayCompanies.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold text-white">Featured Companies</h3>
                <div className="space-y-2.5">
                  {displayCompanies.map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => onOpenExhibitor(ex.slug)}
                      className="w-full flex items-center gap-3.5 p-3.5 rounded-lg bg-[#111111] border border-white/10 hover:border-[#C9A44C] text-left cursor-pointer transition-colors"
                    >
                      <CountryFlag
                        code={ex.countryCode}
                        label={ex.country}
                        className="w-7 h-5 rounded-[2px] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-white truncate">
                          {ex.companyName}
                        </div>
                        <div className="text-xs text-neutral-300 truncate">
                          {ex.category} · {ex.city}, {ex.country}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#ebd189] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {showcaseProducts.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-base font-bold text-white">Featured Products</h3>
                <div className="grid grid-cols-2 gap-3">
                  {showcaseProducts.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onOpenExhibitor(p.slug)}
                      className="rounded-lg overflow-hidden bg-[#111111] border border-white/10 hover:border-[#C9A44C] text-left cursor-pointer transition-colors"
                    >
                      <div className="aspect-[16/10] bg-black">
                        <img
                          src={p.imgUrl}
                          alt={`${p.companyName} product showcase`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-2.5">
                        <div className="text-xs font-bold text-white truncate">{p.companyName}</div>
                        <div className="text-[11px] text-neutral-300 truncate">{p.category}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
