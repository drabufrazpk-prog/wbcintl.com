import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Crown,
  HeartHandshake,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import type { PageRoute } from '../data/programPagesData';
import globalJobsImg from '../assets/images/wbc_global_jobs_1797946766863.jpg';
import lifePartnerImg from '../assets/images/wbc_life_partner_1797946766682.jpg';
import vipProvidersImg from '../assets/images/wbc_vip_service_providers_1798052554381.jpg';
import investorCollabImg from '../assets/images/wbc_investor_collaboration_1798052553005.jpg';

export const JOBS_PORTAL_URL = 'https://www.wbcportal.com/jobs';
export const EMPLOYERS_PORTAL_URL = 'https://www.wbcportal.com/employers';
export const JOBS_INFO_URL = 'https://www.wbcportal.com/jobs-info';
export const LIFE_PARTNER_PORTAL_URL = 'https://www.wbcportal.com/life-partner';
export const LIFE_PARTNER_INFO_URL = 'https://www.wbcportal.com/life-partner-info';
export const VIP_PROVIDERS_PORTAL_URL = 'https://www.wbcportal.com/membership';
export const INVESTOR_COLLAB_PORTAL_URL = 'https://www.wbcportal.com';

interface PlatformBannerCardProps {
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  icon: LucideIcon;
  ctaLabel: string;
  ctaHref: string;
  introLabel: string;
  introRoute: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function PlatformBannerCard({
  title,
  subtitle,
  description,
  imageSrc,
  imageAlt,
  icon: Icon,
  ctaLabel,
  ctaHref,
  introLabel,
  introRoute,
  onNavigate,
}: PlatformBannerCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group relative flex flex-col bg-[#0B1F3A] text-white rounded-xl overflow-hidden border border-[#C9A44C]/30 shadow-lg hover:border-[#C9A44C]/70 transition-colors duration-200">
      {/* 16:9 Editorial Image with fallback & subtle zoom */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#071529]">
        {!imgFailed ? (
          <img
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0B1F3A] via-[#132f57] to-[#071529]">
            <Icon className="w-16 h-16 text-[#C9A44C]/70" aria-hidden="true" />
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A] via-[#0B1F3A]/35 to-transparent"
        />
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col justify-between gap-6 p-6 sm:p-8 -mt-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5 text-[#C9A44C]">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0B1F3A] border border-[#C9A44C]/50 shrink-0 shadow-sm">
              <Icon className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold tracking-wide text-[#e8d193]">
              {subtitle}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {title}
          </h3>

          <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed max-w-[60ch]">
            {description}
          </p>
        </div>

        <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => onNavigate(introRoute)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#e8d193] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{introLabel}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </article>
  );
}

interface GlobalPlatformsSectionProps {
  onNavigate: (page: PageRoute) => void;
}

export function GlobalPlatformsSection({ onNavigate }: GlobalPlatformsSectionProps) {
  return (
    <section
      id="global-platforms"
      aria-labelledby="global-platforms-heading"
      className="bg-white py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-3">
          <p className="text-xs font-semibold text-[#9f791e] tracking-wide">
            WBC International Ecosystem
          </p>
          <h2
            id="global-platforms-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-[#0B1F3A] tracking-tight"
          >
            EXPLORE OUR GLOBAL PLATFORMS
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Connecting People, Careers, Investors, Service Providers and Opportunities Worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          <PlatformBannerCard
            title="PRESIDENTIAL VIP & SERVICE PROVIDERS"
            subtitle="50 Categories • 10 Departments • Mandatory VIP Gate"
            description="Apply for Presidential VIP Membership to unlock eligibility for WBC's Official Global Service Provider Network. Two independent approvals, QR verification certificates, searchable global directory, and official portal registration."
            imageSrc={vipProvidersImg}
            imageAlt="Multinational executives shaking hands inside a glass and gold atrium representing WBC Presidential VIP Membership and Official Service Providers"
            icon={Crown}
            ctaLabel="REGISTER ON WBCPORTAL.COM"
            ctaHref={VIP_PROVIDERS_PORTAL_URL}
            introLabel="Explore VIP & 50 Categories"
            introRoute="vip-service-providers"
            onNavigate={onNavigate}
          />

          <PlatformBannerCard
            title="GLOBAL INVESTOR & PROJECT COLLABORATION"
            subtitle="Islamabad HQ • 8 Core Services • Presidential VIP Priority"
            description="Connect verified international investors, startups, manufacturers, and project owners through structured matchmaking, project evaluation, executive deal coordination, and transparent contractual facilitation."
            imageSrc={investorCollabImg}
            imageAlt="Global investors and founders collaborating around an architectural project model in a royal navy skyline boardroom"
            icon={TrendingUp}
            ctaLabel="REGISTER ON WBCPORTAL.COM"
            ctaHref={INVESTOR_COLLAB_PORTAL_URL}
            introLabel="Overview & Guide"
            introRoute="investor-collaboration"
            onNavigate={onNavigate}
          />

          <PlatformBannerCard
            title="WBC GLOBAL JOBS"
            subtitle="Find Jobs • Hire Talent • Build Careers"
            description="Discover global employment opportunities and connect with employers through WBC Global Jobs. Explore career opportunities, create your professional profile and connect with companies in Pakistan and worldwide."
            imageSrc={globalJobsImg}
            imageAlt="International professionals collaborating inside a modern corporate office representing WBC Global Jobs"
            icon={Briefcase}
            ctaLabel="EXPLORE GLOBAL JOBS"
            ctaHref={JOBS_PORTAL_URL}
            introLabel="Overview & Guide"
            introRoute="global-jobs"
            onNavigate={onNavigate}
          />

          <PlatformBannerCard
            title="WBC GLOBAL LIFE PARTNER"
            subtitle="Find Your Right Life Partner"
            description="Find meaningful connections and explore suitable life partner profiles through WBC Global Life Partner. Connect with individuals and families in Pakistan and around the world through a privacy-focused matrimonial platform."
            imageSrc={lifePartnerImg}
            imageAlt="Tasteful gold rings and ivory white roses on deep navy marble representing WBC Global Life Partner"
            icon={HeartHandshake}
            ctaLabel="EXPLORE LIFE PARTNER"
            ctaHref={LIFE_PARTNER_PORTAL_URL}
            introLabel="Overview & Guide"
            introRoute="life-partner"
            onNavigate={onNavigate}
          />
        </div>
      </div>
    </section>
  );
}
