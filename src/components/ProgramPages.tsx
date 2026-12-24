import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Search, ShoppingBag } from 'lucide-react';
import {
  BUSINESS_AMBASSADOR_SECTORS,
  CORPORATE_PARTNER_CATEGORIES,
  COORDINATOR_FEE_TIERS,
  FRANCHISE_INDUSTRIES,
  GLOBAL_MART_CATEGORIES,
  GLOBAL_MART_LISTINGS,
  INTERNSHIP_TRACKS,
  LIFE_SOCIETY_AMBASSADOR_SECTORS,
  OFFICIAL_WBC_DEPARTMENTS,
  type MartCategory,
  type PageRoute,
} from '../data/programPagesData';
import {
  TOTAL_COUNTRIES,
  USA_FRANCHISE_REGIONS,
  getCountryByName,
} from '../data/globalNetwork';
import { EXHIBITION_CATEGORIES } from '../data/liveExhibitionData';
import { ASSETS, portalLink } from '../data/wbcData';
import { CountryCitySelect } from './CountryCitySelect';
import { VipEligibilityBanner } from './VipEligibilityBanner';
import marketplaceModernImg from '../assets/images/wbc_marketplace_tech_fashion_1797958255357.jpg';
import marketplaceAntiquesImg from '../assets/images/wbc_marketplace_antiques_1797958964750.jpg';

interface SharedPageProps {
  onBack: () => void;
  onNavigate: (page: PageRoute) => void;
}

function PageBanner({
  kicker,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  onBack,
}: {
  kicker: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  onBack: () => void;
}) {
  return (
    <section className="bg-[#071529] text-white border-b border-white/10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#ebd189] hover:text-white mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to WBC International Home</span>
        </button>

        <p className="text-xs font-semibold text-[#ebd189] tracking-wide mb-3">{kicker}</p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight max-w-4xl">
          {title}
        </h1>
        <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          {subtitle}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          {secondaryLabel && secondaryHref && (
            <a
              href={secondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-medium rounded-md transition-colors whitespace-nowrap"
            >
              <span>{secondaryLabel}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/* 1. AMBASSADORSHIP PROGRAM */
export function AmbassadorsPage({ onBack, onNavigate }: SharedPageProps) {
  return (
    <div className="bg-white">
      <PageBanner
        onBack={onBack}
        kicker="Connecting Global Leaders · Inspiring Communities · Creating Worldwide Opportunities"
        title="WBC International Ambassadorship Program"
        subtitle="Welcoming distinguished personalities, business leaders, professionals, innovators, artists, athletes, educators, and influential individuals from around the world across 44 specialized sectors."
        ctaLabel="Apply as Ambassador on WBC Portal"
        ctaHref={portalLink('ambassador')}
        secondaryLabel="Contact Global Desk"
        secondaryHref="mailto:wbcintlworld@gmail.com"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <VipEligibilityBanner
          programLabel="Ambassadorship & Referral Earnings"
          description="Ambassadors can participate in the WBC Referral & Bonus System (earning direct commissions and milestone bonuses) after obtaining an active Presidential VIP Membership. The same requirement applies to Investors, Expo/Conferences, and other earning programs."
          urduSummary="ایمبیسیڈر حضرات فعال پریزیڈینشل وی آئی پی ممبرشپ (Presidential VIP Membership) حاصل کرنے کے بعد ریفرل سسٹم، کمیشن اور دیگر آمدنی والے پروگراموں میں شامل ہو سکتے ہیں۔"
          onNavigate={onNavigate}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">About Our Global Ambassadorship</h2>
            <p>
              Our Ambassadors represent excellence, leadership, innovation, collaboration, and positive influence across different sectors of business and society. Through this international initiative, WBC International builds a global network of respected individuals supporting our mission of connecting people, businesses, institutions, and opportunities worldwide.
            </p>
            <p>
              From business and entrepreneurship to education, healthcare, sports, arts, technology, and social development, our Ambassadors promote international cooperation, professional growth, knowledge sharing, and meaningful global connections.
            </p>
          </div>
          <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-lg p-6">
            <p className="text-xs font-semibold text-[#9f791e]">Draft Country Ambassador Fee</p>
            <div className="font-mono text-3xl font-bold text-[#0a1b34] mt-1 tabular-nums">US$1,000</div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Subject to review, verification, and execution of the applicable written Ambassador Agreement via www.wbcportal.com.
            </p>
          </div>
        </div>

        {/* 20 Business Ambassador Sectors */}
        <div>
          <div className="mb-6">
            <p className="text-xs font-semibold text-[#9f791e]">Category 01</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] mt-1">
              Global Business Ambassadors (20 Sectors)
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Distinguished entrepreneurs, executives, investors, professionals, and industry leaders supporting international trade, investment, and economic collaboration.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {BUSINESS_AMBASSADOR_SECTORS.map((sector, i) => (
              <div key={sector.title} className="p-4 border border-slate-200 rounded-lg bg-slate-50/70">
                <div className="font-mono text-xs text-[#9f791e] font-semibold tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="text-sm font-bold text-[#0a1b34] mt-1.5 leading-snug">{sector.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{sector.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 24 Life & Society Ambassador Sectors */}
        <div>
          <div className="mb-6">
            <p className="text-xs font-semibold text-[#9f791e]">Category 02</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] mt-1">
              Global Life & Society Ambassadors (24 Sectors)
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Respected personalities and professionals contributing to human development, education, health, culture, sports, social welfare, creativity, and positive community impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {LIFE_SOCIETY_AMBASSADOR_SECTORS.map((sector, i) => (
              <div key={sector.title} className="p-4 border border-slate-200 rounded-lg bg-white">
                <div className="font-mono text-xs text-[#9f791e] font-semibold tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 className="text-sm font-bold text-[#0a1b34] mt-1.5 leading-snug">{sector.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{sector.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Who Can Apply */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-200">
          <div className="p-6 bg-[#0a1b34] text-white rounded-lg space-y-3">
            <h3 className="text-xl font-bold text-[#ebd189]">Our Mission Through Ambassadors</h3>
            <ul className="space-y-2 text-sm text-slate-200">
              <li>• Promote global business networking and international collaboration</li>
              <li>• Encourage international trade, investment, and entrepreneurship</li>
              <li>• Connect business leaders, professionals, institutions, and communities</li>
              <li>• Promote education, youth development, and women’s empowerment</li>
              <li>• Recognize outstanding achievements across different sectors</li>
              <li>• Support cultural understanding, innovation, and sustainable development</li>
            </ul>
          </div>
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
            <h3 className="text-xl font-bold text-[#0a1b34]">Who Can Become an Ambassador?</h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Entrepreneurs, CEOs, directors, investors & trade professionals</li>
              <li>• Doctors, scientists, researchers, professors & academic leaders</li>
              <li>• Athletes, artists, performers, writers & media personalities</li>
              <li>• Social workers, humanitarian advocates & community influencers</li>
              <li>• Women leaders, youth achievers & recognized professionals</li>
            </ul>
          </div>
        </div>

        <p className="text-xs text-slate-500 border-t border-slate-200 pt-6">
          <strong>Notice:</strong> WBC International is an independent private-sector global business platform and is not affiliated with any government authority or international governmental organization.
        </p>
      </div>
    </div>
  );
}

/* 2. COUNTRY & CITY JOINT VENTURE + USA FRANCHISE */
export function JointVenturePage({ onBack, onNavigate }: SharedPageProps) {
  return (
    <div className="bg-white">
      <PageBanner
        onBack={onBack}
        kicker="Connect · Expand · Invest · Trade · Collaborate Worldwide"
        title="Country & City Joint Venture Program"
        subtitle="Build your national or city-level business network across 100 target countries and 1,000 major business cities with official WBC International branding, directory integration, and structured revenue sharing."
        ctaLabel="Country JV Application Form"
        ctaHref={portalLink('country-jv')}
        secondaryLabel="City JV Application Form"
        secondaryHref={portalLink('city-jv')}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        <VipEligibilityBanner
          programLabel="Joint Venture Revenue Sharing & Referral System"
          description="To participate in the WBC Referral System, revenue-sharing commissions, investor collaboration, and other income-generating programs alongside Country/City Joint Ventures, active Presidential VIP Membership is required."
          urduSummary="جوائنٹ وینچر کے ساتھ ریفرل سسٹم، کمیشن اور دیگر آمدنی والے تمام پروگراموں میں شمولیت کے لیے پریزیڈینشل وی آئی پی ممبرشپ لازمی ہے۔"
          onNavigate={onNavigate}
        />
        {/* Revenue Sharing & Fees */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#0a1b34] text-white rounded-lg space-y-5">
            <h2 className="text-2xl font-bold text-[#ebd189]">Official Revenue-Sharing Policy</h2>
            <div className="grid grid-cols-3 gap-4 pt-2">
              <div>
                <div className="font-mono text-3xl font-bold text-white tabular-nums">10%</div>
                <div className="text-xs text-slate-300 mt-1">Country JV Partner</div>
              </div>
              <div>
                <div className="font-mono text-3xl font-bold text-[#ebd189] tabular-nums">15%</div>
                <div className="text-xs text-slate-300 mt-1">City JV Partner</div>
              </div>
              <div>
                <div className="font-mono text-3xl font-bold text-white tabular-nums">75%</div>
                <div className="text-xs text-slate-300 mt-1">WBC International</div>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed border-t border-white/15 pt-4">
              Applies to eligible collected membership and approved project revenue with documented source attribution in www.wbcportal.com. Taxes, refunds, and direct project expenses are governed by the signed JV Agreement.
            </p>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-lg space-y-4">
            <h2 className="text-2xl font-bold text-[#0a1b34]">Proposed Country JV Appointment Fees</h2>
            <table className="w-full text-sm text-left border border-slate-200 bg-white rounded-md overflow-hidden">
              <thead className="bg-slate-100 text-xs text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Region / Market</th>
                  <th className="py-2.5 px-4 font-semibold">Initial JV Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr><td className="py-2.5 px-4">Europe (Eurozone)</td><td className="py-2.5 px-4 font-mono font-semibold">€5,000</td></tr>
                <tr><td className="py-2.5 px-4">United States / USD-designated markets</td><td className="py-2.5 px-4 font-mono font-semibold">US$5,000</td></tr>
                <tr><td className="py-2.5 px-4">United Kingdom</td><td className="py-2.5 px-4 font-mono font-semibold">£5,000</td></tr>
              </tbody>
            </table>
            <p className="text-xs text-slate-500">
              Company registration, office establishment, staffing, local legal compliance, events, and operational expenses are separate unless otherwise agreed in writing.
            </p>
          </div>
        </div>

        {/* Purpose & Eligible Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border border-slate-200 rounded-lg bg-white space-y-3">
            <h3 className="text-lg font-bold text-[#0a1b34]">Primary Objectives</h3>
            <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
              <li>• Establish WBC network in participating countries & cities</li>
              <li>• Develop national and city-level business memberships</li>
              <li>• Connect local companies with international markets</li>
              <li>• Promote bilateral trade & investment connections</li>
              <li>• Organize conferences, summits, expos & delegations</li>
              <li>• Build MoUs with chambers & trade associations</li>
              <li>• Support startups, SMEs, women & youth development</li>
            </ul>
          </div>
          <div className="p-6 border border-slate-200 rounded-lg bg-slate-50 space-y-3">
            <h3 className="text-lg font-bold text-[#0a1b34]">Country JV Eligible Applicants</h3>
            <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
              <li>• Registered Companies & Corporate Groups</li>
              <li>• Chambers of Commerce & Industry</li>
              <li>• Business Councils & Trade Associations</li>
              <li>• Investment & Consultancy Firms</li>
              <li>• Import / Export & Industrial Manufacturing Groups</li>
              <li>• International Business Networks & Investors</li>
              <li>• Established Corporate & Commercial Institutions</li>
            </ul>
          </div>
          <div className="p-6 border border-slate-200 rounded-lg bg-slate-50 space-y-3">
            <h3 className="text-lg font-bold text-[#0a1b34]">City JV Eligible Applicants</h3>
            <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
              <li>• Registered Companies & Consultancy Firms</li>
              <li>• Entrepreneurs & Business Investors</li>
              <li>• Local Business Associations & Trade Groups</li>
              <li>• Import / Export & Corporate Organizations</li>
              <li>• Professional Business Development Groups</li>
              <li>• Investment & Trade Organizations</li>
              <li>• Established Business Professionals</li>
            </ul>
          </div>
        </div>

        {/* Responsibilities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 border border-slate-200 rounded-lg space-y-3">
            <h3 className="text-xl font-bold text-[#0a1b34]">Country JV Partner Responsibilities</h3>
            <p className="text-xs text-slate-600">Led by Country JV Director, Assistant Director, Business Development Team & City Partners.</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li><strong>A. Membership Development:</strong> Enroll corporate leaders, CEOs, directors, and coordinate City JV partners.</li>
              <li><strong>B. Global Directory:</strong> Register local companies with complete profiles for B2B discovery.</li>
              <li><strong>C. Trade & Networking:</strong> Facilitate import–export links, B2B meetings, and investment leads.</li>
              <li><strong>D. Conferences & Delegations:</strong> Organize national summits and international delegation visits.</li>
              <li><strong>E. Corporate Partnerships:</strong> Execute MoUs with chambers and trade associations.</li>
              <li><strong>F. City Network Expansion:</strong> Identify key cities and recommend City JV partners.</li>
            </ul>
          </div>
          <div className="p-6 border border-slate-200 rounded-lg space-y-3">
            <h3 className="text-xl font-bold text-[#0a1b34]">City JV Partner Responsibilities</h3>
            <p className="text-xs text-slate-600">Led by City JV Director, Assistant Director, Business Development Team & City Coordinators.</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li><strong>A. City Memberships:</strong> Build an active city membership base of SMEs and professionals.</li>
              <li><strong>B. City Business Directory:</strong> Promote local products and services globally.</li>
              <li><strong>C. Local Networking:</strong> Host local B2B sessions connecting investors and companies.</li>
              <li><strong>D. Events & Delegations:</strong> Coordinate city meetings, expos, and trade visit groups.</li>
              <li><strong>E. Local Partnerships:</strong> Engage local chambers, associations, and corporate institutions.</li>
            </ul>
          </div>
        </div>

        {/* Implementation & Docs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { p: 'Phase 1', t: 'Application & Evaluation', d: 'Submit Country/City JV form, verify company registration, review experience, initial discussion.' },
              { p: 'Phase 2', t: 'Partnership Approval', d: 'Evaluate proposal, negotiate commercial terms, sign JV Agreement, issue documentation.' },
              { p: 'Phase 3', t: 'Country & City Operations', d: 'Appoint management team, onboard City Partners, launch membership & chamber outreach.' },
              { p: 'Phase 4', t: 'Global Networking', d: 'Integrate with WBC Portal, run B2B connections, attend global expos and trade missions.' },
            ].map((item) => (
              <div key={item.p} className="p-5 bg-slate-50 border border-slate-200 rounded-lg">
                <span className="font-mono text-xs font-semibold text-[#9f791e]">{item.p}</span>
                <h4 className="font-bold text-base text-[#0a1b34] mt-1">{item.t}</h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-5 p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
            <h3 className="text-lg font-bold text-[#0a1b34]">8 Required Application Documents</h3>
            <ol className="space-y-1.5 text-xs text-slate-700 list-decimal list-inside">
              <li>Company Registration Certificate / legal registration</li>
              <li>Company Profile</li>
              <li>Director or authorized representative identification</li>
              <li>Business address and contact details</li>
              <li>Details of existing business activities</li>
              <li>Proposed Country or City Business Development Plan</li>
              <li>Relevant business experience and references</li>
              <li>Proposed management and operational structure</li>
            </ol>
          </div>
        </div>

        {/* USA 5-Region Franchise */}
        <div className="pt-10 border-t border-slate-200 space-y-5">
          <div>
            <p className="text-xs font-semibold text-[#9f791e]">United States Regional Franchise Opportunity</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] mt-1">
              Five Available USA Franchise Regions
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Covering all <strong>50 U.S. States</strong> and <strong>250 major business cities</strong> (5 cities per state) organized across five regional franchise territories.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {USA_FRANCHISE_REGIONS.map((r) => (
              <div key={r.number} className="p-4 border border-slate-200 rounded-lg bg-white">
                <div className="font-mono text-xs font-semibold text-[#9f791e]">{r.number}</div>
                <h4 className="font-bold text-sm text-[#0a1b34] mt-1">{r.name}</h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">{r.states.join(' · ')}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 leading-relaxed">
          <strong>Important Partnership Notice:</strong> Country and City Joint Venture Partnerships are subject to local laws and a formal written agreement. An application or preliminary discussion does not automatically establish an appointment, exclusive territorial rights, or authority to represent WBC International. Applications email: <strong>wbcintlworld@gmail.com</strong> · Portal: <strong>www.wbcportal.com</strong>.
        </div>
      </div>
    </div>
  );
}

/* 3. CORPORATE PARTNERS & SHOPPING DISCOUNT CARD */
export function CorporatePartnersPage({ onBack, onNavigate }: SharedPageProps) {
  return (
    <div className="bg-white">
      <PageBanner
        onBack={onBack}
        kicker="WBC Membership & Shopping Discount Card"
        title="Corporate Partners Program"
        subtitle="Grow your business, reach more customers, and offer exclusive discounts (5%, 10%, 15%, 20% or special member deals) across 33 national and international partner categories."
        ctaLabel="Apply for Corporate Partnership"
        ctaHref={portalLink('corporate-partner')}
        secondaryLabel="Contact WBC International"
        secondaryHref="mailto:wbcintlworld@gmail.com"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <VipEligibilityBanner
          programLabel="Corporate Partner Referral & Earning Eligibility"
          description="Corporate Partners seeking to earn through the WBC Referral System, Expo/Conference partnerships, or other WBC income-generating programs must activate Presidential VIP Membership first."
          urduSummary="کارپوریٹ پارٹنرز ریفرل سسٹم اور دیگر آمدنی والے پروگراموں سے فائدہ اٹھانے کے لیے پریزیڈینشل وی آئی پی ممبرشپ حاصل کریں۔"
          onNavigate={onNavigate}
          compact
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">Why Become a WBC Corporate Partner?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 pt-2">
              {[
                'Promote your company directly to WBC Members',
                'Increase customer reach and business visibility',
                'Offer exclusive discounts & special deals',
                'Display Official WBC Corporate Partner status',
                'Connect internationally with entrepreneurs',
                'Access B2B business networking opportunities',
                'Participate in selected events & promotions',
                'Build long-term loyal customer relationships',
              ].map((b) => (
                <div key={b} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#9f791e] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0a1b34] text-white rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-3">
              <img src={ASSETS.qr} alt="Discount Card QR" className="w-12 h-12 bg-white p-1 rounded" />
              <div>
                <h3 className="font-bold text-base text-[#ebd189]">Exclusive Member Discounts</h3>
                <p className="font-mono text-sm text-white">5% · 10% · 15% · 20% OFF</p>
              </div>
            </div>
            <div className="border-t border-white/15 pt-4 text-xs text-slate-300 space-y-1.5">
              <p className="font-semibold text-white">Visa & Immigration Partner Requirement:</p>
              <p>• Register 1 company representative as a WBC Member.</p>
              <p>• WBC Elite Membership Fee: <strong>Rs 85,000</strong> for the eligible representative.</p>
              <p>• Second representative may register under an applicable WBC Membership category.</p>
            </div>
          </div>
        </div>

        {/* 5-step process */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {[
            { n: '01', t: 'Apply for Partnership', d: 'Submit company info & offer via WBC Portal.' },
            { n: '02', t: 'Partnership Review', d: 'WBC verifies company & proposed discount.' },
            { n: '03', t: 'Agreement & Approval', d: 'Complete Corporate Partner agreement.' },
            { n: '04', t: 'Offer Member Discounts', d: 'Honor agreed offers for cardholders.' },
            { n: '05', t: 'Join Partner Network', d: 'Featured across the global WBC directory.' },
          ].map((s) => (
            <div key={s.n} className="p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="font-mono text-xs text-[#9f791e] font-semibold">{s.n}</div>
              <h4 className="font-bold text-sm text-[#0a1b34] mt-1">{s.t}</h4>
              <p className="text-xs text-slate-600 mt-1.5">{s.d}</p>
            </div>
          ))}
        </div>

        {/* All 33 Partner Categories */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] mb-6">
            All 33 Corporate Partner Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORPORATE_PARTNER_CATEGORIES.map((cat, idx) => (
              <div key={cat.title} className="p-4 border border-slate-200 rounded-lg bg-white">
                <div className="font-mono text-[11px] text-[#9f791e] font-semibold tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="text-sm font-bold text-[#0a1b34] mt-1">{cat.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. GLOBAL CITY COORDINATORS PROGRAM */
export function CoordinatorsPage({ onBack, onNavigate }: SharedPageProps) {
  return (
    <div className="bg-white">
      <PageBanner
        onBack={onBack}
        kicker="100 Countries · 1,000 Cities · 20,000 Coordinators"
        title="Global City Coordinators Program"
        subtitle="Building organized local representation across 100 target countries and 1,000 major business cities — with coordinators across Student, Women Business, Business Development, and Executive Elite categories."
        ctaLabel="Apply as City Coordinator"
        ctaHref={portalLink('coordinator')}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <VipEligibilityBanner
          programLabel="Coordinators & Referral Commission Program"
          description="City & Country Coordinators can join the WBC Referral & Bonus System (earning direct commissions and milestone bonuses) after obtaining an active Presidential VIP Membership. The same membership also qualifies participants for Investor, Expo, Conference, and other earning programs."
          urduSummary="سٹی اور کنٹری کوآرڈینیٹر فعال پریزیڈینشل وی آئی پی ممبرشپ حاصل کرنے کے بعد ریفرل سسٹم اور کمیشن / آمدنی والے تمام پروگراموں میں شامل ہو سکتے ہیں۔"
          onNavigate={onNavigate}
        />
        {/* Targets */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 bg-[#0a1b34] text-white p-6 rounded-lg">
          <div><div className="font-mono text-2xl font-bold text-[#ebd189] tabular-nums">{TOTAL_COUNTRIES}</div><div className="text-xs text-slate-300">Countries</div></div>
          <div><div className="font-mono text-2xl font-bold text-white tabular-nums">50</div><div className="text-xs text-slate-300">U.S. States</div></div>
          <div><div className="font-mono text-2xl font-bold text-[#ebd189] tabular-nums">1,000</div><div className="text-xs text-slate-300">Total Cities</div></div>
          <div><div className="font-mono text-2xl font-bold text-white tabular-nums">20</div><div className="text-xs text-slate-300">Coordinators / City</div></div>
          <div><div className="font-mono text-2xl font-bold text-[#ebd189] tabular-nums">20,000</div><div className="text-xs text-slate-300">Total Coordinators</div></div>
        </div>

        {/* 4 Categories + Fee Schedule */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] mb-6">
            Four Coordinator Categories & Registration Fees
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COORDINATOR_FEE_TIERS.map((tier) => (
              <div key={tier.id} className="p-6 border border-slate-200 rounded-lg bg-slate-50 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#9f791e] font-semibold">
                    <span>{tier.perCity}</span>
                    <span>{tier.globalTarget}</span>
                  </div>
                  <h3 className="text-xl font-bold text-[#0a1b34] mt-1">{tier.name}</h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">{tier.focus}</p>
                </div>
                <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div><div className="text-slate-500">International</div><div className="font-mono font-semibold text-[#0a1b34]">{tier.internationalFee}</div></div>
                  <div><div className="text-slate-500">Asia Countries</div><div className="font-mono font-semibold text-[#0a1b34]">{tier.asiaFee}</div></div>
                  <div><div className="text-slate-500">Pakistan</div><div className="font-mono font-semibold text-[#0a1b34]">{tier.pakistanFee}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Structure & Commission Policy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="p-6 border border-slate-200 rounded-lg space-y-3">
            <h3 className="text-xl font-bold text-[#0a1b34]">Organizational Structure & Responsibilities</h3>
            <p className="text-xs text-slate-600">Hierarchy: Global Head Office → Country Director / Representative → Regional / Provincial Coordinator → City Coordinator → Category Coordinators.</p>
            <ul className="space-y-1.5 text-sm text-slate-700">
              <li>• Promote WBC membership, networking & business development</li>
              <li>• Identify qualified members, partners & corporate prospects</li>
              <li>• Support B2B meetings, expos, summits & delegations</li>
              <li>• Build relationships with universities, chambers & SMEs</li>
              <li>• Assist applications, verification & regular activity reporting</li>
            </ul>
          </div>
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg space-y-3">
            <h3 className="text-xl font-bold text-[#0a1b34]">Incentive & Commission Policy</h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              Proposed membership commission principle: an eligible coordinator may receive a <strong>10% commission</strong> on memberships directly generated and successfully completed by that coordinator, calculated on eligible verified fees actually received and subject to the signed Coordinator Agreement.
            </p>
            <p className="text-xs text-slate-500">
              Important: Event, exhibition, sponsorship, service, and JV incentives follow separate approved schedules. Final percentages and payment schedules are confirmed only in the written Coordinator Agreement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 5. OFFICIAL WBC SERVICES PROVIDER */
export function ServiceProvidersPage({ onBack, onNavigate }: SharedPageProps) {
  return (
    <div className="bg-white">
      <PageBanner
        onBack={onBack}
        kicker="20+ Specialized Global Business Departments"
        title="Official WBC Services Provider Program"
        subtitle="Partner with WBC International to deliver Call Center, Marketing, IT, Legal, Audit, Education, and Trade services across our expanding ecosystem in 100+ countries."
        ctaLabel="Register as Service Provider"
        ctaHref={portalLink('service-provider')}
        secondaryLabel="Email Partnerships Desk"
        secondaryHref="mailto:wbcintlworld@gmail.com"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <VipEligibilityBanner
          programLabel="Official Service Providers & Referral System"
          description="Active Presidential VIP Membership is mandatory before applying as an Official WBC Service Provider or joining the WBC Referral & Bonus System. Once active, approved Service Providers also unlock eligibility for Investor, Expo, Conference, and other income-generating opportunities."
          urduSummary="آفیشل سروس پرووائیڈر بننے اور ریفرل سسٹم میں شامل ہو کر کمیشن حاصل کرنے کے لیے پہلے فعال پریزیڈینشل وی آئی پی ممبرشپ لازمی ہے۔"
          onNavigate={onNavigate}
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">Scope of Authorized Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                { h: 'Call Center Operations', d: 'Inbound support, outbound campaigns, CRM, client follow-up & multilingual desks.' },
                { h: 'Marketing & Business Development', d: 'Lead generation, corporate sales, market research, digital marketing & branding.' },
                { h: 'Joint Venture & Ambassador Support', d: 'JV partner identification, matchmaking, ambassador recruitment & coordination.' },
                { h: 'Appointment Setting', d: 'Investor meetings, B2B matchmaking, online executive & trade delegation scheduling.' },
                { h: 'Digital & IT Services', d: 'Web & mobile apps, ERP/CRM, AI solutions, custom software, cloud & cybersecurity.' },
                { h: 'Corporate Promotion & PR', d: 'Branding, positioning, social media campaigns, PR & international market visibility.' },
              ].map((s) => (
                <div key={s.h} className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                  <h3 className="font-bold text-[#0a1b34]">{s.h}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#0a1b34] text-white rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#ebd189]">Mandatory Qualification Requirement</h3>
            <p className="text-sm text-slate-200 leading-relaxed">
              To qualify as an Official WBC Services Provider, your organization must register <strong>Two (2) Authorized Representatives</strong>.
            </p>
            <p className="text-xs text-slate-300 border-t border-white/15 pt-3">
              Required Level: <strong>WBC Elite / Presidential VIP Membership (2 Representatives)</strong>. Project fees are mutually agreed prior to commencement based on scope, deliverables, duration, and region.
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] mb-6">
            20 Official WBC Specialized Departments
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {OFFICIAL_WBC_DEPARTMENTS.map((dept, i) => (
              <div key={dept} className="p-4 border border-slate-200 rounded-lg bg-white text-sm">
                <span className="font-mono text-xs text-[#9f791e] font-semibold tabular-nums block mb-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="font-semibold text-[#0a1b34]">{dept}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. FRANCHISE SALES & GLOBAL EXPANSION */
export function FranchiseSalesPage({ onBack, onNavigate }: SharedPageProps) {
  return (
    <div className="bg-white">
      <PageBanner
        onBack={onBack}
        kicker="WBC Services Company · Global Expansion"
        title="Sell Your Company Franchise in Pakistan & 100+ Countries"
        subtitle="We help startups, established brands, restaurants, institutes, healthcare providers, and retail companies package, market, and sell franchises to qualified investors worldwide."
        ctaLabel="Sell Your Franchise via Portal"
        ctaHref={portalLink('sell-franchise')}
        secondaryLabel="Book Free Consultation"
        secondaryHref="https://wa.me/923055544475"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <VipEligibilityBanner
          programLabel="Franchise Sales & Commission Programs"
          description="To earn through WBC Referral Commissions, Franchise investor referrals, Expo/Conference promotions, and other WBC income-generating programs, active Presidential VIP Membership is required."
          urduSummary="فرنچائز سیلز، انویسٹر ریفرلز اور دیگر آمدنی والے تمام پروگراموں میں شمولیت کے لیے فعال پریزیڈینشل وی آئی پی ممبرشپ ضروری ہے۔"
          onNavigate={onNavigate}
          compact
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { t: 'Franchise Development', d: 'Documentation, operational systems, pricing models, and growth strategies.' },
            { t: 'Franchise Marketing', d: 'Global digital campaigns, investor outreach, business events & exhibitions.' },
            { t: 'Franchise Sales', d: 'Connecting companies directly with serious buyers and franchise investors.' },
            { t: 'International Expansion', d: 'National, Regional, City & District expansion across Pakistan and 100+ countries.' },
            { t: 'Business Matchmaking', d: 'Introductions to master franchise holders, distributors & country partners.' },
            { t: 'Franchise Consultancy', d: 'End-to-end advisory from planning through launching and scaling.' },
          ].map((s, i) => (
            <div key={s.t} className="p-5 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="font-mono text-xs text-[#9f791e] font-semibold">0{i + 1}</div>
              <h3 className="font-bold text-base text-[#0a1b34] mt-1">{s.t}</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] mb-6">6-Step Franchise Launch Process</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              'Submit Business Info',
              'Evaluation & Consultation',
              'Franchise Strategy',
              'Global Marketing',
              'Investor Matching',
              'Agreement & Launch',
            ].map((step, i) => (
              <div key={step} className="p-4 border border-slate-200 rounded-lg bg-white">
                <div className="font-mono text-xs text-[#9f791e] font-semibold">Step {i + 1}</div>
                <div className="text-xs font-bold text-[#0a1b34] mt-1">{step}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] mb-5">20 Industries We Serve</h2>
          <div className="flex flex-wrap gap-2">
            {FRANCHISE_INDUSTRIES.map((ind) => (
              <span key={ind} className="px-3.5 py-2 text-xs font-medium bg-slate-100 text-[#0a1b34] rounded-md">
                {ind}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* 7. GLOBAL STUDENT INTERNSHIP PROGRAM */
export function StudentInternshipPage({ onBack }: SharedPageProps) {
  return (
    <div className="bg-white">
      <PageBanner
        onBack={onBack}
        kicker="3-Month & 6-Month Tracks · Online · Hybrid · Onsite"
        title="Global Student Internship Program"
        subtitle="Connecting university and college students, recent graduates, and degree holders with practical global business experience, mentoring, projects, and completion certificates."
        ctaLabel="Apply Now on WBC Portal"
        ctaHref={portalLink('student-internship')}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {INTERNSHIP_TRACKS.map((track) => (
            <div key={track.title} className="p-5 border border-slate-200 rounded-lg bg-slate-50">
              <h3 className="font-bold text-base text-[#0a1b34]">{track.title}</h3>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{track.areas}</p>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34] mb-6">
            6-Month Standard Internship Progression
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { m: 'Month 1', t: 'Orientation & Professional Dev', d: 'Intro to WBC, structure, communication, workplace ethics & assigned department.' },
              { m: 'Month 2', t: 'Skills Development', d: 'Department training, practical assignments, research & digital tools.' },
              { m: 'Month 3', t: 'Practical Experience', d: 'Project participation, business research, networking & reporting.' },
              { m: 'Month 4', t: 'Project & Business Dev', d: 'Market research, digital promotion, client & business support.' },
              { m: 'Month 5', t: 'Advanced Practical Work', d: 'Independent tasks, team projects, problem solving & presentations.' },
              { m: 'Month 6', t: 'Final Project & Evaluation', d: 'Capstone project report, performance review & completion certificate.' },
            ].map((item) => (
              <div key={item.m} className="p-5 border border-slate-200 rounded-lg bg-white">
                <span className="font-mono text-xs font-semibold text-[#9f791e]">{item.m}</span>
                <h4 className="font-bold text-sm text-[#0a1b34] mt-1">{item.t}</h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 border border-slate-200 rounded-lg bg-slate-50 space-y-2.5 text-sm text-slate-700">
            <h3 className="text-lg font-bold text-[#0a1b34]">Required Documents</h3>
            <ul className="space-y-1.5 text-xs">
              <li>• CNIC / Passport / valid identification document</li>
              <li>• Recent photograph & updated CV / Resume</li>
              <li>• University / College Student ID (where applicable)</li>
              <li>• Educational Certificate / Degree & Transcript</li>
              <li>• University Internship Letter (if required)</li>
            </ul>
          </div>
          <div className="p-6 border border-slate-200 rounded-lg bg-[#0a1b34] text-white space-y-2.5 text-sm">
            <h3 className="text-lg font-bold text-[#ebd189]">7-Step Selection Process</h3>
            <ol className="space-y-1 text-xs text-slate-200 list-decimal list-inside">
              <li>Online Application via www.wbcportal.com</li>
              <li>Application Review by academic track</li>
              <li>Interview / Assessment (for shortlisted candidates)</li>
              <li>Selection confirmation & instructions</li>
              <li>Internship commencement (Online / Hybrid / Onsite)</li>
              <li>Completion of tasks & final evaluation</li>
              <li>WBC International Internship Certificate issuance</li>
            </ol>
          </div>
        </div>

        <div className="p-5 bg-slate-100 border border-slate-200 rounded-lg text-xs text-slate-600 leading-relaxed">
          <strong>Program Notice:</strong> The Global Student Internship Program is intended for educational and professional development. Participation does not automatically guarantee employment, salary, incentive, travel, visa sponsorship, accommodation, or permanent placement. Completion certificates and experience letters are issued subject to fulfilling required assignments and evaluations.
        </div>
      </div>
    </div>
  );
}

/* 8. WBC GLOBAL MART — B2B MARKETPLACE & SALES SHOWCASE */
export function GlobalMartPage({ onBack, onNavigate }: SharedPageProps) {
  const [category, setCategory] = useState<MartCategory>('All');
  const [selectedCategoryNum, setSelectedCategoryNum] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [industryQuery, setIndustryQuery] = useState('');
  const [marketRole, setMarketRole] = useState<'buy' | 'sell' | 'manufacturer' | 'importer'>('buy');
  const [marketCountry, setMarketCountry] = useState('');
  const [marketUsState, setMarketUsState] = useState('');
  const [marketCity, setMarketCity] = useState('');

  const categoryImageByNum = useMemo(() => {
    const map: Record<string, string> = {};
    for (const cat of EXHIBITION_CATEGORIES) {
      map[cat.num] = cat.image;
    }
    return map;
  }, []);

  const filteredIndustryCategories = useMemo(() => {
    const q = industryQuery.trim().toLowerCase();
    if (!q) return EXHIBITION_CATEGORIES;
    return EXHIBITION_CATEGORIES.filter(
      (cat) =>
        cat.num.includes(q) ||
        cat.name.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q),
    );
  }, [industryQuery]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const countryObj = marketCountry ? getCountryByName(marketCountry) : undefined;
    const countryCodeLower = countryObj?.code.toLowerCase() ?? '';
    const countryNameLower = marketCountry.trim().toLowerCase();
    const cityLower = marketCity.trim().toLowerCase();

    return GLOBAL_MART_LISTINGS.filter((item) => {
      if (selectedCategoryNum && item.categoryNum !== selectedCategoryNum) return false;
      if (!selectedCategoryNum && category !== 'All' && item.category !== category) return false;

      const originLower = item.origin.toLowerCase();
      if (countryNameLower) {
        const isGlobal =
          originLower.includes('global') || originLower.includes('100 countries');
        const matchesCountry =
          isGlobal ||
          originLower.includes(countryNameLower) ||
          (countryCodeLower === 'us' && originLower.includes('usa')) ||
          (countryCodeLower === 'gb' && originLower.includes('uk')) ||
          (countryCodeLower === 'ae' && originLower.includes('uae')) ||
          (countryCodeLower === 'sa' && originLower.includes('ksa')) ||
          (countryCodeLower === 'nl' && originLower.includes('nl')) ||
          (countryCodeLower === 'ch' && originLower.includes('ch')) ||
          (countryCodeLower === 'za' && originLower.includes('za')) ||
          (countryCodeLower === 'nz' && originLower.includes('nz')) ||
          (countryCodeLower === 'vn' && originLower.includes('vn')) ||
          (countryObj ? countryObj.cities.some((ct) => originLower.includes(ct.toLowerCase())) : false);
        if (!matchesCountry) return false;
      }

      if (cityLower) {
        const isGlobal =
          originLower.includes('global') || originLower.includes('100 countries');
        if (!isGlobal && !originLower.includes(cityLower)) return false;
      }

      if (q) {
        return (
          item.categoryNum.includes(q) ||
          item.categoryTitle.toLowerCase().includes(q) ||
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.origin.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, selectedCategoryNum, query, marketCountry, marketCity]);

  const handleSelectSectorListing = (catNum: string) => {
    setSelectedCategoryNum(catNum);
    setCategory('All');
    setQuery('');
    const el = document.getElementById('marketplace-featured-listings');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <PageBanner
        onBack={onBack}
        kicker="Connecting Global Buyers & Sellers · Buy · Sell · Export · Import Globally"
        title="WBC International Marketplace"
        subtitle="Showcase and discover export-ready products, wholesale trade lots, industrial machinery, digital solutions, franchise licenses, and member services across all 50 WBC International Marketplace categories in 100 target countries. Transactions and seller onboarding take place inside www.wbcportal.com."
        ctaLabel="List Your Product on Portal"
        ctaHref={portalLink('global-mart', { action: 'sell' })}
        secondaryLabel="Submit Buyer Inquiry"
        secondaryHref={portalLink('global-mart', { action: 'buy' })}
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {/* Dual Showcase Visuals: Modern Global Goods & Antique Heritage Collection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <figure className="relative aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-[#0B1F3A]">
            <img
              src={marketplaceModernImg}
              alt="Electronics, robotics, garments, cosmetics, ladies shoes, solar panel, smart TV, and electric scooter"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050f1e]/90 to-transparent"
            />
            <figcaption className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm font-semibold text-[#ebd189]">
              Electronics · Robotics · Garments · Cosmetics · Solar &amp; EV
            </figcaption>
          </figure>
          <figure className="relative aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-[#0B1F3A]">
            <img
              src={marketplaceAntiquesImg}
              alt="Antique brassware, porcelain vase, armillary celestial globe, carved wooden jewelry chest, and gold pocket watch"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050f1e]/90 to-transparent"
            />
            <figcaption className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm font-semibold text-[#ebd189]">
              Antique &amp; Heritage Products · Brassware · Porcelain · Collectibles
            </figcaption>
          </figure>
        </div>

        {/* Complete 50 WBC International Marketplace Categories — Official Sector Directory */}
        <section
          aria-labelledby="marketplace-50-heading"
          className="bg-black text-white border border-[#C9A44C]/35 rounded-xl p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#ebd189] tracking-wide">
                Official Sector Directory
              </p>
              <h2
                id="marketplace-50-heading"
                className="text-2xl sm:text-3xl font-bold text-white tracking-tight"
              >
                50 WBC International Marketplace Categories
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Buy, sell, source, or list export-ready products, wholesale lots, and B2B services across all 50 WBC International Marketplace categories.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={industryQuery}
                  onChange={(e) => setIndustryQuery(e.target.value)}
                  placeholder="Search 50 marketplace categories..."
                  aria-label="Search 50 WBC International Marketplace categories"
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#111111] text-white placeholder:text-slate-400 border border-[#C9A44C]/30 rounded-md focus:border-[#ebd189] focus:outline-none"
                />
              </div>
              <span className="text-xs font-mono text-[#ebd189] tabular-nums whitespace-nowrap">
                {filteredIndustryCategories.length} / {EXHIBITION_CATEGORIES.length} categories
              </span>
            </div>
          </div>

          {filteredIndustryCategories.length === 0 ? (
            <div className="bg-[#111111] border border-white/10 rounded-lg p-10 text-center text-sm text-slate-400">
              No matching marketplace category found. Try searching by product name or category number (01–50).
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {filteredIndustryCategories.map((cat) => {
                const marketplaceTitle = cat.name.replace(/ EXPO$/i, '');
                const isSelected = selectedCategoryNum === cat.num;
                return (
                  <article
                    key={cat.id}
                    className={`group bg-[#111111] border rounded-lg overflow-hidden flex flex-col transition-colors ${
                      isSelected
                        ? 'border-[#ebd189] ring-1 ring-[#ebd189]/50'
                        : 'border-white/10 hover:border-[#C9A44C]/65'
                    }`}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-neutral-900">
                      <img
                        src={cat.image}
                        alt={marketplaceTitle}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/90 to-transparent"
                      />
                      <span className="absolute bottom-2 left-2.5 font-mono text-[11px] font-bold text-[#ebd189] tabular-nums">
                        {cat.num}
                      </span>
                    </div>
                    <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
                      <div className="space-y-1">
                        <h3
                          title={marketplaceTitle}
                          className="text-xs font-bold text-white group-hover:text-[#ebd189] line-clamp-1 leading-snug"
                        >
                          {marketplaceTitle}
                        </h3>
                        <p
                          title={cat.description}
                          className="text-[11px] text-slate-400 line-clamp-1 leading-relaxed"
                        >
                          {cat.description}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleSelectSectorListing(cat.num)}
                          className="text-[11px] font-semibold text-[#ebd189] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                        >
                          View Listing
                        </button>
                        <button
                          type="button"
                          onClick={() => onNavigate('live-virtual-exhibition')}
                          className="text-[11px] font-medium text-slate-300 hover:text-[#ebd189] underline underline-offset-2 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Hall {cat.num}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Featured Trade Listings Search & Master Database Country/City Filter Toolbar */}
        <div
          id="marketplace-featured-listings"
          className="scroll-mt-24 bg-white border border-slate-200 rounded-lg p-5 space-y-4"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-4 border-b border-slate-100">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold text-[#9f791e]">
                Master Database · {TOTAL_COUNTRIES} Countries &amp; 1,000 Cities
              </p>
              <h3 className="text-base font-bold text-[#0a1b34]">
                Country &amp; City Marketplace Search, Seller &amp; Buyer Desk
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
              {(
                [
                  { id: 'buy', label: 'Buyer' },
                  { id: 'sell', label: 'Seller' },
                  { id: 'manufacturer', label: 'Manufacturer' },
                  { id: 'importer', label: 'Importer / Exporter' },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setMarketRole(r.id)}
                  className={`px-2.5 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                    marketRole === r.id
                      ? 'bg-[#0a1b34] text-[#ebd189]'
                      : 'text-slate-600 hover:text-[#0a1b34]'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
            <div className="lg:col-span-4 relative">
              <label htmlFor="mart-search" className="block text-xs font-semibold text-slate-700 mb-1">
                Product / Service Keyword
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="mart-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search 50 trade listings..."
                  className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <CountryCitySelect
                country={marketCountry}
                city={marketCity}
                usState={marketUsState}
                onCountryChange={setMarketCountry}
                onCityChange={setMarketCity}
                onUsStateChange={setMarketUsState}
                countryPlaceholder={`All ${TOTAL_COUNTRIES} Countries`}
                cityPlaceholder="All Cities"
                idPrefix="mart-filter"
              />
            </div>
            <div className="lg:col-span-2">
              <a
                href={portalLink('global-mart', {
                  action: marketRole,
                  ...(marketCountry ? { country: marketCountry } : {}),
                  ...(marketCountry === 'United States' && marketUsState ? { state: marketUsState } : {}),
                  ...(marketCity ? { city: marketCity } : {}),
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold rounded-md whitespace-nowrap"
              >
                <span>Open Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {GLOBAL_MART_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategoryNum(null);
                    setCategory(cat);
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    !selectedCategoryNum && category === cat
                      ? 'bg-[#0a1b34] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(selectedCategoryNum || marketCountry || marketCity || query) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategoryNum(null);
                    setCategory('All');
                    setMarketCountry('');
                    setMarketUsState('');
                    setMarketCity('');
                    setQuery('');
                  }}
                  className="px-2.5 py-1 text-xs font-semibold bg-[#0a1b34] text-[#ebd189] rounded-md cursor-pointer hover:bg-[#11294b]"
                >
                  Clear Filters
                </button>
              )}
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                Showing {filtered.length} of {GLOBAL_MART_LISTINGS.length} listings
              </span>
            </div>
          </div>
        </div>

        {/* 50 Featured Trade Listings Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-lg p-12 text-center text-sm text-slate-500">
            No matching listings found. Try another keyword or submit your sourcing request on www.wbcportal.com.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => {
              const listingImg = categoryImageByNum[item.categoryNum] ?? marketplaceModernImg;
              return (
                <article
                  key={item.id}
                  className="group bg-white border border-slate-200 hover:border-[#c59b38] rounded-xl overflow-hidden flex flex-col justify-between transition-colors shadow-sm"
                >
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#0a1b34]">
                      <img
                        src={listingImg}
                        alt={item.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/85 to-transparent"
                      />
                      <span className="absolute bottom-2.5 left-3 font-mono text-[11px] font-bold text-[#ebd189] tabular-nums tracking-wide">
                        {item.categoryNum} · {item.categoryTitle}
                      </span>
                    </div>
                    <div className="p-5 pb-0">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium mb-2">
                        <span className="text-[#9f791e]">{item.category}</span>
                        <span className="text-slate-500">{item.tradeType}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#0a1b34] leading-snug">{item.title}</h3>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.summary}</p>
                    </div>
                  </div>

                  <div className="p-5 pt-4 mt-4 space-y-3.5 border-t border-slate-100">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <div className="text-slate-400">Origin / Market</div>
                        <div className="font-semibold text-[#0a1b34]">{item.origin}</div>
                      </div>
                      <div>
                        <div className="text-slate-400">MOQ / Scope</div>
                        <div className="font-mono font-semibold text-[#0a1b34]">{item.moq}</div>
                      </div>
                    </div>
                    <div className="text-xs font-medium text-[#9f791e] flex items-center gap-1.5">
                      <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.memberDiscount}</span>
                    </div>
                    <a
                      href={portalLink('global-mart', {
                        listing: item.id,
                        category: item.categoryNum,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md transition-colors"
                    >
                      <span>Request Quote / Order on Portal</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#d9b65c]" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Seller CTA */}
        <div className="bg-[#0a1b34] text-white rounded-lg p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl font-bold text-white">Want to Sell Your Products Worldwide?</h3>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              Approved WBC members, exporters, manufacturers, and service providers can publish products, bulk export offers, and trade inquiries directly through the WBC Portal Marketplace module.
            </p>
          </div>
          <a
            href={portalLink('global-mart', { action: 'vendor-register' })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Register as Marketplace Seller</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
