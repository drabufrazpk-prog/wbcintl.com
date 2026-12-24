import { ArrowUpRight, Building2, Globe2, Lock } from 'lucide-react';
import directoryBanner from '../assets/images/world_business_directory_1797906367224.jpg';
import { portalLink } from '../data/wbcData';

export function WorldBusinessDirectorySection() {
  const directoryUrl = portalLink('directory');
  const membershipUrl = portalLink('membership');

  return (
    <section
      id="business-directory"
      aria-label="WBC International World Business Directory (Members Only)"
      className="bg-[#050f1e] text-white py-16 lg:py-20 border-y border-white/10"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: High-Resolution Editorial Banner Linked Directly to www.wbcportal.com */}
          <div className="lg:col-span-7">
            <a
              href={directoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative rounded-lg overflow-hidden border border-[#c59b38]/40 hover:border-[#ebd189] transition-colors bg-[#0a1b34]"
            >
              <div className="aspect-video w-full overflow-hidden">
                <img
                  src={directoryBanner}
                  alt="WBC International World Business Directory — Exclusive Members-Only Global Network"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-[#0a1b34]/95 border-t border-white/10 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#ebd189]">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>Only for Verified Members</span>
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-slate-200 group-hover:text-[#ebd189] transition-colors">
                  <span>Open on www.wbcportal.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          </div>

          {/* Right: Editorial Details & Portal Access CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ebd189] tracking-wide mb-2">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Only for Members · www.wbcportal.com</span>
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-white">
                WBC International World Business Directory
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                Access our private global directory of verified companies, corporate executives, exporters, importers, investors, and accredited service providers. Entry and company listings are available <strong>exclusively for WBC International members</strong> on <strong>www.wbcportal.com</strong>.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-200">
              <div className="flex items-start gap-3">
                <Lock className="w-4 h-4 text-[#c59b38] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Members-Only Access:</strong> Secure login required on www.wbcportal.com to browse verified contacts.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Globe2 className="w-4 h-4 text-[#c59b38] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">100 Target Countries &amp; 1,000 Major Business Cities:</strong> Filter businesses by country, city, trade sector, and partnership category.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="w-4 h-4 text-[#c59b38] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-white">Global Business Listing:</strong> Showcase your company profile directly to international buyers and investors.
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={directoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Open World Business Directory</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={membershipUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3 border border-white/25 hover:border-[#ebd189] text-white hover:text-[#ebd189] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Become a Member</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
