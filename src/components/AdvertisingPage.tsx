import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Film,
  ImageIcon,
  Layers,
  Link2,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import {
  AD_SLOT_OPTIONS,
  CURRENCY_META,
  type AdCurrency,
  type AdSlotId,
  buildAdPortalBookingUrl,
  buildSiteAdvertiseDeepLink,
  formatAdPrice,
} from '../data/adSlotsData';
import { WHATSAPP_DISPLAY, WHATSAPP_URL, WhatsAppIcon } from './WhatsAppIcon';

interface AdvertisingPageProps {
  initialSlot?: AdSlotId;
  onBack: () => void;
  onBookSlot: (slotId: AdSlotId) => void;
}

interface PackageTier {
  id: string;
  slotId: AdSlotId;
  category: 'flyer' | 'video';
  name: string;
  sizeFormat: string;
  slotsAvailable: string;
  intlMonthly: number;
  pkrMonthly: number;
  description: string;
  highlight?: boolean;
}

const PACKAGE_TIERS: PackageTier[] = [
  {
    id: 'tier-flyer-standard',
    slotId: 'flyer',
    category: 'flyer',
    name: 'Single Size Flyer Slot (Front Page)',
    sizeFormat: '10-Sec Rotation · 50+ Flyers · JPG / PNG / WebP',
    slotsAvailable: '4 Slots',
    intlMonthly: 100,
    pkrMonthly: 25000,
    description: 'Ideal for business posters, trade offers, product launches, and event flyers rotating every 10 seconds.',
  },
  {
    id: 'tier-flyer-double',
    slotId: 'flyer-double',
    category: 'flyer',
    name: 'Double Size Flyer Slot',
    sizeFormat: '2× Full Width · 10-Sec Rotation · 50+ Flyers',
    slotsAvailable: '2 Slots',
    intlMonthly: 200,
    pkrMonthly: 50000,
    description: 'Full-width double size banners including the Public Announcement banner directly below the Executive Class Video.',
  },
  {
    id: 'tier-video-standard',
    slotId: 'video-10s-1',
    category: 'video',
    name: 'Business Class Video',
    sizeFormat: '16:9 HD · 10-Sec Rotating Video',
    slotsAvailable: '4 Slots',
    intlMonthly: 200,
    pkrMonthly: 50000,
    description: 'Autoplay 10-second Business Class promotional videos (Business Class Video 1–4) with YouTube and direct link support.',
  },
  {
    id: 'tier-video-executive',
    slotId: 'executive-10s',
    category: 'video',
    name: 'Executive Class Video',
    sizeFormat: 'Flagship Full-Width · 10-Sec Video',
    slotsAvailable: '1 Slot',
    intlMonthly: 500,
    pkrMonthly: 100000,
    description: 'Top-tier Executive Class homepage video placement beneath World-Leading Companies.',
    highlight: true,
  },
];

const DURATIONS = [1, 3, 6, 12];

export function AdvertisingPage({ initialSlot, onBack }: AdvertisingPageProps) {
  const [currency, setCurrency] = useState<AdCurrency>('USD');
  const [filter, setFilter] = useState<'all' | 'flyer' | 'video'>('all');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!initialSlot) return;
    setFilter('all');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`ad-slot-${initialSlot}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [initialSlot]);

  const handleCopy = (key: string, url: string) => {
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 1800);
  };

  const generalPortalUrl = buildAdPortalBookingUrl({ currency });
  const siteAdvertiseUrl = buildSiteAdvertiseDeepLink(undefined, undefined);

  const visibleSlots =
    filter === 'all' ? AD_SLOT_OPTIONS : AD_SLOT_OPTIONS.filter((s) => s.type === filter);

  const getTierPrice = (tier: PackageTier, cur: AdCurrency) =>
    cur === 'PKR' ? tier.pkrMonthly : tier.intlMonthly;

  return (
    <div className="bg-slate-50 min-h-[80vh]">
      {/* Dark Navy Page Hero */}
      <section className="bg-[#050f1e] text-white border-b border-white/10 py-10 lg:py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#ebd189] hover:text-white mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home Page</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold text-[#ebd189] tracking-wide mb-2">
                Global Homepage Advertising · Official Rate Card
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                WBC International Advertising Packages &amp; Costs
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Promote your business, trade offers, exhibitions, and brand videos across 100 target countries on <strong>www.wbcintl.com</strong>. Review all monthly flyer, double-size banner, 10-second video, and Executive Class rates below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={generalPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Register &amp; Book Slot</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={generalPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 hover:border-[#ebd189] text-white hover:text-[#ebd189] text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Open Booking Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Key 4-Tier Rate Strip */}
          <div className="mt-10 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
            <div>
              <div className="text-slate-300 font-medium">Single Size Flyer Slot (Front Page)</div>
              <div className="mt-1 font-mono text-sm font-bold text-[#ebd189] tabular-nums">
                $100 / £100 / €100 · PKR 25,000
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">10-Sec Rotation · Per 30 Days</div>
            </div>
            <div>
              <div className="text-slate-300 font-medium">Double Size Flyer Slot</div>
              <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums">
                $200 / £200 / €200 · PKR 50,000
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">2× Full Width · Per 30 Days</div>
            </div>
            <div>
              <div className="text-slate-300 font-medium">Business Class Video</div>
              <div className="mt-1 font-mono text-sm font-bold text-[#ebd189] tabular-nums">
                $200 / £200 / €200 · PKR 50,000
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">10-Sec Video · Per 30 Days</div>
            </div>
            <div>
              <div className="text-[#ebd189] font-semibold">Executive Class Video</div>
              <div className="mt-1 font-mono text-sm font-bold text-white tabular-nums">
                $500 / £500 / €500 · PKR 100,000
              </div>
              <div className="text-[11px] text-slate-400 mt-0.5">Flagship 10-Sec · Per 30 Days</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 space-y-16">
        {/* Section 1: 4 Official Advertising Package Cards */}
        <section aria-labelledby="ad-packages-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1.5">
                Official Advertising Rates
              </p>
              <h2 id="ad-packages-heading" className="text-2xl sm:text-3xl font-bold text-[#0a1b34] tracking-tight">
                Monthly Rate Packages (30-Day Display)
              </h2>
            </div>

            <div
              role="group"
              aria-label="Select display currency"
              className="inline-flex items-center p-1 bg-slate-200/80 rounded-md self-start sm:self-auto"
            >
              {(Object.keys(CURRENCY_META) as AdCurrency[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    currency === code
                      ? 'bg-[#0a1b34] text-white'
                      : 'text-slate-600 hover:text-[#0a1b34]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PACKAGE_TIERS.map((tier) => {
              const price = getTierPrice(tier, currency);
              return (
                <article
                  key={tier.id}
                  className={`rounded-lg border p-6 flex flex-col justify-between gap-6 ${
                    tier.highlight
                      ? 'bg-[#0a1b34] text-white border-[#c59b38]'
                      : 'bg-white text-slate-900 border-slate-200'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1.5 font-semibold ${
                          tier.highlight ? 'text-[#ebd189]' : 'text-[#9f791e]'
                        }`}
                      >
                        {tier.category === 'flyer' ? (
                          <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Film className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{tier.slotsAvailable}</span>
                      </span>
                      <span className={tier.highlight ? 'text-slate-300' : 'text-slate-500'}>
                        30 Days
                      </span>
                    </div>

                    <h3 className={`text-lg font-bold leading-snug ${tier.highlight ? 'text-white' : 'text-[#0a1b34]'}`}>
                      {tier.name}
                    </h3>

                    <p className={`text-xs leading-relaxed ${tier.highlight ? 'text-slate-300' : 'text-slate-600'}`}>
                      {tier.description}
                    </p>

                    <div className={`pt-4 border-t ${tier.highlight ? 'border-white/15' : 'border-slate-200'}`}>
                      <div className={`font-mono text-2xl font-bold tabular-nums ${tier.highlight ? 'text-[#ebd189]' : 'text-[#0a1b34]'}`}>
                        {formatAdPrice(price, currency)}
                        <span className={`text-xs font-sans font-normal ${tier.highlight ? 'text-slate-300' : 'text-slate-500'}`}>
                          {' '}
                          / 30 Days
                        </span>
                      </div>
                      <div className={`mt-1.5 font-mono text-[11px] tabular-nums ${tier.highlight ? 'text-slate-300' : 'text-slate-500'}`}>
                        Intl: ${tier.intlMonthly} / £{tier.intlMonthly} / €{tier.intlMonthly}
                      </div>
                      <div className={`font-mono text-[11px] tabular-nums ${tier.highlight ? 'text-slate-300' : 'text-slate-500'}`}>
                        Pakistan: PKR {tier.pkrMonthly.toLocaleString('en-US')}
                      </div>
                    </div>

                    <div className={`text-[11px] pt-2 ${tier.highlight ? 'text-slate-300' : 'text-slate-600'}`}>
                      {tier.sizeFormat}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={buildAdPortalBookingUrl({ slot: tier.slotId, currency })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-md transition-colors ${
                        tier.highlight
                          ? 'bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e]'
                          : 'bg-[#0a1b34] hover:bg-[#11294b] text-white'
                      }`}
                    >
                      <span>Book Package</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={buildAdPortalBookingUrl({ slot: tier.slotId, currency })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-1 text-[11px] font-semibold underline underline-offset-4 ${
                        tier.highlight
                          ? 'text-[#ebd189] hover:text-white'
                          : 'text-[#0a1b34] hover:text-[#9f791e]'
                      }`}
                    >
                      <span>Open Booking Portal</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 2: Full Multi-Month Cost Breakdown Table */}
        <section aria-labelledby="cost-table-heading" className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#9f791e] mb-1">Full Cost Schedule</p>
              <h2 id="cost-table-heading" className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
                Multi-Month Campaign Cost Table ({currency})
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              All rates reflect continuous homepage display across 1, 3, 6, or 12 months.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0a1b34] text-white">
                <tr>
                  <th className="py-3.5 px-4 font-semibold rounded-tl-md">Advertising Slot Tier</th>
                  <th className="py-3.5 px-4 font-semibold whitespace-nowrap">Format &amp; Count</th>
                  <th className="py-3.5 px-4 font-semibold text-right whitespace-nowrap">Intl (USD/GBP/EUR)</th>
                  <th className="py-3.5 px-4 font-semibold text-right whitespace-nowrap">Pakistan (PKR)</th>
                  {DURATIONS.map((mo) => (
                    <th key={mo} className="py-3.5 px-3 font-semibold text-right whitespace-nowrap">
                      {mo} {mo === 1 ? 'Mo' : 'Mos'}
                    </th>
                  ))}
                  <th className="py-3.5 px-4 font-semibold text-right rounded-tr-md">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PACKAGE_TIERS.map((tier) => {
                  const unit = getTierPrice(tier, currency);
                  return (
                    <tr key={tier.id} className="hover:bg-slate-50">
                      <td className="py-4 px-4 font-bold text-[#0a1b34] whitespace-nowrap">
                        {tier.name}
                      </td>
                      <td className="py-4 px-4 text-slate-600 text-xs whitespace-nowrap">
                        {tier.slotsAvailable} · {tier.category === 'flyer' ? 'Flyer' : '10s Video'}
                      </td>
                      <td className="py-4 px-4 text-right font-mono font-semibold text-[#0a1b34] tabular-nums whitespace-nowrap">
                        ${tier.intlMonthly} / £{tier.intlMonthly} / €{tier.intlMonthly}
                      </td>
                      <td className="py-4 px-4 text-right font-mono font-semibold text-[#0a1b34] tabular-nums whitespace-nowrap">
                        PKR {tier.pkrMonthly.toLocaleString('en-US')}
                      </td>
                      {DURATIONS.map((mo) => (
                        <td
                          key={mo}
                          className="py-4 px-3 text-right font-mono font-semibold text-[#9f791e] tabular-nums whitespace-nowrap"
                        >
                          {formatAdPrice(unit * mo, currency)}
                        </td>
                      ))}
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <a
                          href={buildAdPortalBookingUrl({ slot: tier.slotId, currency })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-xs text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-4"
                        >
                          <span>Book</span>
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 3: All 11 Individual Advertising Slots Directory */}
        <section aria-labelledby="all-slots-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#9f791e] mb-1">All Available Spaces</p>
              <h2 id="all-slots-heading" className="text-2xl sm:text-3xl font-bold text-[#0a1b34] tracking-tight">
                Select Any Homepage Ad Slot ({visibleSlots.length})
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter ad slots"
              className="inline-flex items-center gap-1 p-1 bg-slate-200/80 rounded-md self-start sm:self-auto"
            >
              {[
                { id: 'all', label: 'All Slots (11)' },
                { id: 'flyer', label: 'Flyers (6)' },
                { id: 'video', label: 'Videos (5)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as 'all' | 'flyer' | 'video')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-[#0a1b34] text-white'
                      : 'text-slate-600 hover:text-[#0a1b34]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visibleSlots.map((slot) => {
              const isHighlighted = initialSlot === slot.id;
              return (
                <article
                  id={`ad-slot-${slot.id}`}
                  key={slot.id}
                  className={`scroll-mt-24 bg-white border rounded-lg p-6 flex flex-col justify-between gap-5 transition-colors ${
                    isHighlighted
                      ? 'border-[#c59b38] ring-2 ring-[#c59b38]/40'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[#9f791e]">
                        {slot.type === 'flyer' ? (
                          <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Film className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span>{slot.slotTag}</span>
                      </span>
                      <span className="font-mono font-bold text-[#0a1b34] tabular-nums">
                        ${slot.pricing.USD} / £{slot.pricing.GBP} / €{slot.pricing.EUR} · PKR{' '}
                        {slot.pricing.PKR.toLocaleString('en-US')} / 30 Days
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#0a1b34] leading-snug">{slot.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{slot.summary}</p>

                    <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                      {slot.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#c59b38] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={buildAdPortalBookingUrl({ slot: slot.id, currency })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>Book {slot.slotTag}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={buildAdPortalBookingUrl({ slot: slot.id, currency })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>Open Booking Portal</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 3B: Direct Booking Deep Links (www.wbcintl.com & www.wbcportal.com/advertise) */}
        <section
          aria-labelledby="deep-links-heading"
          className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f791e]">
                <Link2 className="w-3.5 h-3.5" />
                <span>Direct Booking Deep Links</span>
              </p>
              <h2 id="deep-links-heading" className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
                www.wbcintl.com Direct Booking Links
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Every front-page slot links directly to its matching booking slot on <strong>www.wbcportal.com/advertise</strong> and has a shareable <strong>www.wbcintl.com/advertise</strong> deep link.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy('site-root', siteAdvertiseUrl)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-300 bg-slate-50 hover:border-[#c59b38] text-[#0a1b34] text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedKey === 'site-root' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied /advertise</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy wbcintl.com/advertise</span>
                  </>
                )}
              </button>
              <a
                href={generalPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>wbcportal.com/advertise</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#ebd189]" />
              </a>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0a1b34] text-white">
                <tr>
                  <th className="py-3 px-4 font-semibold rounded-tl-md whitespace-nowrap">Slot</th>
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">Monthly Rate ({currency})</th>
                  <th className="py-3 px-4 font-semibold">www.wbcintl.com Deep Link</th>
                  <th className="py-3 px-4 font-semibold">Portal Booking URL</th>
                  <th className="py-3 px-4 font-semibold text-right rounded-tr-md whitespace-nowrap">Book</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {AD_SLOT_OPTIONS.map((slot) => {
                  const siteUrl = buildSiteAdvertiseDeepLink(slot.id);
                  const portalUrl = buildAdPortalBookingUrl({ slot: slot.id, currency });
                  const siteCopyKey = `site-${slot.id}`;
                  const portalCopyKey = `portal-${slot.id}`;
                  return (
                    <tr
                      key={slot.id}
                      className={initialSlot === slot.id ? 'bg-amber-50/70' : 'hover:bg-slate-50'}
                    >
                      <td className="py-3 px-4 font-bold text-[#0a1b34] whitespace-nowrap">
                        {slot.shortLabel}
                      </td>
                      <td className="py-3 px-4 font-mono font-semibold text-[#9f791e] tabular-nums whitespace-nowrap">
                        {formatAdPrice(slot.pricing[currency], currency)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <a
                            href={`/advertise?slot=${slot.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              window.history.pushState(null, '', `/advertise?slot=${slot.id}`);
                              setFilter('all');
                              const el = document.getElementById(`ad-slot-${slot.id}`);
                              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            }}
                            className="font-mono text-[11px] text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-2"
                          >
                            /advertise?slot={slot.id}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(siteCopyKey, siteUrl)}
                            aria-label={`Copy ${slot.shortLabel} site deep link`}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold border border-slate-300 rounded hover:border-[#c59b38] text-slate-600 hover:text-[#0a1b34] cursor-pointer"
                          >
                            {copiedKey === siteCopyKey ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedKey === siteCopyKey ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <a
                            href={portalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[11px] text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-2"
                          >
                            wbcportal.com/advertise?slot={slot.id}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopy(portalCopyKey, portalUrl)}
                            aria-label={`Copy ${slot.shortLabel} portal booking link`}
                            className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold border border-slate-300 rounded hover:border-[#c59b38] text-slate-600 hover:text-[#0a1b34] cursor-pointer"
                          >
                            {copiedKey === portalCopyKey ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedKey === portalCopyKey ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <a
                          href={portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-[11px] font-semibold rounded transition-colors"
                        >
                          <span>Book</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 4: How Booking & Payment Works */}
        <section className="bg-[#050f1e] text-white rounded-lg p-6 sm:p-10 border border-[#1c3b67] space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#ebd189] mb-1.5">Simple 3-Step Process</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                How to Book &amp; Activate Your Advertisement
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-[#ebd189] shrink-0" />
              <span>Official verification via www.wbcportal.com</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                title: 'Select Slot & Duration',
                desc: 'Pick a Single Size Flyer Slot ($100), Double Size Flyer Slot ($200), Business Class Video ($200), or Executive Class Video ($500) for 1, 3, 6, or 12 months.',
              },
              {
                step: '02',
                title: 'Register & Upload Creative',
                desc: 'Enter your company contact details, target click-through link, flyer image preview, or 10-second YouTube video link on the booking page.',
              },
              {
                step: '03',
                title: 'Confirm Payment & Go Live',
                desc: 'Receive your booking reference invoice and complete payment via www.wbcportal.com, Bank Wire/IBAN, EasyPaisa/JazzCash, or WBC QR Code.',
              },
            ].map((item) => (
              <div key={item.step} className="p-5 bg-[#0a1b34] border border-white/10 rounded-md space-y-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#ebd189]">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Step {item.step}</span>
                </span>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-5 text-xs text-slate-300">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-[#4ade80] hover:text-[#86efac]"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Desk: {WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href="mailto:wbcintlworld@gmail.com"
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#ebd189]"
              >
                <Mail className="w-3.5 h-3.5 text-[#ebd189]" />
                <span>wbcintlworld@gmail.com</span>
              </a>
            </div>

            <a
              href={generalPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <span>Proceed to Booking &amp; Payment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
