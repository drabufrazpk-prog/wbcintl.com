import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Store,
} from 'lucide-react';
import marketplaceImg from '../assets/images/wbc_marketplace_tech_fashion_1797958255357.jpg';
import marketplaceAntiquesImg from '../assets/images/wbc_marketplace_antiques_1797958964750.jpg';
import { portalLink } from '../data/wbcData';

interface GlobalMartBannerSectionProps {
  onOpenGlobalMart: () => void;
}

const MARKETPLACE_PILLARS = [
  {
    icon: Store,
    title: '50 Marketplace Categories',
    desc: 'All 50 WBC International Marketplace categories—health, robotics, textiles, fintech, e-commerce, energy & more.',
  },
  {
    icon: Globe2,
    title: 'Direct B2B Connections',
    desc: 'Wholesale buyers, manufacturers, importers, and exporters trading under one roof.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Portal Trade',
    desc: 'Seller onboarding, inquiries, and transactions handled securely at www.wbcportal.com.',
  },
  {
    icon: PackageCheck,
    title: 'Bulk, Export & Antiques',
    desc: 'Explore export-ready product lots, fine antique collectibles, and member-exclusive offers.',
  },
];

export function GlobalMartBannerSection({ onOpenGlobalMart }: GlobalMartBannerSectionProps) {
  const [techImgFailed, setTechImgFailed] = useState(false);
  const [antiquesImgFailed, setAntiquesImgFailed] = useState(false);
  const marketplacePortalUrl = portalLink('global-mart');

  return (
    <section
      id="global-mart-banner"
      aria-labelledby="marketplace-showcase-heading"
      className="bg-slate-50 py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Explore Our Global Platforms */}
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <p className="text-xs font-semibold text-[#9f791e] tracking-wide">
            Global Trade &amp; Export Showcase
          </p>
          <h2
            id="marketplace-showcase-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight"
          >
            WBC INTERNATIONAL MARKETPLACE
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Connecting Global Buyers &amp; Sellers Across 50 WBC International Marketplace Categories in 100 Target Countries.
          </p>
        </div>

        {/* Premium Navy, Gold & White Showcase Banner */}
        <article className="bg-[#0B1F3A] text-white rounded-xl overflow-hidden border border-[#C9A44C]/35 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Dual Showcase Gallery: Modern Tech/Fashion + Antique & Heritage Collection */}
            <div className="lg:col-span-6 p-4 sm:p-5 bg-[#071529] flex flex-col gap-4 justify-center">
              <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-white/10 bg-[#0B1F3A]">
                {!techImgFailed ? (
                  <img
                    src={marketplaceImg}
                    alt="Electronics, AI robot, garments, cosmetics, ladies shoes, handbag, smart TV, solar panel, and electric scooter representing WBC International Marketplace"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setTechImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#132f57] to-[#071529]">
                    <ShoppingBag className="w-16 h-16 text-[#C9A44C]/70" aria-hidden="true" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050f1e]/85 to-transparent"
                />
                <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold text-[#e8d193] tracking-wide">
                  Electronics · Robotics · Fashion · Cosmetics · Solar &amp; EV
                </span>
              </div>

              <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-[#C9A44C]/30 bg-[#0B1F3A]">
                {!antiquesImgFailed ? (
                  <img
                    src={marketplaceAntiquesImg}
                    alt="Museum-grade antique brassware, porcelain vase, celestial armillary globe, carved wooden chest, and gold pocket watch representing WBC International Marketplace Antique Collection"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setAntiquesImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#132f57] to-[#071529]">
                    <Store className="w-16 h-16 text-[#C9A44C]/70" aria-hidden="true" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050f1e]/85 to-transparent"
                />
                <span className="absolute bottom-2.5 left-3 text-[11px] font-semibold text-[#e8d193] tracking-wide">
                  Antique &amp; Heritage Products · Brassware · Porcelain · Collectibles
                </span>
              </div>
            </div>

            {/* Right Content Column */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <div className="flex items-center gap-2.5 text-[#C9A44C]">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#071529] border border-[#C9A44C]/50 shrink-0">
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold tracking-wide text-[#e8d193]">
                    Buy • Sell • Import • Export Worldwide
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight">
                    Discover Modern Goods, Antiques &amp; Global Exports
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-[58ch]">
                    Showcase your export-ready goods or source electronics, robotics, garments, cosmetics, antique collectibles, heavy agricultural machinery, airplanes, ships, vehicles, and bulk trade lots across 50 WBC International Marketplace categories worldwide.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {MARKETPLACE_PILLARS.map((item) => {
                    const PillarIcon = item.icon;
                    return (
                      <div
                        key={item.title}
                        className="rounded-lg bg-white/[0.04] border border-white/10 p-3.5 space-y-1"
                      >
                        <div className="flex items-center gap-2 text-[#e8d193]">
                          <PillarIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span className="text-xs font-bold text-white">{item.title}</span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={marketplacePortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  <span>EXPLORE MARKETPLACE</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={onOpenGlobalMart}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#e8d193] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>View 50 Marketplace Categories</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
