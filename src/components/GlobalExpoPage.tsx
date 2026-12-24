import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  Globe2,
  Search,
  X,
} from 'lucide-react';
import { portalLink } from '../data/wbcData';
import { EVENT_REGIONS_LABEL, EXPO_SECTORS, HOST_REGIONS } from '../data/eventsData';
import {
  GLOBAL_REGIONS,
  TOTAL_COUNTRIES,
  type GlobalRegion,
} from '../data/globalNetwork';
import expoImg from '../assets/images/wbc_international_expo_1797959558361.jpg';
import { GlobalExpoCategoriesSection } from './GlobalExpoCategoriesSection';
import { CountryCitySelect } from './CountryCitySelect';
import { CountryFlag } from './CountryFlag';
import { WHATSAPP_URL, WhatsAppIcon } from './WhatsAppIcon';
import type { PageRoute } from '../data/programPagesData';
import { VipEligibilityBanner } from './VipEligibilityBanner';

interface GlobalExpoPageProps {
  onBack: () => void;
  onOpenLeadership?: () => void;
  onNavigate?: (page: PageRoute) => void;
}

export function GlobalExpoPage({ onBack, onOpenLeadership, onNavigate }: GlobalExpoPageProps) {
  const [regType, setRegType] = useState<'exhibitor' | 'visitor' | 'delegation'>('exhibitor');
  const [regCountry, setRegCountry] = useState('Pakistan');
  const [regUsState, setRegUsState] = useState('');
  const [regCity, setRegCity] = useState('Islamabad');

  const [regionFilter, setRegionFilter] = useState<'All' | GlobalRegion>('All');
  const [countrySearch, setCountrySearch] = useState('');

  const expoBookingUrl = portalLink('events', {
    event: 'wbc-international-expo',
    type: regType,
    ...(regCountry ? { country: regCountry } : {}),
    ...(regCountry === 'United States' && regUsState ? { state: regUsState } : {}),
    ...(regCity ? { city: regCity } : {}),
  });

  const filteredRegions = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    return HOST_REGIONS.filter((g) => regionFilter === 'All' || g.region === regionFilter)
      .map((g) => ({
        ...g,
        countries: g.countries.filter((c) => {
          if (!q) return true;
          return (
            c.name.toLowerCase().includes(q) ||
            c.cities.some((city) => city.toLowerCase().includes(q))
          );
        }),
      }))
      .filter((g) => g.countries.length > 0);
  }, [regionFilter, countrySearch]);

  const matchedCountryCount = useMemo(
    () => filteredRegions.reduce((acc, g) => acc + g.countries.length, 0),
    [filteredRegions],
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Dark Navy Corporate Hero */}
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
            {onOpenLeadership && (
              <a
                href="/events"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLeadership();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-[#ebd189] underline underline-offset-4"
              >
                <span>Events, Competitions, Conferences &amp; Leadership Seminar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <p className="text-xs font-semibold text-[#ebd189] tracking-wide mb-3">
            {EVENT_REGIONS_LABEL} · 100 Target Countries · 1,000 Major Business Cities · Under Process
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight max-w-4xl">
            WBC International – Global Expo
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            International physical trade exhibition uniting manufacturers, exporters, importers, buyers, delegations, and investors across <strong>50 Global Industry Exhibition Categories</strong> in <strong>100 target countries</strong> and <strong>1,000 major business cities</strong>. Exact venues and dates are currently <strong>Under Process (Dates Not Announced)</strong>. All stall bookings and registrations are processed exclusively on <strong>www.wbcportal.com</strong>.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={expoBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-sm font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <span>Book Expo Stall on WBC Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#expo-50-categories"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <Building2 className="w-4 h-4 text-[#ebd189]" />
              <span>50 Expo Categories</span>
            </a>
            <a
              href="#expo-host-countries"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <Globe2 className="w-4 h-4 text-[#ebd189]" />
              <span>{TOTAL_COUNTRIES} Countries &amp; Venues</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-[#25D366]/50 text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <VipEligibilityBanner
          programLabel="Global Expo Referral & Partner Earnings"
          description="Exhibitors, delegation leaders, Coordinators, Ambassadors, Service Providers, and partners who want to participate in WBC Referral Commissions and other income-generating programs through Global Expo must hold an active Presidential VIP Membership."
          urduSummary="گلوبل ایکسپو کے ذریعے ریفرل سسٹم اور دیگر آمدنی والے پروگراموں میں شامل ہونے کے لیے فعال پریزیڈینشل وی آئی پی ممبرشپ حاصل کرنا لازمی ہے۔"
          onNavigate={onNavigate}
        />

        {/* Global Expo Overview Card */}
        <article className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto bg-[#071529] lg:order-2">
              <img
                src={expoImg}
                alt="WBC International Global Expo modern exhibition hall"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 lg:order-1">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#9f791e]">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 shrink-0" />
                    <span>Physical Global Trade Exhibition</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                    <CalendarClock className="w-3.5 h-3.5 shrink-0" />
                    <span>Under Process — Date Not Announced</span>
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] leading-tight">
                  Exhibit • Connect • Innovate • Trade • Invest
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Showcase your products, industrial machinery, innovations, and services across <strong>50 Global Industry Exhibition Categories</strong> — from Health, Food, Beauty, Textile, Machinery &amp; Robotics to AI, Aerospace, Marine, Renewable Energy, FinTech, Visa &amp; Immigration, Audit/Tax/Law Firms, and Logistics.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {EXPO_SECTORS.map((sector) => {
                    const SectorIcon = sector.icon;
                    return (
                      <div
                        key={sector.title}
                        className="p-3 rounded-lg border border-slate-200 bg-slate-50 space-y-1"
                      >
                        <div className="flex items-center gap-2 text-[#0B1F3A] font-bold text-xs sm:text-sm">
                          <SectorIcon className="w-4 h-4 text-[#9f791e] shrink-0" />
                          <span>{sector.title}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">{sector.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <a
                  href={expoBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Reserve Expo Stall on Portal</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Country-Wise Exhibitor, Visitor & Delegation Registration Selector */}
        <section className="bg-white border border-[#C9A44C]/40 rounded-xl p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#9f791e] tracking-wide">
                Physical Expo Venue &amp; Registration Selector
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                Country-Wise Exhibitor, Visitor &amp; Delegation Registration
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Select your role, country, and preferred exhibition venue city from the Master Database ({TOTAL_COUNTRIES} countries · 1,000 cities).
              </p>
            </div>
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
              {(
                [
                  { id: 'exhibitor', label: 'Exhibitor' },
                  { id: 'visitor', label: 'Visitor' },
                  { id: 'delegation', label: 'Business Delegation' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRegType(opt.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                    regType === opt.id
                      ? 'bg-[#0B1F3A] text-[#ebd189]'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <CountryCitySelect
            country={regCountry}
            city={regCity}
            usState={regUsState}
            onCountryChange={setRegCountry}
            onCityChange={setRegCity}
            onUsStateChange={setRegUsState}
            countryLabel="Exhibitor / Venue Country"
            cityLabel="Exhibition Venue City"
            idPrefix="physical-expo-reg"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="text-xs text-slate-600">
              Selected:{' '}
              <strong className="text-[#0B1F3A] capitalize">{regType}</strong>
              {regCountry ? ` · ${regCountry}` : ''}
              {regCountry === 'United States' && regUsState ? ` (${regUsState})` : ''}
              {regCity ? ` · ${regCity}` : ''}
            </div>
            <a
              href={expoBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] hover:bg-[#132d52] text-white text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <span>
                Register {regType === 'delegation' ? 'Delegation' : regType === 'visitor' ? 'Visitor' : 'Exhibitor'} on Portal
              </span>
              <ArrowUpRight className="w-4 h-4 text-[#ebd189]" />
            </a>
          </div>
        </section>

        {/* Full 50 Global Industry Exhibition Categories Directory */}
        <GlobalExpoCategoriesSection variant="page" />

        {/* Country-Wise Exhibition Listings (All 100 Master Database Countries) */}
        <section
          id="expo-host-countries"
          className="scroll-mt-24 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold text-[#9f791e] tracking-wide">
                Upcoming Physical Expo Locations · Master Database
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
                Country-Wise Exhibition Listings ({TOTAL_COUNTRIES} Countries)
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Filter all {TOTAL_COUNTRIES} target countries and 1,000 major business cities to register exhibitor interest, venue city preferences, or delegation participation on <strong>www.wbcportal.com</strong>.
              </p>
            </div>
            <div className="flex items-center gap-2 w-full lg:w-80">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Filter by country or venue city..."
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm border border-slate-300 rounded-md focus:border-[#C9A44C] focus:outline-none"
                />
              </div>
              {(countrySearch || regionFilter !== 'All') && (
                <button
                  type="button"
                  onClick={() => {
                    setCountrySearch('');
                    setRegionFilter('All');
                  }}
                  className="p-2 border border-slate-300 rounded-md text-slate-600 hover:text-[#0B1F3A] cursor-pointer"
                  aria-label="Clear expo location filters"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {GLOBAL_REGIONS.map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setRegionFilter(reg)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                  regionFilter === reg
                    ? 'bg-[#C9A44C] text-[#0B1F3A]'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {reg}
              </button>
            ))}
            <span className="ml-auto text-xs font-mono text-slate-500 tabular-nums">
              {matchedCountryCount} / {TOTAL_COUNTRIES} countries
            </span>
          </div>

          <div className="space-y-8">
            {filteredRegions.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500 border border-dashed border-slate-300 rounded-lg">
                No matching countries or venue cities found.
              </div>
            ) : (
              filteredRegions.map((group) => (
                <div key={group.region} className="space-y-3">
                  <h3 className="text-base font-bold text-[#0B1F3A] pb-2 border-b border-slate-200 flex items-center gap-2">
                    <Globe2 className="w-4 h-4 text-[#9f791e]" />
                    <span>
                      {group.region} ({group.countries.length})
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
                    {group.countries.map((country) => (
                      <a
                        key={country.code}
                        href={portalLink('events', {
                          event: 'wbc-international-expo',
                          type: regType,
                          country: country.name,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group p-4 rounded-lg border border-slate-200 bg-slate-50 hover:bg-white hover:border-[#C9A44C] transition-colors flex flex-col justify-between gap-2.5"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <CountryFlag
                              code={country.code}
                              label={country.name}
                              className="w-5 h-3.5 rounded-[2px] shrink-0"
                            />
                            <span className="text-sm font-bold text-[#0B1F3A] group-hover:text-[#9f791e] truncate">
                              {country.name}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-600 line-clamp-2">
                            {country.cities.slice(0, 4).join(' · ')}
                            {country.cities.length > 4 ? ` +${country.cities.length - 4} more` : ''}
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {country.cities.length} Business Cities · Under Process
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#9f791e]">
                          <span>Book on Portal</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Bottom Portal Booking Bar */}
        <section className="bg-[#0B1F3A] text-white rounded-xl p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-white">Ready to Exhibit at WBC Global Expo?</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Submit your exhibitor booking, visitor pass, delegation interest, or sponsor inquiry securely on <strong>www.wbcportal.com</strong>.
            </p>
          </div>
          <a
            href={expoBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-sm font-bold rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book Expo via Portal</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </section>
      </div>
    </div>
  );
}
