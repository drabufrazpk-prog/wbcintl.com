import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CalendarClock,
  CheckCircle2,
  Globe2,
  Mic2,
  Search,
  X,
} from 'lucide-react';
import { portalLink } from '../data/wbcData';
import {
  CONFERENCE_SEMINAR_TRACKS,
  EVENT_REGIONS_LABEL,
  HOST_REGIONS,
  LEADERSHIP_CATEGORIES,
  LEADERSHIP_PARTICIPATION_OPTIONS,
} from '../data/eventsData';
import {
  GLOBAL_REGIONS,
  TOTAL_COUNTRIES,
  type GlobalRegion,
} from '../data/globalNetwork';
import conferenceImg from '../assets/images/wbc_leadership_conference_1797959560059.jpg';
import expoImg from '../assets/images/wbc_international_expo_1797959558361.jpg';
import { CountryCitySelect } from './CountryCitySelect';
import { CountryFlag } from './CountryFlag';
import { WHATSAPP_URL, WhatsAppIcon } from './WhatsAppIcon';
import type { PageRoute } from '../data/programPagesData';
import { VipEligibilityBanner } from './VipEligibilityBanner';

interface EventsPageProps {
  onBack: () => void;
  onOpenGlobalExpo?: () => void;
  onNavigate?: (page: PageRoute) => void;
}

export function EventsPage({ onBack, onOpenGlobalExpo, onNavigate }: EventsPageProps) {
  const [regType, setRegType] = useState<'delegate' | 'nominee' | 'speaker' | 'delegation' | 'sponsor'>('delegate');
  const [regCountry, setRegCountry] = useState('Pakistan');
  const [regUsState, setRegUsState] = useState('');
  const [regCity, setRegCity] = useState('Islamabad');

  const [regionFilter, setRegionFilter] = useState<'All' | GlobalRegion>('All');
  const [countrySearch, setCountrySearch] = useState('');

  const leadershipBookingUrl = portalLink('events', {
    event: 'leadership-conference',
    type: regType,
    ...(regCountry ? { country: regCountry } : {}),
    ...(regCountry === 'United States' && regUsState ? { state: regUsState } : {}),
    ...(regCity ? { city: regCity } : {}),
  });
  const expoBookingUrl = portalLink('events', { event: 'wbc-international-expo' });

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
      {/* Unified Dark Navy Corporate Hero */}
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
            {onOpenGlobalExpo && (
              <a
                href="/global-expo"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenGlobalExpo();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-[#ebd189] underline underline-offset-4"
              >
                <span>Separate Page: WBC International – Global Expo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <p className="text-xs font-semibold text-[#ebd189] tracking-wide mb-3">
            {EVENT_REGIONS_LABEL} · 100 Target Countries · 1,000 Major Business Cities · Under Process
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight max-w-4xl">
            Events, Competitions, Conferences &amp; Leadership Seminar
          </h1>
          <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
            One unified page for WBC International’s flagship <strong>World Business Leadership Competition, Conference &amp; Seminar</strong> — uniting global CEOs, entrepreneurs, women leaders, investors, speakers, delegations, and startups across 100 target countries and 1,000 major business cities. Exact dates and venues are <strong>Under Process (Dates Not Announced)</strong>. All bookings and nominations take place on <strong>www.wbcportal.com</strong>.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={leadershipBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-sm font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <span>Nominate &amp; Book on WBC Portal</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#award-categories"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <Award className="w-4 h-4 text-[#ebd189]" />
              <span>10 Award Categories</span>
            </a>
            <a
              href="#seminar-tracks"
              className="inline-flex items-center gap-2 px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
            >
              <Mic2 className="w-4 h-4 text-[#ebd189]" />
              <span>Conference &amp; Seminars</span>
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
          programLabel="Conferences, Seminars & Event Referral System"
          description="Delegates, speakers, sponsors, Coordinators, Ambassadors, Service Providers, and partners joining the WBC Referral System or earning commissions across Conferences, Competitions, Seminars & Expos must hold an active Presidential VIP Membership."
          urduSummary="کانفرنسز، سمینارز، مقابلوں اور ایونٹس کے ذریعے ریفرل سسٹم اور کمیشن والے دیگر کاموں میں شامل ہونے کے لیے فعال پریزیڈینشل وی آئی پی ممبرشپ لازمی ہے۔"
          onNavigate={onNavigate}
        />

        {/* Leadership Competition Overview & 10 Award Categories */}
        <article
          id="award-categories"
          className="scroll-mt-24 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto bg-[#071529]">
              <img
                src={conferenceImg}
                alt="World Business Leadership Competition, Conference & Seminar stage"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#9f791e]">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-4 h-4 shrink-0" />
                    <span>Flagship Competition, Conference &amp; Seminar</span>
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
                  World Business Leadership Competition &amp; 10 Award Categories
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Honoring outstanding global executives, entrepreneurs, exporters, women business leaders, startups, and corporate social impact pioneers across {TOTAL_COUNTRIES} international markets.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {LEADERSHIP_CATEGORIES.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-md px-3 py-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#9f791e] shrink-0 mt-0.5" />
                      <span className="font-medium text-[#0B1F3A]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <a
                  href={portalLink('events', {
                    event: 'leadership-conference',
                    type: 'nominee',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] hover:bg-[#132d52] text-white text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Submit Award Nomination on Portal</span>
                  <ArrowUpRight className="w-4 h-4 text-[#ebd189]" />
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* Country & City-Based Conference, Speaker, Delegation & VIP Registration Selector */}
        <section className="bg-white border border-[#C9A44C]/40 rounded-xl p-6 sm:p-8 space-y-5 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#9f791e] tracking-wide">
                International Conference, Speaker &amp; Delegation Desk
              </p>
              <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                Country &amp; City Conference Registration
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Choose your registration track, country, and city from the Master Database ({TOTAL_COUNTRIES} countries · 1,000 cities) to register on <strong>www.wbcportal.com</strong>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start shrink-0">
              {(
                [
                  { id: 'delegate', label: 'Delegate' },
                  { id: 'speaker', label: 'Speaker / Guest' },
                  { id: 'delegation', label: 'Delegation / VIP' },
                  { id: 'nominee', label: 'Award Nominee' },
                  { id: 'sponsor', label: 'Sponsor' },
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
            countryLabel="Participant / Delegation Country"
            cityLabel="City"
            idPrefix="conference-reg"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="text-xs text-slate-600">
              Track: <strong className="text-[#0B1F3A] capitalize">{regType}</strong>
              {regCountry ? ` · ${regCountry}` : ''}
              {regCountry === 'United States' && regUsState ? ` (${regUsState})` : ''}
              {regCity ? ` · ${regCity}` : ''}
            </div>
            <a
              href={leadershipBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] hover:bg-[#132d52] text-white text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap"
            >
              <span>Continue to Conference Registration</span>
              <ArrowUpRight className="w-4 h-4 text-[#ebd189]" />
            </a>
          </div>
        </section>

        {/* Conference & Seminar Tracks */}
        <section id="seminar-tracks" className="scroll-mt-24 space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide">
              Executive Agenda
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
              Conference, Seminar &amp; Forum Tracks
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Structured sessions combining leadership competition judging, executive seminars, trade dialogues, investor pitching, and high-level B2B networking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONFERENCE_SEMINAR_TRACKS.map((track) => {
              const TrackIcon = track.icon;
              return (
                <article
                  key={track.title}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#0B1F3A] flex items-center justify-center">
                    <TrackIcon className="w-5 h-5 text-[#ebd189]" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B1F3A]">{track.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{track.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Participation & Booking Options */}
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <p className="text-xs font-semibold text-[#9f791e] tracking-wide">
              Booking &amp; Registration · www.wbcportal.com
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
              How to Participate &amp; Book
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LEADERSHIP_PARTICIPATION_OPTIONS.map((opt) => (
              <article
                key={opt.id}
                className="bg-slate-50 border border-slate-200 hover:border-[#C9A44C] rounded-lg p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-[#9f791e]">{opt.audience}</div>
                  <h3 className="text-base font-bold text-[#0B1F3A]">{opt.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{opt.desc}</p>
                </div>
                <a
                  href={portalLink('events', {
                    event: 'leadership-conference',
                    type: opt.id,
                    ...(regCountry ? { country: regCountry } : {}),
                    ...(regCity ? { city: regCity } : {}),
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#0B1F3A] hover:bg-[#132d52] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                >
                  <span>{opt.cta}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#ebd189]" />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Country-Wise Conference Participants & Host Locations (All 100 Master Database Countries) */}
        <section
          id="host-countries"
          className="scroll-mt-24 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 space-y-6"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs font-semibold text-[#9f791e] tracking-wide">
                Country-Wise Conference Locations · Master Database
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A] tracking-tight">
                Planned Host Regions &amp; Countries ({TOTAL_COUNTRIES} Countries)
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dates have not been announced yet. Filter by region, country, or city to submit an award nomination, speaker inquiry, or conference &amp; delegation booking on <strong>www.wbcportal.com</strong>.
              </p>
            </div>
            <div className="flex items-center gap-2 w-full lg:w-80">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Filter by country or city..."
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
                  aria-label="Clear conference location filters"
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
                No matching countries or cities found.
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
                          event: 'leadership-conference',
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
                          <span>Book / Nominate on Portal</span>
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

        {/* Cross-Link Card to the Separate WBC International – Global Expo Page */}
        <article className="bg-[#0B1F3A] text-white rounded-xl overflow-hidden border border-[#C9A44C]/40 grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative aspect-[16/9] lg:aspect-auto bg-black">
            <img
              src={expoImg}
              alt="WBC International Global Expo exhibition hall"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center gap-4">
            <p className="text-xs font-semibold text-[#ebd189] inline-flex items-center gap-1.5">
              <Building2 className="w-4 h-4" />
              <span>Separate Exhibition Page · 50 Categories</span>
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              WBC International – Global Expo
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
              Explore all 50 Global Industry Exhibition Categories, flagship sector highlights, planned Expo host countries, and stall bookings on its dedicated page.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/global-expo"
                onClick={(e) => {
                  if (!onOpenGlobalExpo) return;
                  e.preventDefault();
                  onOpenGlobalExpo();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs sm:text-sm font-bold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Open Global Expo Page</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={expoBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-white/25 hover:border-[#ebd189] text-white hover:text-[#ebd189] text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap"
              >
                <span>Book Expo Stall on Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
