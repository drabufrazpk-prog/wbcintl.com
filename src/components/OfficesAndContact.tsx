import { ArrowRight, ArrowUpRight, ExternalLink, ImageIcon, Mail, MapPin, Phone } from 'lucide-react';
import { ASSETS, GLOBAL_OFFICES, SOCIAL_LINKS, portalLink } from '../data/wbcData';
import { type AdSlotId, buildAdPortalBookingUrl } from '../data/adSlotsData';
import { getActiveCloudFlyers, type CloudMediaItem } from '../data/adminMediaStore';
import { CountryFlag } from './CountryFlag';
import { RotatingFlyerCarousel } from './RotatingFlyerCarousel';
import { WHATSAPP_DISPLAY, WHATSAPP_URL, WhatsAppIcon } from './WhatsAppIcon';

const PORTAL_ACTION_LINKS = [
  { label: 'Membership Registration', href: () => portalLink('membership') },
  { label: 'Advertising Booking', href: () => portalLink('advertise') },
  { label: 'Live Virtual Exhibition', href: () => portalLink('exhibition') },
  { label: 'Global Marketplace', href: () => portalLink('marketplace') },
  { label: 'Events, Competitions & Conferences', href: () => portalLink('events') },
  { label: 'Jobs Portal & Employers', href: () => portalLink('jobs') },
  { label: 'Life Partner Portal', href: () => portalLink('life-partner') },
  { label: 'Student Innovation & Internship', href: () => portalLink('innovation-forum') },
];

interface OfficesAndContactProps {
  onBookSlot?: (slotId: AdSlotId) => void;
  cloudMedia?: CloudMediaItem[];
}

export function OfficesAndContact({ cloudMedia = [] }: OfficesAndContactProps) {

  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1b34] tracking-tight">
            Global Presence &amp; Contact
          </h2>
        </div>

        {/* All 6 Verified Regional Office Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {GLOBAL_OFFICES.map((office) => (
            <article
              key={office.id}
              className="p-6 rounded-lg border flex flex-col justify-between gap-4 bg-slate-50 text-slate-900 border-slate-200"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <CountryFlag code={office.countryCode} label={office.country} className="w-7 h-5 rounded-[2px]" />
                    <span className="font-bold text-base text-[#0a1b34]">
                      {office.country}
                    </span>
                  </div>
                  {office.isHeadOffice && (
                    <span className="text-[11px] font-mono font-semibold text-[#9f791e] text-right">
                      Global Operational Head Office
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-semibold text-[#9f791e]">
                  {office.isHeadOffice ? 'WBC International (Private) Limited' : office.officeTitle}
                </h3>
                {office.licenseNote && (
                  <p className="text-xs text-slate-500 mt-1 italic">{office.licenseNote}</p>
                )}

                <p className="text-sm mt-3 leading-relaxed flex items-start gap-2 text-slate-700">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#c59b38]" />
                  <span>{office.address}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 text-xs space-y-1.5 text-slate-600">
                {(office.phone || office.whatsapp) && (
                  <div className="flex items-center gap-2 font-mono tabular-nums">
                    {office.whatsapp ? (
                      <>
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <a
                          href={`https://wa.me/${office.whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#128c45] hover:underline notranslate wbc-ltr-isolate"
                        >
                          WhatsApp: {office.whatsapp}
                        </a>
                      </>
                    ) : (
                      <>
                        <Phone className="w-3.5 h-3.5 text-[#c59b38] shrink-0" />
                        <span className="notranslate wbc-ltr-isolate">{office.phone}</span>
                      </>
                    )}
                  </div>
                )}
                {office.emails.map((em) => (
                  <div key={em} className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#c59b38] shrink-0" />
                    <a
                      href={`mailto:${em}`}
                      className="hover:underline text-[#0a1b34] notranslate wbc-ltr-isolate"
                    >
                      {em}
                    </a>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Double Size TO LET Flyer Slot (50+ Rotating Flyers · 10-Sec Auto Rotation) */}
        <article className="mb-10 bg-[#050f1e] text-white rounded-lg border border-[#1c3b67] p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#ebd189] whitespace-nowrap">
              <ImageIcon className="w-4 h-4 shrink-0" />
              <span>Double Size Flyer Slot · 10-Sec Rotation</span>
            </span>
            <span className="font-mono tabular-nums text-white font-semibold whitespace-nowrap">
              $200 / £200 / €200 · PKR 50,000 / 30 Days
            </span>
          </div>

          <RotatingFlyerCarousel
            items={getActiveCloudFlyers(cloudMedia, 'flyer-double')}
            fallbackTitle="Double Size Flyer & Featured Poster Space"
            fallbackSubtitle="Reserve this full-width double size banner (2× standard flyer size) — supports 50+ rotating flyers changing automatically every 10 seconds."
            aspectClass="aspect-[21/9]"
            large
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
              <span className="font-mono font-bold text-[#ebd189] tabular-nums">
                Intl: $200 / £200 / €200 / 30 Days
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-bold text-white tabular-nums">
                Pakistan: PKR 50,000 / 30 Days
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={buildAdPortalBookingUrl({ slot: 'flyer-double' })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Book Double Flyer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={buildAdPortalBookingUrl({ slot: 'flyer-double' })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/25 hover:border-[#ebd189] text-white hover:text-[#ebd189] text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Open Booking Portal</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </article>

        {/* Compact Map + Official QR Code Side-by-Side Strip + Contact Inquiry Form */}
        <div className="space-y-8">
          <div className="w-full border border-slate-200 rounded-lg bg-slate-50 p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Left: Clean Mini Islamabad Map (no overlaid label, same size as QR) */}
            <a
              href="https://maps.google.com/?q=Liberty+Arcade+Avenue+3+Sector+G+Bahria+Enclave+Islamabad+Pakistan"
              target="_blank"
              rel="noopener noreferrer"
              title="Open Islamabad Office in Google Maps"
              className="w-24 h-24 rounded-md overflow-hidden border border-slate-200 bg-slate-100 shrink-0 block"
            >
              <iframe
                title="Bahria Enclave, Islamabad Map"
                src="https://maps.google.com/maps?q=Liberty%20Arcade%20Bahria%20Enclave%20Sector%20G%20Islamabad%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0 w-full h-full pointer-events-none"
              />
            </a>

            {/* Middle: Official QR & Quick Access Text */}
            <div className="flex-1 min-w-0 text-center text-xs sm:text-sm text-slate-600 leading-snug space-y-1 px-2">
              <div className="font-bold text-[#0a1b34]">Scan Official WBC QR Code</div>
              <div className="text-xs break-words">
                Quick access to www.wbcintl.com &amp; www.wbcportal.com
              </div>
              <a
                href="https://maps.google.com/?q=Liberty+Arcade+Avenue+3+Sector+G+Bahria+Enclave+Islamabad+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9f791e] hover:text-[#0a1b34]"
              >
                <span>Open Google Maps Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Right: Official WBC QR Code */}
            <img
              src={ASSETS.qr}
              alt="WBC International Official QR Code"
              referrerPolicy="no-referrer"
              className="w-24 h-24 object-contain bg-white p-1.5 border border-slate-200 rounded-md shrink-0"
            />
          </div>

          {/* Official Portal Registration & Inquiry Hub (No Forms on wbcintl.com) */}
          <div className="border border-[#c59b38]/40 rounded-lg p-6 sm:p-8 bg-slate-50 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#9f791e] tracking-wide uppercase">
                Central Portal · www.wbcportal.com
              </p>
              <h3 className="text-2xl font-bold text-[#0a1b34]">
                All Registrations, Bookings &amp; Applications via WBC Portal
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
                To keep every application, payment, booking, and member record in one secure place, all forms are hosted directly on <strong>www.wbcportal.com</strong>. Choose any program below to apply, register, or submit your request on the official portal.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PORTAL_ACTION_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 px-4 py-3 bg-white hover:bg-[#0a1b34] border border-slate-200 hover:border-[#0a1b34] rounded-md text-xs sm:text-sm font-semibold text-[#0a1b34] hover:text-white transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#9f791e] group-hover:text-[#fccd6f] shrink-0" />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={portalLink('membership')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] text-sm font-bold rounded-md transition-colors shadow-sm"
              >
                <span>Open www.wbcportal.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="mailto:wbcintlworld@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-3 border border-slate-300 bg-white hover:border-[#c59b38] text-[#0a1b34] text-sm font-semibold rounded-md transition-colors"
              >
                <Mail className="w-4 h-4 text-[#9f791e]" />
                <span>wbcintlworld@gmail.com</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold rounded-md transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp {WHATSAPP_DISPLAY}</span>
              </a>
            </div>

            {/* Social Media Links row */}
            <div className="pt-5 mt-5 border-t border-slate-200">
              <div className="text-xs font-semibold text-slate-600 mb-2.5">Official Channels</div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.name === 'WhatsApp' ? WHATSAPP_URL : s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1.5 font-medium underline underline-offset-4 ${
                      s.name === 'WhatsApp'
                        ? 'text-[#128c45] font-semibold hover:text-[#0f7438]'
                        : 'text-[#0a1b34] hover:text-[#9f791e]'
                    }`}
                  >
                    {s.name === 'WhatsApp' && <WhatsAppIcon className="w-4 h-4 shrink-0" />}
                    <span>{s.name === 'WhatsApp' ? `WhatsApp (${WHATSAPP_DISPLAY})` : s.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
