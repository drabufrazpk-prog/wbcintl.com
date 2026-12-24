import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  Globe2,
  Mail,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { WHATSAPP_DISPLAY, WHATSAPP_URL, WhatsAppIcon } from './WhatsAppIcon';
import { EMPLOYERS_PORTAL_URL, JOBS_PORTAL_URL } from './GlobalPlatformsSection';
import globalJobsImg from '../assets/images/wbc_global_jobs_1797946766863.jpg';

interface GlobalJobsPageProps {
  onBack: () => void;
}

const JOB_SEEKER_BENEFITS = [
  'Create a verified professional profile visible to employers in Pakistan and overseas.',
  'Browse curated vacancies across corporate, technical, executive, and entry-level roles.',
  'Apply directly through the centralized WBC Portal without repeated document uploads.',
  'Access career networking connections spanning 100 target countries and 1,000 major business cities.',
  'Connect with internship-to-employment pathways for graduates and emerging professionals.',
  'Maintain control over your CV visibility and contact preferences.',
];

const EMPLOYER_BENEFITS = [
  'Post vacancies and reach skilled candidates in Pakistan, Gulf, Europe, UK, North America, and Asia.',
  'Filter applicants by industry, qualification, experience level, and country availability.',
  'Build a trusted corporate employer profile linked with the WBC International business network.',
  'Shortlist talent faster through structured online submissions on www.wbcportal.com.',
  'Connect with recruitment partners and regional coordinators across major business cities.',
  'Support both local office hiring and international remote or relocation recruitment.',
];

const JOB_CATEGORIES = [
  { title: 'Information Technology & Software', detail: 'Developers, cybersecurity, AI, cloud, QA, and digital systems.' },
  { title: 'Business, Sales & Marketing', detail: 'Business development, digital marketing, export sales, and account management.' },
  { title: 'Finance, Accounting & Audit', detail: 'Financial analysts, chartered accountants, taxation, and banking professionals.' },
  { title: 'Engineering & Construction', detail: 'Civil, electrical, mechanical, architectural, and project engineering roles.' },
  { title: 'Healthcare & Pharmaceuticals', detail: 'Doctors, nurses, clinical specialists, lab technicians, and medical sales.' },
  { title: 'Education & Corporate Training', detail: 'Lecturers, STEM educators, academic coordinators, and vocational trainers.' },
  { title: 'Logistics, Trade & Supply Chain', detail: 'Freight forwarding, import/export operations, procurement, and warehousing.' },
  { title: 'Hospitality, Travel & Tourism', detail: 'Hotel operations, culinary teams, travel consultants, and event management.' },
  { title: 'Manufacturing & Industrial', detail: 'Plant management, textiles, surgical instruments, QA/QC, and production.' },
  { title: 'Legal, HR & Administration', detail: 'Corporate lawyers, compliance officers, recruiters, and executive assistants.' },
];

const INTERNATIONAL_REGIONS = [
  { region: 'Pakistan', focus: 'Islamabad, Lahore, Karachi, Faisalabad, Sialkot, Peshawar, and nationwide hubs.' },
  { region: 'Middle East & Gulf', focus: 'UAE, Saudi Arabia, Qatar, Oman, Kuwait, and Bahrain employers.' },
  { region: 'Europe & United Kingdom', focus: 'Skilled engineering, IT, healthcare, and hospitality opportunities.' },
  { region: 'North America', focus: 'Corporate, technology, finance, and remote global contractor positions.' },
  { region: 'Asia Pacific', focus: 'Malaysia, Singapore, Japan, South Korea, and regional trade corridors.' },
  { region: 'Africa & Emerging Markets', focus: 'Infrastructure, energy, trade representation, and business development roles.' },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Choose Your Account Track', detail: 'Select Job Seeker Registration or Employer Registration on www.wbcportal.com.' },
  { step: '02', title: 'Complete Your Profile', detail: 'Job seekers add skills, education, and CVs; employers add company details and open roles.' },
  { step: '03', title: 'Search, Shortlist & Connect', detail: 'Explore matching vacancies or qualified candidates across Pakistan and global markets.' },
  { step: '04', title: 'Interview & Move Forward', detail: 'Coordinate interviews and hiring terms directly with verified employers and candidates.' },
];

const FAQS = [
  {
    q: 'Where do I register as a job seeker or employer?',
    a: 'All accounts, CV uploads, job postings, and candidate dashboards are hosted exclusively on the central WBC Portal: https://www.wbcportal.com/jobs for job seekers and https://www.wbcportal.com/employers for employers.',
  },
  {
    q: 'Are opportunities available only in Pakistan or internationally too?',
    a: 'WBC Global Jobs covers both domestic opportunities across Pakistan and international openings connecting professionals with companies in the Gulf, Europe, UK, North America, Asia Pacific, and Africa.',
  },
  {
    q: 'Does WBC International guarantee employment or visas?',
    a: 'No. WBC International provides a networking and career-matching platform connecting candidates with employers. Hiring decisions, contracts, work permits, and visa requirements are handled strictly between the employer, candidate, and relevant authorities.',
  },
  {
    q: 'Can companies hire remotely as well as for onsite roles?',
    a: 'Yes. Employers can list onsite, hybrid, and remote positions across IT, digital marketing, finance, customer operations, consulting, and international trade.',
  },
];

export function GlobalJobsPage({ onBack }: GlobalJobsPageProps) {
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
                <Briefcase className="w-4 h-4 shrink-0" />
                <span>Find Jobs · Hire Talent · Build Careers</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight text-white">
                WBC Global Jobs &amp; Careers
              </h1>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                Discover global employment opportunities and connect with employers through WBC Global Jobs. Whether you are a professional building an international career or an organization hiring dependable talent in Pakistan and worldwide, all registrations and applications run centrally on <strong>www.wbcportal.com</strong>.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <a
                  href={JOBS_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  <span>JOB SEEKER REGISTRATION</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={EMPLOYERS_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  <span>EMPLOYER REGISTRATION</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C9A44C] shrink-0" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[#C9A44C]/35 bg-[#071529] shadow-xl">
                {!imgFailed ? (
                  <img
                    src={globalJobsImg}
                    alt="International business and recruitment team collaborating at WBC Global Jobs"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Briefcase className="w-16 h-16 text-[#C9A44C]/70" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-16">
        {/* Benefits for Job Seekers & Employers */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-xl flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-[#0B1F3A]">
                <Users className="w-5 h-5 text-[#C9A44C] shrink-0" />
                <h2 className="text-xl sm:text-2xl font-bold">Benefits for Job Seekers</h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {JOB_SEEKER_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A44C] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={JOBS_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0B1F3A] hover:bg-[#132f57] text-white text-xs sm:text-sm font-semibold rounded-md transition-colors self-start whitespace-nowrap"
            >
              <span>JOB SEEKER REGISTRATION</span>
              <ArrowUpRight className="w-4 h-4 text-[#C9A44C]" />
            </a>
          </div>

          <div className="p-6 sm:p-8 bg-[#0B1F3A] text-white border border-[#C9A44C]/30 rounded-xl flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-[#C9A44C] shrink-0" />
                <h2 className="text-xl sm:text-2xl font-bold text-white">Benefits for Employers</h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-200 leading-relaxed">
                {EMPLOYER_BENEFITS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#C9A44C] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={EMPLOYERS_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs sm:text-sm font-bold rounded-md transition-colors self-start whitespace-nowrap"
            >
              <span>EMPLOYER REGISTRATION</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Job Categories */}
        <section className="space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9f791e] mb-1.5">Career Tracks</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Major Job Categories
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {JOB_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="p-5 bg-white border border-slate-200 rounded-lg space-y-1.5 hover:border-[#C9A44C]/60 transition-colors"
              >
                <h3 className="text-sm font-bold text-[#0B1F3A] leading-snug">{cat.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{cat.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* International Employment Opportunities */}
        <section className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#9f791e] mb-1.5">
                <Globe2 className="w-4 h-4" />
                <span>Cross-Border Talent Network</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                International Employment Opportunities
              </h2>
            </div>
            <span className="text-xs text-slate-500">100 Target Countries · 1,000 Major Business Cities</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INTERNATIONAL_REGIONS.map((item) => (
              <div key={item.region} className="p-5 bg-white border border-slate-200 rounded-lg space-y-1.5">
                <h3 className="text-sm font-bold text-[#0B1F3A]">{item.region}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.focus}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works & Online Registration Information */}
        <section className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-semibold text-[#9f791e]">Online Registration Information</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Simple, Centralized Onboarding
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                This page on <strong>www.wbcintl.com</strong> serves as the official introduction to WBC Global Jobs. All candidate profiles, CV submissions, employer accounts, and recruitment dashboards are managed securely on <strong>www.wbcportal.com</strong>.
              </p>
              <div className="flex items-start gap-2.5 pt-2 text-xs text-slate-600">
                <ShieldCheck className="w-4 h-4 text-[#C9A44C] shrink-0 mt-0.5" />
                <span>Job seekers and employers are encouraged to verify offer letters, company credentials, and employment contracts independently before proceeding.</span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
              Ready to Begin Your Global Career Journey?
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Need assistance with recruitment listings or portal registration? Contact the WBC International desk or proceed directly to the portal.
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

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={JOBS_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <span>JOB SEEKER REGISTRATION</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={EMPLOYERS_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/25 hover:border-[#C9A44C] text-white text-xs font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <span>EMPLOYER REGISTRATION</span>
              <ArrowUpRight className="w-4 h-4 text-[#C9A44C]" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
