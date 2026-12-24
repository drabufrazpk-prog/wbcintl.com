import { ArrowRight, ArrowUpRight, Crown, ShieldCheck, Users } from 'lucide-react';
import type { PageRoute } from '../data/programPagesData';
import { portalLink } from '../data/wbcData';

interface VipEligibilityBannerProps {
  programLabel: string;
  description: string;
  urduSummary?: string;
  showReferralLink?: boolean;
  showVipLink?: boolean;
  onNavigate?: (page: PageRoute) => void;
  compact?: boolean;
}

/**
 * Reusable corporate policy banner stating that active Presidential VIP Membership
 * is required to participate in the WBC Referral System, Coordinator, Ambassador,
 * Service Provider, Investor, Expo/Conference, and other income-generating programs.
 */
export function VipEligibilityBanner({
  programLabel,
  description,
  urduSummary,
  showReferralLink = true,
  showVipLink = true,
  onNavigate,
  compact = false,
}: VipEligibilityBannerProps) {
  return (
    <section
      aria-label={`${programLabel} Presidential VIP Membership & Referral Eligibility`}
      className={`rounded-xl bg-gradient-to-br from-[#071529] via-[#0B1F3A] to-[#050f1e] text-white border border-[#c59b38]/60 shadow-md ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2.5 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#ebd189]">
            <Crown className="w-4 h-4 shrink-0" />
            <span>Mandatory Eligibility · Presidential VIP Membership &amp; Referral System</span>
          </div>

          <h3 className={`font-display font-bold text-white ${compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'}`}>
            {programLabel}: Presidential VIP Membership Required
          </h3>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {description}
          </p>

          {urduSummary && (
            <p className="text-xs sm:text-sm text-[#ebd189] leading-relaxed" dir="rtl">
              {urduSummary}
            </p>
          )}

          <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#ebd189] shrink-0" />
              <span>Coordinators, Ambassadors &amp; Service Providers</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#ebd189] shrink-0" />
              <span>Investors, Expo/Conferences &amp; All Earning Programs</span>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap lg:flex-col items-stretch gap-2.5 shrink-0">
          {showVipLink &&
            (onNavigate ? (
              <button
                type="button"
                onClick={() => onNavigate('vip-service-providers')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
              >
                <Crown className="w-3.5 h-3.5 shrink-0" />
                <span>Presidential VIP Membership</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            ) : (
              <a
                href={portalLink('membership', { tier: 'presidential-vip' })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-bold transition-colors whitespace-nowrap"
              >
                <Crown className="w-3.5 h-3.5 shrink-0" />
                <span>Apply for Presidential VIP</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            ))}

          {showReferralLink &&
            (onNavigate ? (
              <button
                type="button"
                onClick={() => onNavigate('referral-program')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-white/10 hover:bg-white/20 border border-[#ebd189]/40 text-white text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Referral &amp; Bonus Program</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#ebd189] shrink-0" />
              </button>
            ) : (
              <a
                href={portalLink('membership', { program: 'referral' })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-white/10 hover:bg-white/20 border border-[#ebd189]/40 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <span>Referral Program on Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#ebd189] shrink-0" />
              </a>
            ))}
        </div>
      </div>
    </section>
  );
}
