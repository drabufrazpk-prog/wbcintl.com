import { ArrowLeft, ArrowUpRight, CheckCircle2, FileText, Gift } from 'lucide-react';
import {
  ASSETS,
  DISCOUNT_SECTORS_2027,
  KEY_MEMBERSHIP_BENEFITS_2027,
  MEMBERSHIP_INSTRUCTIONS_2027,
  MEMBERSHIP_TIERS,
  portalLink,
} from '../data/wbcData';

import { DISCOUNT_EXPANSION_NOTICE } from '../data/legalAndTermsData';
import { DigitalCardVerificationSection } from './DigitalCardVerificationSection';

interface MembershipProfilePageProps {
  onBack: () => void;
  onOpenTermsPage?: () => void;
  onOpenReferralProgram?: () => void;
}

export function MembershipProfilePage({
  onBack,
  onOpenTermsPage,
  onOpenReferralProgram,
}: MembershipProfilePageProps) {
  return (
    <div className="bg-white">
      {/* Dark Navy Page Header */}
      <section className="bg-[#071529] text-white border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#fccd6f] hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to WBC International Home</span>
          </button>

          <p className="text-xs font-semibold text-[#fccd6f] tracking-wide mb-3">
            WBC International (Private) Limited · Official 2027 Profile
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight max-w-4xl">
            Global Business Membership Profile 2027
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Complete membership overview, 12 key benefits, all 5 official cards with privileges &amp; annual fees, verification instructions, and 10 sector-wise discount categories (5%–20%). Use the language selector in the header to translate this page into 50 languages.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={portalLink('membership')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <span>Apply on www.wbcportal.com</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={ASSETS.membershipPdf2027}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-medium rounded-md transition-colors whitespace-nowrap"
            >
              <FileText className="w-4 h-4 text-[#fccd6f]" />
              <span>View Original 14-Page PDF</span>
            </a>
            {onOpenReferralProgram && (
              <a
                href="/referral-program"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenReferralProgram();
                }}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-[#fccd6f]/40 text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <Gift className="w-4 h-4 text-[#fccd6f]" />
                <span>Referral &amp; Bonus Program</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* 1. Purpose of Membership */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide">Section 1 · Purpose</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">Purpose of Membership</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              WBC International (World Business Collaboration) provides a global business networking and development platform for corporate companies, startups, SMEs, entrepreneurs, investors, and business professionals. Its purpose is to connect businesses worldwide, encourage international collaboration, develop strategic partnerships, promote trade and investment opportunities, and support sustainable growth through a trusted global network.
            </p>
            <p className="text-sm font-semibold text-[#0a1b34] pt-2">
              Motto: &ldquo;Connect Globally. Save Locally. Grow Together.&rdquo;
            </p>
          </div>
          <div className="lg:col-span-5 p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
            <h3 className="text-lg font-bold text-[#0a1b34]">Our Vision &amp; Global Target</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              To build a strong global business network connecting corporate companies, startups, entrepreneurs, and investors across <strong>100 target countries and 1,000 major business cities</strong> worldwide.
            </p>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-200">
              All memberships include QR-verified digital ID cards, global directory visibility, 5%–20% partner discounts, and free entry to WBC Exhibitions &amp; Expos.
            </p>
          </div>
        </section>

        {/* 2. 12 Key Membership Benefits Table */}
        <section className="space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">Section 2 · Core Value</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">12 Key Membership Benefits</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {KEY_MEMBERSHIP_BENEFITS_2027.map((item) => (
              <div
                key={item.num}
                className="flex items-start gap-3 p-4 border border-slate-200 rounded-lg bg-slate-50/70"
              >
                <span className="font-mono text-xs font-semibold text-[#9f791e] shrink-0 mt-0.5 tabular-nums">
                  {item.num}
                </span>
                <span className="text-sm font-medium text-[#0a1b34] leading-snug">
                  {item.en}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. All 5 Official Cards with Complete Privileges Tables */}
        <section className="space-y-10">
          <div>
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">Section 7 · Official Categories (2027)</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">
              5 Membership Card Categories &amp; Detailed Privileges
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              All five cards include 5% to 20% partner discounts across listed sectors and free entry to all WBC Exhibitions &amp; Expos.
            </p>
          </div>

          <div className="space-y-10">
            {MEMBERSHIP_TIERS.map((tier) => (
              <article
                key={tier.id}
                id={`card-${tier.id}`}
                className="border border-slate-200 rounded-lg overflow-hidden bg-white"
              >
                <div className="bg-slate-50 border-b border-slate-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    {tier.image && (
                      <div className="w-full sm:w-60 aspect-[16/9] rounded-md overflow-hidden bg-[#0a1b34] shrink-0 border border-slate-200">
                        <img
                          src={tier.image}
                          alt={tier.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-semibold text-[#9f791e]">
                        {tier.shortName}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0a1b34] mt-1">
                        {tier.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-2">{tier.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
                    <div className="text-left lg:text-right">
                      <div className="font-mono text-lg font-bold text-[#0a1b34] tabular-nums">
                        {tier.usdFee} <span className="text-xs font-normal text-slate-500">/ year</span>
                      </div>
                      <div className="font-mono text-xs text-slate-600 tabular-nums">
                        {tier.pkrFee} · {tier.eurFee} · {tier.gbpFee}
                      </div>
                    </div>
                    <a
                      href={portalLink('membership', { tier: tier.id })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                    >
                      <span>Apply on Portal</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#fccd6f]" />
                    </a>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-[#0a1b34] text-white text-xs">
                      <tr>
                        <th className="py-2.5 px-5 text-left font-semibold w-1/3">Card Privilege</th>
                        <th className="py-2.5 px-5 text-left font-semibold">Details &amp; Indications</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {tier.pdfPrivileges.map((priv) => (
                        <tr key={priv.title} className="align-top hover:bg-slate-50">
                          <td className="py-3.5 px-5 font-bold text-[#0a1b34]">
                            {priv.title}
                          </td>
                          <td className="py-3.5 px-5 text-slate-700 leading-relaxed text-xs sm:text-sm">
                            {priv.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Automatic Digital Cards & QR Verification */}
      <DigitalCardVerificationSection />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* 4. Membership Instructions & Verification Guidelines */}
        <section className="space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">Section 8 · Application Guide</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">
              Membership Instructions &amp; Verification Guidelines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MEMBERSHIP_INSTRUCTIONS_2027.map((step) => (
              <div key={step.step} className="border border-slate-200 rounded-lg p-5 bg-slate-50 space-y-2">
                <div className="inline-flex items-center gap-2 font-bold text-[#0a1b34]">
                  <CheckCircle2 className="w-4 h-4 text-[#9f791e] shrink-0" />
                  <span>
                    {step.step}. {step.title}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{step.en}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Sector-Wise Member Discounts (5% to 20%) */}
        <section className="space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">Section 9 · Global Discount Panel</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">
              10 Sector-Wise Member Discounts (5% to 20%)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Target: 5,000+ national and international partner companies offering 5% to 20% exclusive privileges to active WBC members.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-[#0a1b34] text-white text-xs">
                <tr>
                  <th className="py-3 px-4 text-left font-semibold">Sector</th>
                  <th className="py-3 px-4 text-left font-semibold">Included Services &amp; Products</th>
                  <th className="py-3 px-4 text-right font-semibold">Discount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {DISCOUNT_SECTORS_2027.map((row) => (
                  <tr key={row.sector} className="align-top hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-[#0a1b34] whitespace-nowrap">{row.sector}</td>
                    <td className="py-3 px-4 text-xs sm:text-sm text-slate-600 leading-relaxed">{row.services}</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-[#9f791e] whitespace-nowrap tabular-nums">
                      {row.discount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="border border-[#c59b38]/40 rounded-lg bg-[#fffaf0] p-6 space-y-2.5">
            <h3 className="text-base font-bold text-[#0a1b34]">{DISCOUNT_EXPANSION_NOTICE.heading}</h3>
            {DISCOUNT_EXPANSION_NOTICE.paragraphs.map((p) => (
              <p key={p} className="text-xs sm:text-sm text-slate-700 leading-relaxed">{p}</p>
            ))}
            <p className="text-xs sm:text-sm text-slate-900 font-medium pt-2 border-t border-[#c59b38]/30">
              <strong>{DISCOUNT_EXPANSION_NOTICE.importantHeading}:</strong> {DISCOUNT_EXPANSION_NOTICE.importantBody}
            </p>
          </div>
        </section>

        {/* Exclusive Privilege + Legal Declaration */}
        <section className="space-y-6">
          <div className="bg-[#0a1b34] text-white rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold text-[#fccd6f]">
                Exclusive Privilege: Free Entry to All WBC Exhibitions &amp; Expos
              </h3>
              <p className="text-sm text-slate-200">
                Active WBC Membership Card holders receive complimentary entry to all official WBC International exhibitions and expos.
              </p>
            </div>
            <a
              href={portalLink('membership')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Join Now on Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="border border-slate-200 rounded-lg p-6 bg-slate-50 text-xs text-slate-600 leading-relaxed space-y-3">
            <h4 className="text-sm font-bold text-[#0a1b34]">
              Legal Status &amp; Membership Declaration
            </h4>
            <p>
              WBC International (Private) Limited is a privately operated business entity certified/incorporated with the SECP (Securities and Exchange Commission of Pakistan), FBR (Federal Board of Revenue), and Chamber of Commerce &amp; Industry Pakistan. The main Global Head Office is based in Europe (under construction). Membership is a commercial networking and service arrangement; it does not constitute company ownership, shareholding, government accreditation, diplomatic status, employment, or automatic official representation, and does not guarantee investments, contracts, or profits.
            </p>
            {onOpenTermsPage && (
              <button
                type="button"
                onClick={onOpenTermsPage}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0a1b34] hover:text-[#9f791e] underline underline-offset-4 cursor-pointer"
              >
                <span>Open Full 24-Clause Business Membership Terms &amp; Conditions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
