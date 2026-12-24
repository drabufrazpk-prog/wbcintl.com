import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  FileDown,
  Globe2,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  Video,
} from 'lucide-react';

import { LVE_IMAGES } from '../data/liveExhibitionData';
import { portalLink } from '../data/wbcData';
import { extractYouTubeId } from '../data/adSlotsData';
import { CountryFlag } from './CountryFlag';
import type { ExhibitorRecord } from '../data/liveExhibitionStore';

interface ExhibitorStallPageProps {
  exhibitor: ExhibitorRecord;
  onBack: () => void;
}

export function ExhibitorStallPage({ exhibitor, onBack }: ExhibitorStallPageProps) {
  const ytId = exhibitor.videoUrl ? extractYouTubeId(exhibitor.videoUrl) : null;
  const memberPortalUrl = portalLink('membership', { exhibitor: exhibitor.slug });
  const passPortalUrl = portalLink('exhibition', {
    package: 'vip-delegate',
    exhibitor: exhibitor.slug,
  });
  const portalAccessUrl = portalLink('exhibition', { exhibitor: exhibitor.slug });

  const scrollToAccessGate = () => {
    const el = document.getElementById('exhibitor-contact-gate');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Stall Header Banner */}
      <section className="relative bg-black text-white border-b border-white/10 overflow-hidden">
        <img
          src={exhibitor.bannerUrl || LVE_IMAGES.companyBoothDemo}
          alt={`${exhibitor.companyName} virtual exhibition booth`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/85 to-black/65"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#ebd189] hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Live Virtual Exhibition</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-5">
              {exhibitor.logoUrl ? (
                <img
                  src={exhibitor.logoUrl}
                  alt={`${exhibitor.companyName} logo`}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-lg bg-white p-2 object-contain border border-white/20 shrink-0"
                />
              ) : (
                <div className="w-20 h-20 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                  <Building2 className="w-8 h-8 text-[#ebd189]" />
                </div>
              )}

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#ebd189] font-semibold">
                  <span>{exhibitor.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5 text-slate-200">
                    <CountryFlag code={exhibitor.countryCode} label={exhibitor.country} className="w-5 h-3.5 rounded-[2px]" />
                    <span>
                      {exhibitor.city}, {exhibitor.country}
                    </span>
                  </span>
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  {exhibitor.companyName}
                </h1>
                {exhibitor.representative && (
                  <p className="text-xs text-slate-300">
                    Representative: {exhibitor.representative}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={scrollToAccessGate}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-black text-xs font-bold rounded-md whitespace-nowrap cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Unlock Company Contact (Members / Paid)</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Company Profile, Products, Media & Catalogues */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Company Introduction</h2>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {exhibitor.description}
            </p>
            {exhibitor.address && (
              <div className="pt-3 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-600">
                <MapPin className="w-4 h-4 text-[#9f791e] shrink-0 mt-0.5" />
                <span>{exhibitor.address}</span>
              </div>
            )}
            {exhibitor.socialLinks && (
              <div className="text-xs text-slate-600">
                <strong className="text-[#0B1F3A]">Social Media:</strong> {exhibitor.socialLinks}
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Products &amp; Services Showcase</h2>
            {exhibitor.productsSummary && (
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {exhibitor.productsSummary}
              </p>
            )}
            {exhibitor.productImages && exhibitor.productImages.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {exhibitor.productImages.map((imgUrl, idx) => (
                  <div
                    key={imgUrl}
                    className="aspect-[16/10] rounded-lg overflow-hidden border border-slate-200 bg-slate-100"
                  >
                    <img
                      src={imgUrl}
                      alt={`${exhibitor.companyName} product ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="aspect-[16/9] rounded-lg overflow-hidden border border-slate-200">
                <img
                  src={LVE_IMAGES.companyBoothDemo}
                  alt={`${exhibitor.companyName} exhibition booth`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {(exhibitor.videoUrl || exhibitor.catalogueUrl) && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#0B1F3A]">Company Media &amp; Catalogue</h2>
              {ytId ? (
                <div className="aspect-video rounded-lg overflow-hidden bg-black">
                  <iframe
                    title={`${exhibitor.companyName} presentation video`}
                    src={`https://www.youtube.com/embed/${ytId}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              ) : exhibitor.videoUrl ? (
                <a
                  href={exhibitor.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold rounded-md"
                >
                  <Video className="w-4 h-4 text-[#ebd189]" />
                  <span>Watch Company / Product Video</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : null}

              {exhibitor.catalogueUrl && (
                <a
                  href={exhibitor.catalogueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#C9A44C] bg-[#fffaf0] text-[#0B1F3A] text-xs font-bold rounded-md hover:bg-[#fef3c7]"
                >
                  <FileDown className="w-4 h-4 text-[#9f791e]" />
                  <span>Download Product Catalogue (PDF)</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Right: Member / Paid Fee Contact Access Gate */}
        <div
          id="exhibitor-contact-gate"
          className="lg:col-span-5 bg-black text-white border border-[#C9A44C]/50 rounded-xl p-6 sm:p-7 space-y-5 lg:sticky lg:top-24 scroll-mt-24"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#C9A44C]/15 border border-[#C9A44C]/50 flex items-center justify-center shrink-0">
              <Lock className="w-5 h-5 text-[#ebd189]" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#ebd189] uppercase tracking-wide">
                Verified Trade Access · 100 Target Countries &amp; 1,000 Major Business Cities
              </p>
              <h2 className="text-lg font-bold text-white leading-snug">
                Direct Company Contact (Members &amp; Paid Pass Only)
              </h2>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            To protect exhibitors across <strong>100 Target Countries &amp; 1,000 Major Business Cities</strong> from spam and unverified messages, direct contact with <strong>{exhibitor.companyName}</strong> is exclusively unlocked for <strong>Active WBC Members</strong> or <strong>Paid B2B Contact / VIP Pass holders</strong>.
          </p>

          {/* Locked Contact Preview */}
          <div className="rounded-lg bg-[#111111] border border-white/10 p-4 space-y-2.5 text-xs text-neutral-300">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C9A44C]" />
                <span>Direct Email &amp; WhatsApp</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#ebd189]">
                <Lock className="w-3 h-3" />
                <span>Locked</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <Globe2 className="w-3.5 h-3.5 text-[#C9A44C]" />
                <span>Official Website &amp; Social Links</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#ebd189]">
                <Lock className="w-3 h-3" />
                <span>Locked</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C9A44C]" />
                <span>Enquiry, Quotation &amp; B2B Meeting</span>
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#ebd189]">
                <Lock className="w-3 h-3" />
                <span>Locked</span>
              </span>
            </div>
          </div>

          <ul className="space-y-2 text-xs text-neutral-200">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A44C] shrink-0 mt-0.5" />
              <span><strong>Active WBC Members:</strong> Full direct contact included + 20% off virtual stalls</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A44C] shrink-0 mt-0.5" />
              <span><strong>Non-Members:</strong> Unlock via Paid B2B Contact / VIP Pass (<strong>$49 / €45 / £39 / PKR 13,500</strong>)</span>
            </li>
          </ul>

          <div className="space-y-2.5 pt-2">
            <a
              href={memberPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#C9A44C] hover:bg-[#d9b65c] text-black text-xs sm:text-sm font-bold rounded-md transition-colors"
            >
              <span>Become a WBC Member</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href={passPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold rounded-md transition-colors"
            >
              <span>Pay Contact / VIP Pass Fee ($49)</span>
              <ArrowUpRight className="w-4 h-4 text-[#ebd189]" />
            </a>
          </div>

          <div className="pt-4 border-t border-white/15 text-center space-y-1">
            <p className="text-[11px] text-neutral-400">Already an active WBC Member or Paid Pass holder?</p>
            <a
              href={portalAccessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ebd189] hover:text-white"
            >
              <span>Open Verified Contact on www.wbcportal.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
