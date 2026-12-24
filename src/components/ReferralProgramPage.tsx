import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Calculator,
  CheckCircle2,
  Copy,
  Check,
  Gift,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { portalLink } from '../data/wbcData';
import type { PageRoute } from '../data/programPagesData';
import { VipEligibilityBanner } from './VipEligibilityBanner';

type RefCurrency = 'USD' | 'EUR' | 'GBP' | 'PKR';

interface ReferralProgramPageProps {
  onBack: () => void;
  onOpenMembership?: () => void;
  onNavigate?: (page: PageRoute) => void;
}

interface TierFee {
  id: string;
  name: string;
  shortName: string;
  fees: Record<RefCurrency, number>;
}

const CURRENCY_SYMBOL: Record<RefCurrency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  PKR: 'PKR ',
};

const REFERRAL_CARD_TIERS: TierFee[] = [
  {
    id: 'youth-student',
    name: 'Global Youth & Student Card',
    shortName: 'Youth & Student',
    fees: { USD: 50, EUR: 50, GBP: 50, PKR: 10000 },
  },
  {
    id: 'women-empowerment',
    name: 'Global Women Empowerment Card',
    shortName: 'Women Empowerment',
    fees: { USD: 100, EUR: 100, GBP: 100, PKR: 15000 },
  },
  {
    id: 'business-development',
    name: 'Global Business Development Card',
    shortName: 'Business Development',
    fees: { USD: 150, EUR: 150, GBP: 150, PKR: 25000 },
  },
  {
    id: 'ceo-executive',
    name: 'CEO & Executive Membership',
    shortName: 'CEO & Executive',
    fees: { USD: 250, EUR: 250, GBP: 250, PKR: 45000 },
  },
  {
    id: 'presidential-vip',
    name: 'Presidential VIP Membership',
    shortName: 'Presidential VIP',
    fees: { USD: 495, EUR: 495, GBP: 495, PKR: 85000 },
  },
];

interface MilestoneTier {
  members: number;
  badge: string;
  commissionRate: number;
  bonus: Record<RefCurrency, number>;
  perk: string;
  highlight?: boolean;
}

const MILESTONE_TIERS: MilestoneTier[] = [
  {
    members: 10,
    badge: 'Silver Referrer',
    commissionRate: 10,
    bonus: { USD: 100, EUR: 100, GBP: 100, PKR: 15000 },
    perk: 'Free 1-Year Renewal Credit (up to Business card) + Digital Silver Badge',
    highlight: true,
  },
  {
    members: 25,
    badge: 'Gold Referrer',
    commissionRate: 12,
    bonus: { USD: 300, EUR: 300, GBP: 300, PKR: 45000 },
    perk: 'Free VIP Delegate Pass to WBC Virtual Expo + Featured Directory Highlight',
  },
  {
    members: 50,
    badge: 'Platinum Referrer',
    commissionRate: 15,
    bonus: { USD: 750, EUR: 750, GBP: 750, PKR: 110000 },
    perk: 'Priority City Coordinator Fast-Track + Leadership Summit Recognition',
  },
  {
    members: 100,
    badge: 'Diamond Ambassador',
    commissionRate: 15,
    bonus: { USD: 2000, EUR: 2000, GBP: 2000, PKR: 300000 },
    perk: 'Eligible for Official Country / City Partner Fee Waiver Review + VIP Award',
  },
];

function formatMoney(amount: number, currency: RefCurrency): string {
  return `${CURRENCY_SYMBOL[currency]}${Math.round(amount).toLocaleString('en-US')}`;
}

function getCommissionRate(count: number): number {
  if (count >= 50) return 15;
  if (count >= 25) return 12;
  return 10;
}

function getUnlockedMilestone(count: number): MilestoneTier | null {
  let unlocked: MilestoneTier | null = null;
  for (const tier of MILESTONE_TIERS) {
    if (count >= tier.members) unlocked = tier;
  }
  return unlocked;
}

export function ReferralProgramPage({
  onBack,
  onOpenMembership,
  onNavigate,
}: ReferralProgramPageProps) {
  const [currency, setCurrency] = useState<RefCurrency>('USD');
  const [selectedTierId, setSelectedTierId] = useState<string>('business-development');
  const [memberCount, setMemberCount] = useState<number>(10);
  const [copied, setCopied] = useState(false);

  const referralPortalUrl = portalLink('membership', { program: 'referral' });
  const sampleReferralUrl = 'https://www.wbcportal.com/membership?ref=YOUR-WBC-ID';

  const selectedTier =
    REFERRAL_CARD_TIERS.find((t) => t.id === selectedTierId) ?? REFERRAL_CARD_TIERS[2];

  const calc = useMemo(() => {
    const unitFee = selectedTier.fees[currency];
    const grossSales = unitFee * memberCount;
    const rate = getCommissionRate(memberCount);
    const directCommission = (grossSales * rate) / 100;
    const milestone = getUnlockedMilestone(memberCount);
    const milestoneBonus = milestone ? milestone.bonus[currency] : 0;
    return {
      unitFee,
      grossSales,
      rate,
      directCommission,
      milestone,
      milestoneBonus,
      total: directCommission + milestoneBonus,
    };
  }, [selectedTier, currency, memberCount]);

  const handleCopySample = () => {
    navigator.clipboard?.writeText(sampleReferralUrl).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Dark Navy Hero */}
      <section className="bg-[#0B1F3A] text-white border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#ebd189] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to WBC International Home</span>
            </button>
            {onOpenMembership && (
              <a
                href="/#/membership"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenMembership();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-[#ebd189] underline underline-offset-4"
              >
                <span>View 5 Membership Cards &amp; Fees</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <p className="text-xs font-semibold text-[#ebd189] tracking-wide mb-3">
            WBC Member Referral &amp; Bonus Program · International Standard
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight max-w-4xl">
            Refer Verified Members. Earn Direct Commission &amp; Milestone Bonuses.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            Built on transparent single-level international market standards: earn <strong>10%–15% direct commission</strong> on every verified paid membership referred, plus a guaranteed <strong>10-Member Silver Milestone Bonus</strong> starting at <strong>$100 / £100 / €100 / PKR 15,000</strong> and free annual renewal credit.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={referralPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-sm font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <span>Activate Referral Link on Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#referral-calculator"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <Calculator className="w-4 h-4 text-[#ebd189]" />
              <span>Bonus Calculator</span>
            </a>
            <a
              href="#ten-member-breakdown"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <Gift className="w-4 h-4 text-[#ebd189]" />
              <span>10-Member Bonus Table</span>
            </a>
          </div>

          {/* 4-Metric International Standard Strip */}
          <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
            <div>
              <div className="text-slate-300">Direct Referral Commission</div>
              <div className="font-mono text-xl font-bold text-[#ebd189] mt-1">10% – 15%</div>
              <div className="text-[11px] text-slate-400">Per verified paid member</div>
            </div>
            <div>
              <div className="text-slate-300">After 10 Members Bonus</div>
              <div className="font-mono text-xl font-bold text-white mt-1">$100 / PKR 15K</div>
              <div className="text-[11px] text-slate-400">+ Free 1-year renewal credit</div>
            </div>
            <div>
              <div className="text-slate-300">After 100 Members Bonus</div>
              <div className="font-mono text-xl font-bold text-[#ebd189] mt-1">$2,000 / PKR 300K</div>
              <div className="text-[11px] text-slate-400">Diamond Ambassador track</div>
            </div>
            <div>
              <div className="text-slate-300">Program Structure</div>
              <div className="font-mono text-xl font-bold text-white mt-1">Single-Level</div>
              <div className="text-[11px] text-slate-400">No MLM · Portal-settled payouts</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <VipEligibilityBanner
          programLabel="WBC Referral & Earning Network"
          description="Coordinators, Ambassadors, Official Service Providers, Investors, Global Expo & Conference partners, and members seeking income-generating commissions can join the WBC Referral & Bonus Program only after obtaining an active, admin-verified Presidential VIP Membership."
          urduSummary="کوآرڈینیٹر، ایمبیسیڈر، آفیشل سروس پرووائیڈر، انویسٹرز، ایکسپو اور کانفرنس سمیت دیگر آمدنی والے تمام پروگراموں میں ریفرل سسٹم کے تحت شامل ہونے کے لیے فعال پریزیڈینشل وی آئی پی ممبرشپ (Presidential VIP Membership) حاصل کرنا لازمی ہے۔"
          showReferralLink={false}
          onNavigate={onNavigate}
        />

        {/* Eligible Roles After Presidential VIP Membership */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="space-y-1 max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f791e]">
              <Users className="w-3.5 h-3.5" />
              <span>Who Can Join After Presidential VIP Membership</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Eligible Roles &amp; Income-Generating Programs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Once your Presidential VIP Membership is verified and active, you can participate in the WBC Referral System across these official tracks:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
            {[
              {
                title: 'Global City Coordinators',
                desc: 'Refer members, companies, and institutions in your city after activating Presidential VIP Membership.',
                route: 'coordinators' as PageRoute,
              },
              {
                title: 'WBC Ambassadors',
                desc: 'Sector and country Ambassadors unlock referral commissions and milestone bonuses post-VIP approval.',
                route: 'ambassadors' as PageRoute,
              },
              {
                title: 'Official Service Providers',
                desc: 'All 50 authorized service provider categories can earn referral income once Presidential VIP status is active.',
                route: 'vip-service-providers' as PageRoute,
              },
              {
                title: 'Investors & Project Collaboration',
                desc: 'Eligible investors and project facilitators earn agreed referral & collaboration commissions with active VIP status.',
                route: 'investor-collaboration' as PageRoute,
              },
              {
                title: 'Global Expo & Conferences',
                desc: 'Exhibitors, delegation leaders, and event partners can participate in referral incentives for Expo, Conferences & Seminars.',
                route: 'global-expo' as PageRoute,
              },
              {
                title: 'JV, Franchise & Other Earning Programs',
                desc: 'Country/City Joint Ventures, Corporate Partners, Franchise Sales, and other commercial revenue-sharing programs.',
                route: 'joint-venture' as PageRoute,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#9f791e]">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>VIP Prerequisite Met</span>
                  </div>
                  <h3 className="text-base font-bold text-[#0B1F3A]">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] hover:text-[#9f791e] cursor-pointer self-start"
                  >
                    <span>Open Program Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Bonus Calculator */}
        <section
          id="referral-calculator"
          className="scroll-mt-24 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 space-y-6 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f791e]">
                <Calculator className="w-3.5 h-3.5" />
                <span>Interactive Earnings Estimator</span>
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Calculate Your Referral Commission &amp; Bonus
              </h2>
            </div>

            <div
              role="group"
              aria-label="Select currency"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-md self-start sm:self-auto"
            >
              {(['USD', 'EUR', 'GBP', 'PKR'] as RefCurrency[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                    currency === code
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <label
                  htmlFor="ref-tier-select"
                  className="block text-xs font-bold text-[#0B1F3A] mb-2"
                >
                  1. Select Membership Card Referred
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {REFERRAL_CARD_TIERS.map((tier) => (
                    <button
                      key={tier.id}
                      id={tier.id === 'business-development' ? 'ref-tier-select' : undefined}
                      type="button"
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                        selectedTierId === tier.id
                          ? 'bg-[#0B1F3A] text-white border-[#C9A44C]'
                          : 'bg-slate-50 text-[#0B1F3A] border-slate-200 hover:border-[#C9A44C]'
                      }`}
                    >
                      <div className="text-xs font-bold leading-snug">{tier.shortName}</div>
                      <div
                        className={`font-mono text-xs mt-1 tabular-nums ${
                          selectedTierId === tier.id ? 'text-[#ebd189]' : 'text-[#9f791e]'
                        }`}
                      >
                        {formatMoney(tier.fees[currency], currency)} / yr
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="ref-count-slider" className="text-xs font-bold text-[#0B1F3A]">
                    2. Number of Verified Paid Members Referred
                  </label>
                  <span className="font-mono text-lg font-bold text-[#9f791e] tabular-nums">
                    {memberCount} {memberCount === 1 ? 'Member' : 'Members'}
                  </span>
                </div>

                <input
                  id="ref-count-slider"
                  type="range"
                  min={1}
                  max={120}
                  value={memberCount}
                  onChange={(e) => setMemberCount(Number(e.target.value))}
                  className="w-full accent-[#C9A44C] cursor-pointer"
                />

                <div className="flex flex-wrap items-center gap-2">
                  {[1, 5, 10, 25, 50, 100].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMemberCount(preset)}
                      className={`px-3 py-1 text-xs font-mono font-bold rounded border transition-colors cursor-pointer ${
                        memberCount === preset
                          ? 'bg-[#C9A44C] text-[#0B1F3A] border-[#C9A44C]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-[#C9A44C]'
                      }`}
                    >
                      {preset} {preset === 10 ? '★' : ''}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Earnings Summary Panel */}
            <div className="lg:col-span-5 bg-[#0B1F3A] text-white rounded-xl p-6 flex flex-col justify-between gap-5 border border-[#C9A44C]/40">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#ebd189]">
                    Estimated Total Payout ({currency})
                  </span>
                  {calc.milestone && (
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-[#C9A44C] text-[#0B1F3A] rounded">
                      {calc.milestone.badge}
                    </span>
                  )}
                </div>

                <div className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums">
                  {formatMoney(calc.total, currency)}
                </div>

                <div className="space-y-2 pt-3 border-t border-white/15 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-300">
                      Gross Membership Sales ({memberCount} × {formatMoney(calc.unitFee, currency)})
                    </span>
                    <span className="font-mono font-semibold text-white tabular-nums">
                      {formatMoney(calc.grossSales, currency)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-300">
                      Direct Commission ({calc.rate}%)
                    </span>
                    <span className="font-mono font-semibold text-[#ebd189] tabular-nums">
                      {formatMoney(calc.directCommission, currency)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-300">
                      Milestone Cash Bonus{calc.milestone ? ` (${calc.milestone.members}+ members)` : ''}
                    </span>
                    <span className="font-mono font-semibold text-emerald-300 tabular-nums">
                      {formatMoney(calc.milestoneBonus, currency)}
                    </span>
                  </div>
                </div>

                {calc.milestone ? (
                  <p className="text-[11px] text-slate-200 bg-white/5 border border-white/10 rounded-md p-2.5 leading-snug">
                    <strong className="text-[#ebd189]">Bonus Perk Unlocked:</strong>{' '}
                    {calc.milestone.perk}
                  </p>
                ) : (
                  <p className="text-[11px] text-slate-300 bg-white/5 border border-white/10 rounded-md p-2.5 leading-snug">
                    Refer <strong className="text-[#ebd189]">{10 - memberCount} more</strong> verified paid {10 - memberCount === 1 ? 'member' : 'members'} to unlock the <strong>Silver Referrer Bonus</strong> ({formatMoney(MILESTONE_TIERS[0].bonus[currency], currency)} + free renewal credit).
                  </p>
                )}
              </div>

              <a
                href={referralPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs font-bold rounded-md transition-colors"
              >
                <span>Start Referring on www.wbcportal.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Exact Earnings After 10 Members (Per Card Tier) */}
        <section
          id="ten-member-breakdown"
          className="scroll-mt-24 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5 shadow-sm"
        >
          <div className="space-y-1 max-w-3xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f791e]">
              <Gift className="w-3.5 h-3.5" />
              <span>10-Member Silver Milestone Breakdown</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Exact Earnings After Referring 10 Members ({currency})
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Every active member who refers <strong>10 verified paid members</strong> receives <strong>10% direct commission</strong> plus the fixed <strong>Silver Milestone Cash Bonus ({formatMoney(MILESTONE_TIERS[0].bonus[currency], currency)})</strong> and a free 1-year renewal credit.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#0B1F3A] text-white">
                <tr>
                  <th className="py-3 px-4 font-semibold rounded-tl-md whitespace-nowrap">Membership Card (10 Members)</th>
                  <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Fee / Member</th>
                  <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">10× Total Sales</th>
                  <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">10% Commission</th>
                  <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">10-Member Bonus</th>
                  <th className="py-3 px-4 font-semibold text-right rounded-tr-md whitespace-nowrap">Total Payout</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {REFERRAL_CARD_TIERS.map((tier) => {
                  const fee = tier.fees[currency];
                  const sales = fee * 10;
                  const comm = sales * 0.1;
                  const bonus = MILESTONE_TIERS[0].bonus[currency];
                  return (
                    <tr key={tier.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4 font-bold text-[#0B1F3A] whitespace-nowrap">
                        {tier.name}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                        {formatMoney(fee, currency)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-700 whitespace-nowrap">
                        {formatMoney(sales, currency)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#0B1F3A] font-semibold whitespace-nowrap">
                        {formatMoney(comm, currency)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-emerald-700 font-semibold whitespace-nowrap">
                        + {formatMoney(bonus, currency)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#9f791e] font-bold whitespace-nowrap">
                        {formatMoney(comm + bonus, currency)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4 International Milestone Tiers */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f791e]">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Global Growth Rewards</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              International Milestone Bonus Tiers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {MILESTONE_TIERS.map((tier) => (
              <article
                key={tier.badge}
                className={`rounded-xl border p-6 flex flex-col justify-between gap-5 ${
                  tier.highlight
                    ? 'bg-[#0B1F3A] text-white border-[#C9A44C]'
                    : 'bg-white text-slate-900 border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-bold inline-flex items-center gap-1 ${tier.highlight ? 'text-[#ebd189]' : 'text-[#9f791e]'}`}>
                      <Award className="w-3.5 h-3.5" />
                      <span>{tier.badge}</span>
                    </span>
                    <span className={`font-mono font-bold ${tier.highlight ? 'text-white' : 'text-[#0B1F3A]'}`}>
                      {tier.commissionRate}% Rate
                    </span>
                  </div>

                  <div className="font-display text-2xl font-bold">
                    {tier.members} Members
                  </div>

                  <div className={`pt-3 border-t space-y-1 ${tier.highlight ? 'border-white/15' : 'border-slate-200'}`}>
                    <div className={`text-[11px] ${tier.highlight ? 'text-slate-300' : 'text-slate-500'}`}>
                      Milestone Cash Bonus
                    </div>
                    <div className={`font-mono text-xl font-bold tabular-nums ${tier.highlight ? 'text-[#ebd189]' : 'text-[#0B1F3A]'}`}>
                      {formatMoney(tier.bonus[currency], currency)}
                    </div>
                    <div className={`font-mono text-[10px] ${tier.highlight ? 'text-slate-300' : 'text-slate-500'}`}>
                      ${tier.bonus.USD} / £{tier.bonus.GBP} / €{tier.bonus.EUR} · PKR {tier.bonus.PKR.toLocaleString('en-US')}
                    </div>
                  </div>

                  <p className={`text-xs leading-relaxed ${tier.highlight ? 'text-slate-200' : 'text-slate-600'}`}>
                    {tier.perk}
                  </p>
                </div>

                <a
                  href={referralPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold rounded-md transition-colors ${
                    tier.highlight
                      ? 'bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A]'
                      : 'bg-[#0B1F3A] hover:bg-[#132d52] text-white'
                  }`}
                >
                  <span>Join &amp; Unlock</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* How It Works & Sample Referral Link */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f791e]">
                <Users className="w-3.5 h-3.5" />
                <span>Simple 4-Step Process</span>
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                How the Referral System Works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {[
                {
                  step: '01',
                  title: 'Activate Presidential VIP Membership',
                  desc: 'Obtain an active Presidential VIP Membership on www.wbcportal.com (mandatory for Coordinators, Ambassadors, Service Providers, Investors & Expo/Conference earning referrals).',
                },
                {
                  step: '02',
                  title: 'Share Globally',
                  desc: 'Invite entrepreneurs, students, women leaders, and companies across 100 countries using your tracking link.',
                },
                {
                  step: '03',
                  title: 'Verification & Settlement',
                  desc: 'Each referred member counts toward your bonus once Finance verifies their annual membership payment.',
                },
                {
                  step: '04',
                  title: 'Receive Payout & Bonus',
                  desc: 'Withdraw eligible direct commissions and unlock milestone cash bonuses at 10, 25, 50, and 100 members.',
                },
              ].map((item) => (
                <div key={item.step} className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="font-mono text-xs font-bold text-[#9f791e]">Step {item.step}</span>
                  <h3 className="text-sm font-bold text-[#0B1F3A]">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0B1F3A] text-white rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ebd189]">
                <ShieldCheck className="w-4 h-4" />
                <span>Compliance &amp; Sample Link Format</span>
              </div>
              <h3 className="text-xl font-bold text-white">Your Referral Link Format</h3>
              <div className="bg-black/40 border border-white/15 rounded-lg p-3 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#ebd189] truncate">
                  {sampleReferralUrl}
                </span>
                <button
                  type="button"
                  onClick={handleCopySample}
                  className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white text-[10px] font-semibold rounded cursor-pointer shrink-0"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <ul className="space-y-2 text-xs text-slate-200 pt-1">
                {[
                  'Presidential VIP Membership is required for Coordinators, Ambassadors, Service Providers, Investors, Expo/Conference partners, and earning-program referrals.',
                  'Single-level direct referral only — not MLM or pyramid structure.',
                  'Only Finance-verified, paid annual memberships qualify (no self-referrals).',
                  'Payouts processed monthly on www.wbcportal.com after 30-day verification window.',
                  'Proposed rates and bonuses are subject to final terms published inside the portal.',
                ].map((rule) => (
                  <li key={rule} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#ebd189] shrink-0 mt-0.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={referralPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs font-bold rounded-md transition-colors"
            >
              <span>Get Your Live Referral Link</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
