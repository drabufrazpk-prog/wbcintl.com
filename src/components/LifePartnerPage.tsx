import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  HeartHandshake,
  Lock,
  Mail,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_URL, WhatsAppIcon } from './WhatsAppIcon';
import { LIFE_PARTNER_PORTAL_URL } from './GlobalPlatformsSection';
import lifePartnerImg from '../assets/images/wbc_life_partner_1797946766682.jpg';

interface LifePartnerPageProps {
  onBack: () => void;
}

const MEMBERSHIP_BENEFITS = [
  'Respectful, privacy-focused environment tailored for serious marriage proposals.',
  'Connect with verified individuals and families across Pakistan and overseas communities.',
  'Structured profile criteria covering education, profession, city, family values, and preferences.',
  'Controlled visibility so personal contact details remain protected until mutual consent.',
  'Simple online profile management directly inside your www.wbcportal.com account.',
  'Dedicated guidance for international diaspora families seeking compatible matches.',
];

const PROFILE_INFO_SECTIONS = [
  {
    icon: Users,
    title: 'Bride & Groom Profile Information',
    points: [
      'Basic personal background, age range, marital status, and current country/city.',
      'Education, academic qualifications, profession, and career summary.',
      'Cultural, family, and personal compatibility preferences.',
      'Optional photograph visibility settings with privacy control.',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Family Registration',
    points: [
      'Parents, guardians, or authorized family representatives may manage a profile.',
      'Dedicated family contact preferences for dignified, transparent communication.',
      'Clear background details supporting mutual family understanding before meetings.',
      'Direct coordination with overseas Pakistani and international families.',
    ],
  },
  {
    icon: Search,
    title: 'Profile Search & Matching',
    points: [
      'Search compatible profiles by location, education, profession, and community.',
      'Shortlist potential matches privately inside the secure portal dashboard.',
      'Send or accept formal expressions of interest before sharing contact details.',
      'Cross-border matching spanning Pakistan, Gulf, UK, Europe, North America, and Asia.',
    ],
  },
  {
    icon: Lock,
    title: 'Privacy & Profile Security',
    points: [
      'No public directory scraping — member details are kept behind portal authentication.',
      'Personal phone numbers and family emails are never displayed publicly.',
      'Profiles are reviewed with respect to authenticity, decency, and platform guidelines.',
      'Members may update, pause, or remove their profile at any time through the portal.',
    ],
  },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Register Your Account', detail: 'Visit https://www.wbcportal.com/life-partner to create your private matrimonial profile.' },
  { step: '02', title: 'Add Profile & Family Details', detail: 'Provide accurate bride/groom information, education, career, and partner preferences.' },
  { step: '03', title: 'Review Compatible Matches', detail: 'Explore relevant profiles in Pakistan and abroad using respectful search filters.' },
  { step: '04', title: 'Connect With Mutual Consent', detail: 'Initiate dignified family communication once both sides express mutual interest.' },
];

const FAQS = [
  {
    q: 'Where do I create or manage my matrimonial profile?',
    a: 'All profile registrations, family submissions, match searches, and privacy controls operate exclusively inside the central WBC Portal at https://www.wbcportal.com/life-partner.',
  },
  {
    q: 'Can parents or family members register on behalf of a candidate?',
    a: 'Yes. Both individuals and authorized family members (parents or guardians) may register and oversee communication respectfully.',
  },
  {
    q: 'Are personal photos and contact details publicly visible?',
    a: 'No. WBC Global Life Partner is a privacy-focused matrimonial platform. Personal contact details and restricted profile data remain protected and are shared only with mutual consent.',
  },
  {
    q: 'How should families verify proposal details?',
    a: 'Families are strongly advised to conduct their own independent background, personal, and family verification before making any engagement or marriage commitment.',
  },
];

export function LifePartnerPage({ onBack }: LifePartnerPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <section className="relative bg-[#0B1F3A] text-white border-b border-[#C9A44C]/30 overflow-hidden">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#e8d193] hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to WBC International Home</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C9A44C] tracking-wide">
                <HeartHandshake className="w-4 h-4 shrink-0" />
                <span>Find Your Right Life Partner</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-white">
                WBC Global Life Partner &amp; Matrimonial
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                Find meaningful connections and explore suitable life partner profiles through WBC Global Life Partner. Designed with dignity, family respect, and strict privacy, our matrimonial platform connects individuals and families across Pakistan and worldwide via <strong>www.wbcportal.com</strong>.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href={LIFE_PARTNER_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  <span>REGISTER YOUR PROFILE</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#C9A44C]/35 bg-[#071529] shadow-xl">
                {!imgFailed ? (
                  <img
                    src={lifePartnerImg}
                    alt="Elegant gold rings and ivory white roses representing WBC Global Life Partner"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <HeartHandshake className="w-16 h-16 text-[#C9A44C]/70" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-16">
        {/* Benefits of Matrimonial Membership */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold text-[#9f791e]">Trusted Family Platform</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Benefits of Matrimonial Membership
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Built for families and professionals who value sincerity, discretion, and compatibility—whether searching within Pakistan or across international communities.
            </p>
            <div className="pt-2">
              <a
                href={LIFE_PARTNER_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] hover:bg-[#132f57] text-white text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>REGISTER YOUR PROFILE</span>
                <ArrowUpRight className="w-4 h-4 text-[#C9A44C]" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
            <ul className="space-y-3.5 text-sm text-slate-700 leading-relaxed">
              {MEMBERSHIP_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C9A44C] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Core Platform Features: Bride/Groom, Family, Matching, Privacy */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {PROFILE_INFO_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            return (
              <article
                key={sec.title}
                className="p-6 sm:p-7 bg-white border border-slate-200 rounded-xl space-y-4 hover:border-[#C9A44C]/55 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#0B1F3A] text-[#C9A44C] shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-lg font-bold text-[#0B1F3A]">{sec.title}</h3>
                </div>
                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {sec.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="text-[#C9A44C] font-bold" aria-hidden="true">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </section>

        {/* How It Works */}
        <section className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9f791e] mb-1.5">Respectful Process</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              How It Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="p-5 bg-white border border-slate-200 rounded-lg space-y-2">
                <span className="font-mono text-xs font-bold text-[#C9A44C] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="text-sm font-bold text-[#0B1F3A]">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden bg-white">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm font-bold text-[#0B1F3A]">{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C9A44C] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact & Final Registration Banner */}
        <section className="bg-[#0B1F3A] text-white rounded-xl p-6 sm:p-10 border border-[#C9A44C]/35 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Begin Your Search With Privacy &amp; Respect
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Create your confidential profile on the central WBC Portal. For general guidance or family inquiries, reach our support desk directly.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-slate-200">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#4ade80] hover:text-[#86efac] notranslate wbc-ltr-isolate"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href="mailto:wbcintlworld@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-[#e8d193] notranslate wbc-ltr-isolate"
              >
                <Mail className="w-3.5 h-3.5 text-[#C9A44C]" />
                <span>wbcintlworld@gmail.com</span>
              </a>
            </div>
          </div>

          <a
            href={LIFE_PARTNER_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>REGISTER YOUR PROFILE</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </section>
      </div>
    </div>
  );
}
