import { useState } from 'react';
import { ArrowUpRight, Check, FileText, Gift, QrCode, X } from 'lucide-react';
import {
  ASSETS,
  KEY_MEMBERSHIP_BENEFITS_2027,
  MEMBERSHIP_INSTRUCTIONS_2027,
  MEMBERSHIP_TIERS,
  portalLink,
  type MembershipTier,
} from '../data/wbcData';

type Currency = 'PKR' | 'USD' | 'EUR' | 'GBP';

interface MembershipSectionProps {
  onOpenMembershipPage?: () => void;
  onOpenReferralProgram?: () => void;
  onOpenTermsPage?: () => void;
}

export function MembershipSection({
  onOpenMembershipPage,
  onOpenReferralProgram,
  onOpenTermsPage,
}: MembershipSectionProps) {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [selected, setSelected] = useState<MembershipTier | null>(null);

  const flagshipTiers = MEMBERSHIP_TIERS.filter((t) => t.tierType === 'flagship');

  const getFee = (tier: MembershipTier) => {
    if (currency === 'PKR') return tier.pkrFee;
    if (currency === 'EUR') return tier.eurFee;
    if (currency === 'GBP') return tier.gbpFee;
    return tier.usdFee;
  };

  const getCardImage = (tier: MembershipTier) =>
    currency === 'PKR' && tier.pkrImage ? tier.pkrImage : tier.image;

  return (
    <section id="membership" className="bg-white py-20 lg:py-24 border-b border-slate-200">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-2">
              Global Business Membership Profile 2027
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1b34] tracking-tight">
              Choose Your Membership. Unlock Global Opportunities.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              WBC International offers dedicated membership programs carefully designed to empower students, women entrepreneurs, business professionals, and corporate leaders with exclusive tools for global success. Select the plan that best aligns with your ambitions and start your journey toward international expansion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
            <div
              role="group"
              aria-label="Select membership currency"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg"
            >
              {(['PKR', 'USD', 'EUR', 'GBP'] as Currency[]).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => setCurrency(curr)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    currency === curr
                      ? 'bg-[#0a1b34] text-white'
                      : 'text-slate-600 hover:text-[#0a1b34]'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
            {onOpenMembershipPage && (
              <button
                type="button"
                onClick={onOpenMembershipPage}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0a1b34] bg-[#fccd6f] hover:bg-[#f2be56] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Full Benefits Page</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
            {onOpenReferralProgram && (
              <a
                href="/referral-program"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenReferralProgram();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0a1b34] hover:bg-[#11294b] rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                <Gift className="w-3.5 h-3.5 text-[#ebd189]" />
                <span>Referral &amp; Bonus (10+)</span>
              </a>
            )}
          </div>
        </div>

        {/* 5 Official Membership Cards with Inline Privileges & Benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {flagshipTiers.map((tier) => (
            <article
              key={tier.id}
              className="group flex flex-col bg-white border border-slate-200 hover:border-[#c59b38] rounded-lg overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => setSelected(tier)}
                className="relative aspect-[16/9] bg-[#0a1b34] overflow-hidden cursor-pointer text-left w-full"
                aria-label={`View full details for ${tier.name}`}
              >
                {getCardImage(tier) ? (
                  <img
                    src={getCardImage(tier)}
                    alt={tier.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : null}
              </button>

              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold text-[#9f791e] tracking-wide mb-1">
                    {tier.shortName}
                  </p>
                  <h3 className="text-base font-bold text-[#0a1b34] leading-snug">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">{tier.subtitle}</p>

                  {/* Card-specific benefits right on the Home page */}
                  <ul className="mt-3 pt-3 border-t border-slate-100 space-y-1.5">
                    {tier.pdfPrivileges.map((priv) => (
                      <li key={priv.title} className="flex items-start gap-1.5 text-[11px] text-slate-700 leading-snug">
                        <Check className="w-3.5 h-3.5 text-[#9f791e] shrink-0 mt-0.5" />
                        <span>{priv.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-base font-semibold text-[#0a1b34] tabular-nums">
                      {getFee(tier)}
                    </span>
                    <span className="text-xs text-slate-500">/ year</span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelected(tier)}
                      className="flex-1 py-2 px-3 text-xs font-semibold text-[#0a1b34] bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Card Details
                    </button>
                    <a
                      href={portalLink('membership', { tier: tier.id })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 text-xs font-semibold text-white bg-[#0a1b34] hover:bg-[#11294b] rounded-md transition-colors inline-flex items-center justify-center gap-1 whitespace-nowrap"
                    >
                      <span>Apply</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#d9b65c]" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 12 Key Membership Benefits Summary right on the Home page */}
        <div className="mt-12 border border-slate-200 rounded-lg bg-slate-50/70 p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">
                Official 2027 Profile · Section 2
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
                12 Key Membership Benefits
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {onOpenMembershipPage && (
                <button
                  type="button"
                  onClick={onOpenMembershipPage}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-4 cursor-pointer"
                >
                  <span>View Complete Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
              <a
                href={ASSETS.membershipPdf2027}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f791e] hover:text-[#7f5f12] underline underline-offset-4"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>2027 Profile PDF</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">
            {KEY_MEMBERSHIP_BENEFITS_2027.map((item) => (
              <div key={item.num} className="flex items-start gap-2.5 py-2 border-b border-slate-200/80">
                <span className="font-mono text-xs font-semibold text-[#9f791e] shrink-0 mt-0.5 tabular-nums">
                  {item.num}
                </span>
                <div className="text-xs sm:text-sm text-[#0a1b34] font-medium leading-snug">
                  {item.en}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shopping Discount Card & Free Expo Entry banner strip */}
        <div className="mt-8 bg-[#0a1b34] text-white rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-24 h-24 rounded-md bg-white p-1.5 shrink-0 hidden sm:block">
              <img
                src={ASSETS.qr}
                alt="WBC Membership QR verification code"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Free Expo Entry &amp; 5%–20% Partner Discounts
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                Entry to all WBC Exhibitions &amp; Expos is <strong className="text-[#fccd6f]">FREE</strong> for active Membership Card holders, plus QR-verified discounts of <span className="font-mono text-[#fccd6f] font-semibold">5% · 10% · 15% · 20%</span> at approved partners. <strong>Currently operational in Pakistan only</strong> — international discount card expansion is under process.
              </p>
              {onOpenTermsPage && (
                <button
                  type="button"
                  onClick={onOpenTermsPage}
                  className="mt-2.5 text-xs font-semibold text-[#fccd6f] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Read Business Membership Terms &amp; Conditions (24 Clauses) →
                </button>
              )}
            </div>
          </div>
          <a
            href={portalLink('discount-card')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] font-semibold text-sm rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Activate via Portal</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Membership Detail Modal with Complete Bilingual 2027 PDF Privileges */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="membership-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050f1e]/80 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto wbc-scroll border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-slate-200 sticky top-0 bg-white z-10">
              <div>
                <p className="text-xs font-semibold text-[#9f791e]">
                  {selected.subtitle}
                </p>
                <h3 id="membership-modal-title" className="text-xl sm:text-2xl font-bold text-[#0a1b34] mt-1">
                  {selected.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="w-9 h-9 rounded-md hover:bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {getCardImage(selected) && (
                <div className="rounded-lg overflow-hidden bg-[#0a1b34] border border-slate-200">
                  <img
                    src={getCardImage(selected)}
                    alt={selected.name}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-72 object-contain"
                  />
                </div>
              )}

              {/* All-currency Fee Table */}
              <div>
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Published Annual Membership Fees
                </h4>
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-xs text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-4 font-semibold">Pakistan (PKR)</th>
                        <th className="py-2.5 px-4 font-semibold">USA (USD)</th>
                        <th className="py-2.5 px-4 font-semibold">Europe (EUR)</th>
                        <th className="py-2.5 px-4 font-semibold">UK (GBP)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="font-mono font-semibold text-[#0a1b34] tabular-nums">
                        <td className="py-3 px-4">{selected.pkrFee}</td>
                        <td className="py-3 px-4">{selected.usdFee}</td>
                        <td className="py-3 px-4">{selected.eurFee}</td>
                        <td className="py-3 px-4">{selected.gbpFee}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                {selected.feeNote && (
                  <p className="text-xs text-slate-500 mt-2">{selected.feeNote}</p>
                )}
              </div>

              {/* Card Privileges & Indications */}
              <div>
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Card Privileges &amp; Indications (Official 2027 Profile)
                </h4>
                <div className="overflow-x-auto border border-slate-200 rounded-lg">
                  <table className="w-full text-sm">
                    <thead className="bg-[#0a1b34] text-white text-xs">
                      <tr>
                        <th className="py-2.5 px-4 text-left font-semibold w-1/3">Privilege</th>
                        <th className="py-2.5 px-4 text-left font-semibold">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {selected.pdfPrivileges.map((priv) => (
                        <tr key={priv.title} className="align-top">
                          <td className="py-3 px-4 font-bold text-[#0a1b34]">
                            {priv.title}
                          </td>
                          <td className="py-3 px-4 text-slate-700 leading-relaxed text-xs sm:text-sm">
                            {priv.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 4-step Membership Instructions */}
              <div>
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  How to Apply &amp; Activate
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {MEMBERSHIP_INSTRUCTIONS_2027.map((step) => (
                    <div key={step.step} className="p-3 bg-slate-50 border border-slate-200 rounded-md">
                      <div className="text-xs font-bold text-[#0a1b34]">
                        {step.step}. {step.title}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">{step.en}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#0a1b34] text-white rounded-lg p-4 flex items-center gap-3 text-xs">
                <QrCode className="w-5 h-5 text-[#fccd6f] shrink-0" />
                <span>
                  Exclusive Privilege: Entry to all WBC Exhibitions &amp; Expos is <strong className="text-[#fccd6f]">FREE</strong> for active card holders. Registration and digital ID issuance take place at <strong>www.wbcportal.com</strong>.
                </span>
              </div>
            </div>

            <div className="p-6 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3 sticky bottom-0">
              <div className="flex flex-wrap items-center gap-4">
                {onOpenMembershipPage && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelected(null);
                      onOpenMembershipPage();
                    }}
                    className="text-xs font-semibold text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-4 cursor-pointer"
                  >
                    Open Full Membership Page
                  </button>
                )}
                <a
                  href={ASSETS.membershipPdf2027}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f791e] hover:text-[#7f5f12] underline underline-offset-4"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open 2027 PDF</span>
                </a>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-700 hover:text-[#0a1b34] cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={portalLink('membership', { tier: selected.id })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Apply on www.wbcportal.com</span>
                  <ArrowUpRight className="w-4 h-4 text-[#d9b65c]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
