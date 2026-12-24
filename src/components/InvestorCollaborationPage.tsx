import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Crown,
  FileText,
  Globe2,
  Handshake,
  Laptop,
  Mail,
  MapPin,
  MessageSquareText,
  Scale,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { MEMBERSHIP_TIERS, PORTAL_BASE_URL, portalLink } from '../data/wbcData';
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from './WhatsAppIcon';
import type { PageRoute } from '../data/programPagesData';
import { VipEligibilityBanner } from './VipEligibilityBanner';

interface InvestorCollaborationPageProps {
  onBack: () => void;
  onOpenMembership: () => void;
  onOpenChat: () => void;
  onNavigate?: (page: PageRoute) => void;
}

const CORE_SERVICES = [
  {
    num: '01',
    title: 'Investor Registration & Verification',
    desc: 'Structured onboarding and identity verification for qualified local and international investors.',
  },
  {
    num: '02',
    title: 'Business & Project Registration',
    desc: 'Standardized intake and profile preparation for startups, SMEs, manufacturers, and project owners.',
  },
  {
    num: '03',
    title: 'Global Investor-Project Matching',
    desc: 'Sector- and region-based matchmaking aligning capital preferences with vetted business opportunities.',
  },
  {
    num: '04',
    title: 'Business Consultancy & Project Evaluation',
    desc: 'Commercial readiness review, feasibility feedback, and structured project presentation advisory.',
  },
  {
    num: '05',
    title: 'Investment Meeting Coordination',
    desc: 'Scheduled executive introductions, bilateral deal briefings, and follow-up meeting management.',
  },
  {
    num: '06',
    title: 'Deal Facilitation & Documentation Support',
    desc: 'Coordination support for NDAs, LOIs, term sheets, and written collaboration documentation.',
  },
  {
    num: '07',
    title: 'Commission Management & Invoicing',
    desc: 'Transparent tracking, contractual documentation, and formal invoicing of agreed service fees and commissions.',
  },
  {
    num: '08',
    title: 'International Business Networking',
    desc: 'Cross-border access to verified entrepreneurs, corporate leaders, chambers, and global partner desks.',
  },
];

const REVENUE_MODEL_ITEMS = [
  'Investor membership fees',
  'Project registration fees',
  'Project evaluation and consultancy fees',
  'Investor matching service fees',
  'Contractually agreed success commissions',
  'Corporate and international partner memberships',
];

const COMMISSION_TERMS = [
  { label: 'Applicable Percentage', desc: 'Agreed in writing prior to transaction execution.' },
  { label: 'Payment Responsibility', desc: 'Clearly assigned to the responsible party in the contract.' },
  { label: 'Calculation Basis', desc: 'Defined explicitly based on documented transaction value.' },
  { label: 'Payment Deadline', desc: 'Specific settlement milestone and due date documented in advance.' },
  { label: 'Tax Treatment', desc: 'Subject to applicable local and international tax regulations.' },
  { label: 'Refund Conditions', desc: 'Stated transparently under written service and fee agreements.' },
];

const GOVERNANCE_ITEMS = [
  'Identity and company verification',
  'Anti-money-laundering (AML) and sanctions screening where applicable',
  'Strict confidentiality and data protection standards',
  'Written conflict-of-interest disclosure',
  'Written fee and commission agreements before engagement',
  'Country-specific licensing and regulatory review',
  'Secure handling of client and project documents',
  'No guaranteed returns or misleading investment claims',
];

const PLATFORM_CAPABILITIES = [
  'Investor Accounts',
  'Project-Owner Accounts',
  'Project Listings',
  'Investor-Project Matching',
  'Document Management',
  'Secure Messaging',
  'Deal Tracking',
  'Commission Invoices',
  'Analytics & Reporting',
  'Administrator Controls',
];

const EXPANSION_PHASES = [
  {
    step: 'Phase 01',
    title: 'Controlled Pilot in Pakistan',
    desc: 'Launch the structured Investor & Project Collaboration pilot from Head Office Islamabad, onboarding verified Pakistani investors and project owners.',
  },
  {
    step: 'Phase 02',
    title: 'Performance Evaluation & Governance Audit',
    desc: 'Evaluate deal quality, matching efficiency, compliance workflows, and client feedback before international scaling.',
  },
  {
    step: 'Phase 03',
    title: 'Regional & Global Partner Expansion',
    desc: 'Expand across global markets through approved regional representatives, country coordinators, and verified international business partners.',
  },
];

export function InvestorCollaborationPage({
  onBack,
  onOpenMembership,
  onOpenChat,
  onNavigate,
}: InvestorCollaborationPageProps) {
  const presidentialTier = MEMBERSHIP_TIERS.find((t) => t.id === 'presidential-vip');

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Executive Navy & Gold Hero */}
      <section className="bg-[#050f1e] text-white border-b border-[#c59b38]/40">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#fccd6f] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#fccd6f]">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                WBC International (Pvt.) Ltd.
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Head Office: Islamabad, Pakistan
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#fccd6f] leading-tight">
              Global Investor &amp; Project Collaboration Program
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
              <strong>Project Type:</strong> International Business Investment Facilitation &amp; Project Matching Platform — connecting verified investors, entrepreneurs, companies, startups, manufacturers, and project owners worldwide, with priority executive access for <strong>Presidential VIP Members</strong>.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={portalLink('register')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs sm:text-sm font-bold transition-colors"
              >
                <span>Register on www.wbcportal.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={portalLink('membership')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-[#fccd6f]/40 text-xs sm:text-sm font-semibold transition-colors"
              >
                <Crown className="w-4 h-4 text-[#fccd6f]" />
                <span>Apply for Presidential VIP Membership</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        {/* Vision & Mission */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-lg bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center">
              <Globe2 className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#0a1b34]">Vision</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To establish a trusted international business platform connecting verified investors, entrepreneurs, companies, startups, manufacturers, and project owners across global markets.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-3">
            <div className="w-11 h-11 rounded-lg bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center">
              <Handshake className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-[#0a1b34]">Mission</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              To facilitate transparent business connections, investment opportunities, strategic partnerships, and international project collaborations while generating sustainable service-fee and commission revenue for WBC International.
            </p>
          </div>
        </section>

        {/* Presidential VIP Membership Integration */}
        {presidentialTier && (
          <section className="bg-[#071529] text-white rounded-2xl border-2 border-[#c59b38] overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#fccd6f] uppercase tracking-wider">
                  <Crown className="w-4 h-4" />
                  <span>Featured Executive Inclusion</span>
                </div>
                <img
                  src={presidentialTier.image}
                  alt={presidentialTier.name}
                  referrerPolicy="no-referrer"
                  className="w-full max-w-sm rounded-xl border border-[#fccd6f]/40 shadow-2xl object-cover"
                />
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-[#fccd6f] font-bold">
                  <span>{presidentialTier.pkrFee}</span>
                  <span>·</span>
                  <span>{presidentialTier.usdFee}</span>
                  <span>·</span>
                  <span>{presidentialTier.eurFee}</span>
                  <span>·</span>
                  <span>{presidentialTier.gbpFee}</span>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#fccd6f]">
                    Join via {presidentialTier.name}
                  </h2>
                  <p className="text-sm text-slate-200 mt-2 leading-relaxed">
                    <strong>Presidential VIP Members</strong> receive priority inclusion in the Global Investor &amp; Project Collaboration Program — connecting directly with verified institutional investors, multinational boards, global project owners, and high-level joint venture delegations.
                  </p>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-100">
                  {presidentialTier.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#fccd6f] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={portalLink('membership', { tier: 'presidential-vip' })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold transition-colors"
                  >
                    <span>Apply for Presidential VIP on Portal</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenMembership}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold cursor-pointer"
                  >
                    <span>View All 5 Membership Cards</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        <VipEligibilityBanner
          programLabel="Investor Collaboration & Referral Commissions"
          description="Active Presidential VIP Membership is required to join the WBC Referral System, participate in investment facilitation commissions, and access earning opportunities across Coordinators, Ambassadors, Service Providers, Global Expo, Conferences, and other WBC commercial programs."
          urduSummary="انویسٹر کولابوریشن، ریفرل سسٹم، کمیشن اور دیگر آمدنی والے تمام WBC پروگراموں (کوآرڈینیٹر، ایمبیسیڈر، سروس پرووائیڈر، ایکسپو اور کانفرنس) میں شمولیت کے لیے فعال پریزیڈینشل وی آئی پی ممبرشپ لازمی ہے۔"
          onNavigate={onNavigate}
        />

        {/* Core Services (8) */}
        <section className="space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#9f791e] uppercase tracking-wider mb-1">
              End-to-End Facilitation
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1b34]">
              Core Services
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_SERVICES.map((svc) => (
              <div
                key={svc.num}
                className="bg-white rounded-xl border border-slate-200 hover:border-[#c59b38] p-5 shadow-sm transition-colors space-y-2.5"
              >
                <span className="font-mono text-xs font-bold text-[#9f791e]">
                  {svc.num}
                </span>
                <h3 className="text-sm font-bold text-[#0a1b34] leading-snug">
                  {svc.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Revenue Model & Commission Policy */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0a1b34]">Revenue Model</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              {REVENUE_MODEL_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Briefcase className="w-4 h-4 text-[#c59b38] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-[#0a1b34]">Commission Policy</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              WBC International may charge a success-based commission where legally permitted and agreed in writing before the transaction. Every engagement documents the following terms clearly:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {COMMISSION_TERMS.map((term) => (
                <div
                  key={term.label}
                  className="p-3.5 rounded-lg bg-slate-50 border border-slate-200"
                >
                  <div className="text-xs font-bold text-[#0a1b34]">{term.label}</div>
                  <div className="text-xs text-slate-600 mt-1">{term.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Governance & Compliance */}
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-[#0a1b34] text-[#fccd6f] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#0a1b34]">
                  Governance &amp; Compliance
                </h2>
                <p className="text-xs text-slate-500">
                  Transparency, verification, confidentiality, and legal safeguards
                </p>
              </div>
            </div>
            <Scale className="w-5 h-5 text-[#c59b38]" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {GOVERNANCE_ITEMS.map((item) => (
              <div
                key={item}
                className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start gap-2 text-xs text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-[#9f791e] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-[#c59b38]/50 text-xs text-slate-800 leading-relaxed">
            <strong className="text-[#0a1b34]">Important Regulatory Notice:</strong> WBC International (Pvt.) Ltd. acts strictly as a business networking, facilitation, and project-matching platform. No guaranteed investment returns are offered or implied, and all transactions remain subject to written agreements, independent due diligence, and applicable laws.
          </div>
        </section>

        {/* Technology Platform & Expansion Strategy */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-[#071529] text-white rounded-2xl p-6 sm:p-8 border border-[#c59b38]/40 space-y-5">
            <div className="flex items-center gap-2.5">
              <Laptop className="w-5 h-5 text-[#fccd6f]" />
              <h2 className="text-xl font-bold text-[#fccd6f]">Technology Platform</h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Operated through the secure WBC Portal ecosystem (<strong className="text-white">www.wbcportal.com</strong>) with integrated corporate messaging:
            </p>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {PLATFORM_CAPABILITIES.map((cap) => (
                <div
                  key={cap}
                  className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-100 font-medium"
                >
                  {cap}
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={onOpenChat}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold cursor-pointer"
            >
              <MessageSquareText className="w-4 h-4" />
              <span>Open WBC International Chat</span>
            </button>
          </div>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-[#c59b38]" />
              <h2 className="text-xl font-bold text-[#0a1b34]">Expansion Strategy</h2>
            </div>
            <div className="space-y-4">
              {EXPANSION_PHASES.map((p) => (
                <div
                  key={p.step}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
                >
                  <div className="font-mono text-[11px] font-bold text-[#9f791e]">
                    {p.step}
                  </div>
                  <h3 className="text-sm font-bold text-[#0a1b34]">{p.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Objective & Official Portal Registration Links */}
        <section className="bg-[#0a1b34] text-white rounded-2xl p-6 sm:p-10 border border-[#c59b38]/50 text-center space-y-5">
          <p className="text-xs font-bold text-[#fccd6f] uppercase tracking-wider">
            Project Objective
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold max-w-3xl mx-auto leading-snug">
            Connecting Capital with Credible Global Opportunities
          </h2>
          <p className="text-sm text-slate-200 max-w-3xl mx-auto leading-relaxed">
            To develop WBC International into a trusted global business collaboration network that connects capital with credible business opportunities and earns transparent, contractually agreed revenue from its services. All applications, investor onboarding, project listings, and Presidential VIP registrations are processed officially through <strong>www.wbcportal.com</strong>.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={PORTAL_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs sm:text-sm font-bold"
            >
              <span>Open www.wbcportal.com</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="mailto:wbcintlworld@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-semibold"
            >
              <Mail className="w-4 h-4 text-[#fccd6f]" />
              <span>wbcintlworld@gmail.com</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0b6e37] hover:bg-[#0e8a43] text-white border border-white/25 text-xs sm:text-sm font-semibold"
            >
              <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
