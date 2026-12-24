import { ArrowLeft, ArrowUpRight, Landmark, ShieldCheck } from 'lucide-react';
import {
  DISCOUNT_EXPANSION_NOTICE,
  LEGAL_STATUS_PARAGRAPHS,
  LEGAL_STATUS_REGISTRATIONS,
  MEMBERSHIP_TERMS_24,
} from '../data/legalAndTermsData';
import { portalLink } from '../data/wbcData';

interface LegalTermsPageProps {
  onBack: () => void;
}

export function LegalTermsPage({ onBack }: LegalTermsPageProps) {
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
            WBC International (Pvt.) Ltd. · World Business Collaboration
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight max-w-4xl">
            Legal Status, Official Notice &amp; Membership Terms
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Official registration status, Global Country Joint Venture governance, Pakistan-only Shopping Discount Policy, and the complete 24-clause Business Membership Terms &amp; Conditions.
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
              href="#terms-clauses"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-medium rounded-md transition-colors whitespace-nowrap"
            >
              Jump to 24 Terms Clauses
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Legal Status & Official Notice */}
        <section id="legal-status" className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Landmark className="w-6 h-6 text-[#9f791e] shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">
              Legal Status &amp; Official Notice
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LEGAL_STATUS_REGISTRATIONS.map((reg) => (
              <div
                key={reg}
                className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex items-start gap-2.5"
              >
                <ShieldCheck className="w-5 h-5 text-[#9f791e] shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-[#0a1b34] leading-snug">{reg}</span>
              </div>
            ))}
          </div>

          <div className="border border-slate-200 rounded-lg p-6 sm:p-8 bg-white space-y-3 text-sm text-slate-700 leading-relaxed">
            {LEGAL_STATUS_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* International Expansion – Under Process */}
        <section className="border border-[#c59b38]/40 rounded-lg bg-[#fffaf0] p-6 sm:p-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
            {DISCOUNT_EXPANSION_NOTICE.heading}
          </h2>
          <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
            {DISCOUNT_EXPANSION_NOTICE.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="pt-4 border-t border-[#c59b38]/30 space-y-1">
            <h3 className="text-sm font-bold text-[#0a1b34]">
              {DISCOUNT_EXPANSION_NOTICE.importantHeading}
            </h3>
            <p className="text-sm text-slate-800 leading-relaxed">
              {DISCOUNT_EXPANSION_NOTICE.importantBody}
            </p>
          </div>
        </section>

        {/* Full 24-Clause Business Membership Terms & Conditions */}
        <section id="terms-clauses" className="space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">
              WBC INTERNATIONAL (PVT.) LTD. · WORLD BUSINESS COLLABORATION
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">
              Business Membership Terms &amp; Conditions
            </h2>
          </div>

          <div className="space-y-6">
            {MEMBERSHIP_TERMS_24.map((clause) => (
              <article
                key={clause.number}
                id={`clause-${clause.number}`}
                className="border border-slate-200 rounded-lg p-6 bg-white space-y-3"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#0a1b34]">
                  <span className="font-mono text-[#9f791e] mr-2">{clause.number}.</span>
                  {clause.title}
                </h3>

                {clause.paragraphs?.map((p) => (
                  <p key={p} className="text-sm text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}

                {clause.list && (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 leading-relaxed">
                    {clause.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                {clause.subsections?.map((sub) => (
                  <div key={sub.heading} className="pt-2 space-y-2">
                    <h4 className="text-sm font-bold text-[#0a1b34]">{sub.heading}</h4>
                    {sub.paragraphs?.map((p) => (
                      <p key={p} className="text-sm text-slate-700 leading-relaxed">
                        {p}
                      </p>
                    ))}
                    {sub.list && (
                      <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 leading-relaxed">
                        {sub.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}

                {clause.closingParagraphs?.map((p) => (
                  <p key={p} className="text-sm text-slate-700 leading-relaxed pt-1">
                    {p}
                  </p>
                ))}
              </article>
            ))}
          </div>

          <div className="bg-[#0a1b34] text-white rounded-lg p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="font-display text-lg font-bold text-white">
                WBC INTERNATIONAL (PVT.) LTD.
              </div>
              <div className="text-xs text-[#fccd6f]">
                Connect • Collaborate • Expand • Succeed Globally.
              </div>
              <div className="text-xs text-slate-300">
                Official Website: https://www.wbcintl.com/
              </div>
            </div>
            <a
              href={portalLink('membership')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>Accept &amp; Apply on Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
