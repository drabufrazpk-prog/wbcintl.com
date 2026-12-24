import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Globe2,
  Layers,
  LayoutGrid,
  Mail,
  Search,
  Video,
  X,
} from 'lucide-react';
import {
  COUNTRY_PAVILIONS,
  EXHIBITION_CATEGORIES,
  EXHIBITION_FEE_CURRENCIES,
  EXHIBITION_FEE_TIERS,
  EXHIBITION_HALLS,
  LIVE_ROOM_MODULES,
  LVE_HIGHLIGHTS,
  LVE_IMAGES,
  type ExhibitionFeeCurrency,
} from '../data/liveExhibitionData';
import type { ExhibitorRecord } from '../data/liveExhibitionStore';
import { portalLink } from '../data/wbcData';
import {
  GLOBAL_REGIONS,
  TOTAL_COUNTRIES,
  getCitiesForCountry,
  type GlobalRegion,
} from '../data/globalNetwork';
import { CountryFlag } from './CountryFlag';
import { WHATSAPP_DISPLAY, WHATSAPP_URL, WhatsAppIcon } from './WhatsAppIcon';

export type LveTab =
  | 'halls'
  | 'categories'
  | 'pavilions'
  | 'gallery'
  | 'live'
  | 'register';

interface LiveVirtualExhibitionPageProps {
  approvedExhibitors: ExhibitorRecord[];
  initialTab?: string;
  onBack: () => void;
  onOpenExhibitor: (slug: string) => void;
}

function parseInitialState(initialTab?: string): { tab: LveTab; category: string } {
  if (!initialTab) return { tab: 'halls', category: 'all' };
  if (initialTab.startsWith('category:')) {
    return { tab: 'gallery', category: initialTab.slice('category:'.length) };
  }
  if (
    initialTab === 'halls' ||
    initialTab === 'categories' ||
    initialTab === 'pavilions' ||
    initialTab === 'gallery' ||
    initialTab === 'live' ||
    initialTab === 'register'
  ) {
    return { tab: initialTab, category: 'all' };
  }
  return { tab: 'halls', category: 'all' };
}

export function LiveVirtualExhibitionPage({
  approvedExhibitors,
  initialTab,
  onBack,
  onOpenExhibitor,
}: LiveVirtualExhibitionPageProps) {
  const init = parseInitialState(initialTab);
  const [activeTab, setActiveTab] = useState<LveTab>(init.tab);
  const [selectedHallId, setSelectedHallId] = useState<string>(EXHIBITION_HALLS[0].id);
  const [selectedCountry, setSelectedCountry] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>(init.category);
  const [searchQuery, setSearchQuery] = useState('');
  const [categorySearchQuery, setCategorySearchQuery] = useState('');
  const [hallSearchQuery, setHallSearchQuery] = useState('');
  const [pavilionRegion, setPavilionRegion] = useState<'All' | GlobalRegion>('All');
  const [pavilionQuery, setPavilionQuery] = useState('');
  const [feeCurrency, setFeeCurrency] = useState<ExhibitionFeeCurrency>('USD');

  const selectedHall =
    EXHIBITION_HALLS.find((h) => h.id === selectedHallId) ?? EXHIBITION_HALLS[0];

  const hallExhibitors = useMemo(
    () => approvedExhibitors.filter((e) => e.hallId === selectedHall.id),
    [approvedExhibitors, selectedHall.id],
  );

  const galleryCityOptions = useMemo(
    () => (selectedCountry === 'all' ? [] : getCitiesForCountry(selectedCountry)),
    [selectedCountry],
  );

  const filteredPavilions = useMemo(() => {
    const q = pavilionQuery.trim().toLowerCase();
    return COUNTRY_PAVILIONS.filter((pav) => {
      if (pavilionRegion !== 'All' && pav.region !== pavilionRegion) return false;
      if (!q) return true;
      return (
        pav.name.toLowerCase().includes(q) ||
        pav.region.toLowerCase().includes(q) ||
        pav.cities.some((ct) => ct.toLowerCase().includes(q))
      );
    });
  }, [pavilionRegion, pavilionQuery]);

  const filteredExhibitors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return approvedExhibitors.filter((ex) => {
      if (selectedCountry !== 'all' && ex.country !== selectedCountry) return false;
      if (selectedCity !== 'all' && ex.city.toLowerCase() !== selectedCity.toLowerCase()) return false;
      if (selectedCategory !== 'all' && ex.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        ex.companyName.toLowerCase().includes(q) ||
        ex.country.toLowerCase().includes(q) ||
        ex.city.toLowerCase().includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        ex.productsSummary.toLowerCase().includes(q) ||
        ex.description.toLowerCase().includes(q)
      );
    });
  }, [approvedExhibitors, searchQuery, selectedCountry, selectedCity, selectedCategory]);

  const filteredCategories = useMemo(() => {
    const q = categorySearchQuery.trim().toLowerCase();
    if (!q) return EXHIBITION_CATEGORIES;
    return EXHIBITION_CATEGORIES.filter(
      (cat) =>
        cat.num.includes(q) ||
        cat.name.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q),
    );
  }, [categorySearchQuery]);

  const filteredHalls = useMemo(() => {
    const q = hallSearchQuery.trim().toLowerCase();
    if (!q) return EXHIBITION_HALLS;
    return EXHIBITION_HALLS.filter(
      (h) =>
        h.num.includes(q) ||
        h.name.toLowerCase().includes(q) ||
        h.subtitle.toLowerCase().includes(q) ||
        h.description.toLowerCase().includes(q),
    );
  }, [hallSearchQuery]);

  const galleryProducts = useMemo(
    () =>
      filteredExhibitors.flatMap((ex) => {
        const imgs =
          ex.productImages && ex.productImages.length > 0
            ? ex.productImages
            : [ex.bannerUrl || LVE_IMAGES.companyBoothDemo];
        return imgs.map((imgUrl, idx) => ({
          id: `${ex.id}-${idx}`,
          imgUrl,
          exhibitor: ex,
          label: idx === 0 ? ex.companyName : `${ex.companyName} — Showcase ${idx + 1}`,
        }));
      }),
    [filteredExhibitors],
  );

  const jumpToTab = (tab: LveTab) => {
    setActiveTab(tab);
    const el = document.getElementById('lve-workspace');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Premium Exhibition Hero */}
      <section className="relative bg-black text-white overflow-hidden border-b border-white/10">
        <img
          src={LVE_IMAGES.heroHall}
          alt="WBC International Live Virtual Exhibition main international hall"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/85 to-black/60"
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#ebd189] hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to WBC International Home</span>
          </button>

          <p className="text-xs font-semibold text-[#ebd189] tracking-wide mb-3">
            WBC International (Private) Limited · 24/7 Digital Exhibition Portal
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight max-w-4xl">
            WBC International LIVE VIRTUAL EXHIBITION
          </h1>
          <p className="mt-4 text-sm sm:text-base text-neutral-200 max-w-3xl leading-relaxed">
            Explore the World. Showcase Your Business. Connect Globally.
          </p>

          {/* 4 Main Banner Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => jumpToTab('categories')}
              className="px-5 py-3 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#071529] text-xs sm:text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              EXPLORE EXHIBITION
            </button>
            <button
              type="button"
              onClick={() => jumpToTab('halls')}
              className="px-5 py-3 bg-[#173664] hover:bg-[#1f4680] border border-white/20 text-white text-xs sm:text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              ENTER VIRTUAL EXHIBITION
            </button>
            <button
              type="button"
              onClick={() => jumpToTab('register')}
              className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              BECOME AN EXHIBITOR
            </button>
            <button
              type="button"
              onClick={() => jumpToTab('register')}
              className="px-5 py-3 bg-white text-[#0B1F3A] hover:bg-slate-100 text-xs sm:text-sm font-bold rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              REGISTER YOUR COMPANY
            </button>
          </div>

          {/* 8 Exhibition Highlights (clean typographic grid, zero pill clutter) */}
          <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2.5 text-xs text-slate-200">
            {LVE_HIGHLIGHTS.map((item) => (
              <div key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#ebd189] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Navigation Tabs Bar */}
      <div
        id="lve-workspace"
        className="sticky top-20 z-30 bg-white border-b border-slate-200 shadow-xs"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto py-2.5">
          {[
            { id: 'halls', label: `Virtual Halls (${EXHIBITION_HALLS.length})`, icon: Building2 },
            { id: 'categories', label: 'Categories (50)', icon: Layers },
            { id: 'pavilions', label: 'Country Pavilions (14)', icon: Globe2 },
            { id: 'gallery', label: 'Product Gallery & Search', icon: LayoutGrid },
            { id: 'live', label: 'Live Video & Meetings', icon: Video },
            { id: 'register', label: 'Register via Portal', icon: ArrowUpRight },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as LveTab)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B1F3A] text-[#ebd189]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1F3A]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('lve-entry-fees');
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer text-[#9f791e] hover:bg-[#C9A44C]/10 hover:text-[#0B1F3A]"
          >
            <span>Entry Fees &amp; Stalls</span>
          </button>
        </div>
      </div>

      {/* Main Tabbed Content */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* TAB 1: VIRTUAL EXHIBITION HALL */}
        {activeTab === 'halls' && (
          <section className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">
                  Interactive Digital Trade Fair
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Virtual Exhibition Halls
                </h2>
              </div>
              <a
                href={portalLink('exhibition')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9f791e] hover:text-[#0B1F3A]"
              >
                <span>Reserve Hall Space on www.wbcportal.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Hall Selector List (All 50 Product Halls with Search) */}
              <div className="lg:col-span-4 space-y-2.5">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={hallSearchQuery}
                    onChange={(e) => setHallSearchQuery(e.target.value)}
                    placeholder="Search 50 exhibition halls..."
                    aria-label="Search 50 product exhibition halls"
                    className="w-full pl-9 pr-8 py-2 text-xs border border-slate-300 rounded-lg bg-white focus:outline-none focus:border-[#C9A44C]"
                  />
                  {hallSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setHallSearchQuery('')}
                      aria-label="Clear hall search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B1F3A] cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="space-y-1.5 max-h-[580px] overflow-y-auto pr-1 wbc-scroll">
                  {filteredHalls.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-500 bg-white border border-slate-200 rounded-lg">
                      No hall matches &ldquo;{hallSearchQuery}&rdquo;.
                    </div>
                  ) : (
                    filteredHalls.map((hall) => {
                      const isSel = hall.id === selectedHall.id;
                      const count = approvedExhibitors.filter(
                        (e) => e.hallId === hall.id || e.category === hall.categoryName,
                      ).length;
                      return (
                        <button
                          key={hall.id}
                          type="button"
                          onClick={() => setSelectedHallId(hall.id)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            isSel
                              ? 'bg-black text-white border-[#C9A44C]'
                              : 'bg-white text-[#0B1F3A] border-slate-200 hover:border-[#C9A44C]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold truncate">{hall.name}</div>
                            <div
                              className={`text-[10px] truncate ${
                                isSel ? 'text-[#ebd189]' : 'text-slate-500'
                              }`}
                            >
                              {hall.subtitle}
                            </div>
                          </div>
                          <span
                            className={`font-mono text-[10px] shrink-0 ${
                              isSel ? 'text-[#ebd189]' : 'text-slate-500'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Active Hall Showcase */}
              <div className="lg:col-span-8 space-y-6">
                <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="aspect-[16/9] bg-black relative">
                    <img
                      src={selectedHall.image}
                      alt={selectedHall.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3.5 left-3.5 font-mono text-xs font-bold bg-black/85 text-[#ebd189] border border-[#C9A44C]/70 rounded px-2.5 py-1 leading-none">
                      HALL {selectedHall.num}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="space-y-1 max-w-xl">
                      <p className="text-xs font-semibold text-[#9f791e]">{selectedHall.subtitle}</p>
                      <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F3A]">
                        {selectedHall.name}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {selectedHall.description}
                      </p>
                    </div>
                    <a
                      href={portalLink('exhibition', { hall: selectedHall.id, category: selectedHall.categoryName })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-black hover:bg-neutral-800 text-[#ebd189] text-xs font-bold rounded-md whitespace-nowrap shrink-0"
                    >
                      <span>Book Booth in Hall {selectedHall.num}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-base font-bold text-[#0B1F3A]">
                    Approved Exhibitors in {selectedHall.name} ({hallExhibitors.length})
                  </h4>
                  {hallExhibitors.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
                      <p className="text-sm text-slate-600">
                        No approved exhibitors are currently published in this hall yet. Be among the first international companies to showcase here.
                      </p>
                      <a
                        href={portalLink('exhibition', { hall: selectedHall.id })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C9A44C] hover:bg-[#d9b65c] text-[#0B1F3A] text-xs font-bold rounded-md"
                      >
                        <span>Register Your Company Booth</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {hallExhibitors.map((ex) => (
                        <article
                          key={ex.id}
                          className="bg-white border border-slate-200 hover:border-[#C9A44C] rounded-lg p-4 flex flex-col justify-between gap-3 transition-colors"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                              <span className="truncate">{ex.category}</span>
                              <CountryFlag
                                code={ex.countryCode}
                                label={ex.country}
                                className="w-5 h-3.5 rounded-[2px] shrink-0"
                              />
                            </div>
                            <h5 className="text-sm font-bold text-[#0B1F3A]">{ex.companyName}</h5>
                            <p className="text-xs text-slate-600 line-clamp-2">{ex.description}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenExhibitor(ex.slug)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#9f791e] hover:text-[#0B1F3A] cursor-pointer w-fit"
                          >
                            <span>Enter Virtual Stall</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: 50 GLOBAL INDUSTRY EXHIBITION CATEGORIES */}
        {activeTab === 'categories' && (
          <section className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">
                  Global Industry Directory
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  50 Global Industry Exhibition Categories
                </h2>
              </div>

              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={categorySearchQuery}
                  onChange={(e) => setCategorySearchQuery(e.target.value)}
                  placeholder="Search 50 exhibition categories..."
                  aria-label="Search 50 Global Industry Exhibition Categories"
                  className="w-full pl-9 pr-8 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#C9A44C]"
                />
                {categorySearchQuery && (
                  <button
                    type="button"
                    onClick={() => setCategorySearchQuery('')}
                    aria-label="Clear category search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B1F3A] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {filteredCategories.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
                <p className="text-sm font-semibold text-[#0B1F3A]">
                  No exhibition category matches &ldquo;{categorySearchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => setCategorySearchQuery('')}
                  className="text-xs font-semibold text-[#9f791e] underline underline-offset-4 cursor-pointer"
                >
                  Show all 50 categories
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3.5">
                {filteredCategories.map((cat) => {
                  const count = approvedExhibitors.filter((e) => e.category === cat.name).length;
                  return (
                    <article
                      key={cat.id}
                      className="group bg-white border border-slate-200 hover:border-[#C9A44C] rounded-lg overflow-hidden flex flex-col justify-between transition-colors"
                      title={`${cat.num}. ${cat.name} — ${cat.description}`}
                    >
                      <div>
                        <div className="aspect-[16/9] bg-black overflow-hidden relative">
                          <img
                            src={cat.image}
                            alt={cat.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                          <span className="absolute top-2 left-2 font-mono text-[10px] font-bold bg-black/85 text-[#ebd189] border border-[#C9A44C]/60 rounded px-1.5 py-0.5 leading-none">
                            {cat.num}
                          </span>
                        </div>
                        <div className="p-3 space-y-1">
                          <h3 className="text-xs font-bold text-[#0B1F3A] leading-snug line-clamp-1">
                            {cat.name.replace(/ EXPO$/i, '')}
                          </h3>
                          <p className="text-[11px] text-slate-600 line-clamp-1">
                            {cat.description}
                          </p>
                          <div className="text-[10px] font-medium text-[#9f791e]">
                            {count} Exhibitors
                          </div>
                        </div>
                      </div>
                      <div className="px-3 pb-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedCategory(cat.name);
                            setSelectedCountry('all');
                            setActiveTab('gallery');
                          }}
                          className="flex-1 py-1.5 bg-black hover:bg-neutral-800 text-white text-[11px] font-semibold rounded transition-colors cursor-pointer"
                        >
                          Explore
                        </button>
                        <a
                          href={portalLink('exhibition', { hall: cat.hallId, category: cat.name })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-slate-300 hover:border-[#C9A44C] text-[#0B1F3A] text-[11px] font-semibold rounded transition-colors whitespace-nowrap"
                        >
                          <span>Book Stall</span>
                          <ArrowUpRight className="w-3 h-3 text-[#9f791e]" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* TAB 3: GLOBAL COUNTRY PAVILIONS */}
        {activeTab === 'pavilions' && (
          <section className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">
                  {TOTAL_COUNTRIES} Target Countries · 1,000 Major Business Cities
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Global Country Pavilions ({filteredPavilions.length})
                </h2>
              </div>
              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pavilionQuery}
                  onChange={(e) => setPavilionQuery(e.target.value)}
                  placeholder="Search 100 countries or cities..."
                  className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#C9A44C]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {GLOBAL_REGIONS.map((reg) => (
                <button
                  key={reg}
                  type="button"
                  onClick={() => setPavilionRegion(reg)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer whitespace-nowrap ${
                    pavilionRegion === reg
                      ? 'bg-[#C9A44C] text-[#0B1F3A]'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-[#C9A44C]'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#071529]">
              <img
                src={LVE_IMAGES.countryPavilions}
                alt="Global Country Pavilions showcasing Pakistan, USA, UK, Saudi Arabia, Germany, UAE, Qatar, China, Japan, and Malaysia"
                referrerPolicy="no-referrer"
                className="w-full max-h-[300px] object-cover object-center"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredPavilions.map((pav) => {
                const count = approvedExhibitors.filter((e) => e.country === pav.name).length;
                return (
                  <article
                    key={pav.code + pav.name}
                    className="bg-white border border-slate-200 hover:border-[#C9A44C] rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
                  >
                    <div>
                      <div className="aspect-[16/9] bg-[#0B1F3A] overflow-hidden">
                        <img
                          src={pav.image}
                          alt={`${pav.name} Pavilion`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                            <CountryFlag
                              code={pav.code}
                              label={pav.name}
                              className="w-6 h-4 rounded-[2px] shrink-0"
                            />
                            <span>{pav.name} Pavilion</span>
                          </span>
                        </div>
                        <div className="text-[11px] text-[#9f791e] font-medium">
                          {pav.region} · {pav.cities.length} Cities · {count} Approved
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">{pav.description}</p>
                      </div>
                    </div>
                    <div className="px-4 pb-4">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCountry(pav.name);
                          setSelectedCity('all');
                          setSelectedCategory('all');
                          setActiveTab('gallery');
                        }}
                        className="w-full py-2 border border-slate-300 hover:border-[#C9A44C] hover:bg-[#fffaf0] text-[#0B1F3A] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                      >
                        Enter Pavilion
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 4: GLOBAL PRODUCT GALLERY & SEARCH */}
        {activeTab === 'gallery' && (
          <section className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#0B1F3A]">
                    Global Business Search &amp; Product Gallery
                  </h2>
                  <p className="text-xs text-slate-600">
                    Search approved companies, products, manufacturers, exporters, countries, and industries.
                  </p>
                </div>
                {(selectedCategory !== 'all' || selectedCountry !== 'all' || selectedCity !== 'all' || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('all');
                      setSelectedCountry('all');
                      setSelectedCity('all');
                      setSearchQuery('');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#9f791e] hover:text-[#0B1F3A] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Clear Filters</span>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-3 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search companies, products..."
                    className="w-full pl-9 pr-3 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#C9A44C]"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="md:col-span-3 px-3 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#C9A44C]"
                >
                  <option value="all">All 50 Categories</option>
                  {EXHIBITION_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.num}. {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedCountry}
                  onChange={(e) => {
                    setSelectedCountry(e.target.value);
                    setSelectedCity('all');
                  }}
                  className="md:col-span-3 px-3 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#C9A44C]"
                >
                  <option value="all">All {TOTAL_COUNTRIES} Countries</option>
                  {COUNTRY_PAVILIONS.map((c) => (
                    <option key={c.code} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  disabled={selectedCountry === 'all'}
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="md:col-span-3 px-3 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#C9A44C] disabled:bg-slate-100 disabled:text-slate-400"
                >
                  <option value="all">
                    {selectedCountry === 'all' ? 'Select country for cities' : `All Cities (${galleryCityOptions.length})`}
                  </option>
                  {galleryCityOptions.map((ct) => (
                    <option key={ct} value={ct}>
                      {ct}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredExhibitors.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-[#0B1F3A]">
                  No approved exhibitors or products match this filter yet.
                </p>
                <p className="text-xs text-slate-600 max-w-lg mx-auto">
                  Companies registered through the Exhibitor Portal appear publicly immediately after administrator approval.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('register')}
                    className="px-5 py-2.5 bg-[#0B1F3A] text-white text-xs font-bold rounded-md cursor-pointer"
                  >
                    Register Your Company
                  </button>
                  <a
                    href={portalLink('exhibition')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-[#C9A44C] text-[#0B1F3A] text-xs font-bold rounded-md"
                  >
                    <span>Book Stall on Portal</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {galleryProducts.map((item) => (
                    <article
                      key={item.id}
                      className="bg-white border border-slate-200 hover:border-[#C9A44C] rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
                    >
                      <div>
                        <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                          <img
                            src={item.imgUrl}
                            alt={item.label}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4 space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-[#9f791e] font-medium">
                            <span className="truncate">{item.exhibitor.category}</span>
                            <CountryFlag
                              code={item.exhibitor.countryCode}
                              label={item.exhibitor.country}
                              className="w-5 h-3.5 rounded-[2px] shrink-0"
                            />
                          </div>
                          <h3 className="text-sm font-bold text-[#0B1F3A]">{item.label}</h3>
                          <p className="text-xs text-slate-600 line-clamp-2">
                            {item.exhibitor.productsSummary || item.exhibitor.description}
                          </p>
                        </div>
                      </div>
                      <div className="px-4 pb-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenExhibitor(item.exhibitor.slug)}
                          className="flex-1 py-2 bg-[#0B1F3A] hover:bg-[#173664] text-white text-xs font-semibold rounded-md cursor-pointer"
                        >
                          View Stall &amp; Product
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenExhibitor(item.exhibitor.slug)}
                          className="px-3 py-2 border border-slate-300 text-[#0B1F3A] text-xs font-semibold rounded-md hover:border-[#C9A44C] cursor-pointer"
                        >
                          Contact (Member / Paid)
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB 5: LIVE VIDEO & BUSINESS MEETINGS (NO FAKE LIVE STREAM!) */}
        {activeTab === 'live' && (
          <section className="space-y-6">
            <div>
              <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-1">
                Broadcasts, Demos &amp; B2B Conferences
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Live Video &amp; Business Meetings
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                LIVE indicators appear strictly when an official verified broadcast is active. Visitors can schedule real B2B consultations directly on any approved exhibitor stall or via www.wbcportal.com.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {LIVE_ROOM_MODULES.map((mod) => (
                <article
                  key={mod.title}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#071529]">
                      <img
                        src={mod.image}
                        alt={mod.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 space-y-2">
                      <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                        {mod.status}
                      </div>
                      <h3 className="text-base font-bold text-[#0B1F3A]">{mod.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{mod.desc}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <a
                      href={portalLink('exhibition')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9f791e] hover:text-[#0B1F3A]"
                    >
                      <span>Schedule via Official Portal</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* TAB 6: EXHIBITOR REGISTRATION VIA OFFICIAL WBC PORTAL */}
        {activeTab === 'register' && (
          <section className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white border border-[#C9A44C]/50 rounded-xl p-6 sm:p-10 space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#9f791e] tracking-wide uppercase">
                  Direct Registration &amp; Stall Booking · www.wbcportal.com
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                  Register Your Company &amp; Virtual Stall on WBC Portal
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                  All exhibitor registrations, stall bookings, company uploads, verification approvals, and payments are completed exclusively on <strong>www.wbcportal.com/exhibition</strong>. Use the direct links below to continue.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-5">
                {[
                  'Company name, registration number & owner details',
                  'Country, U.S. State (if applicable) & business city',
                  'Exhibition hall & industry category (50 categories)',
                  'Company logo, product photos & PDF catalogue',
                  'Optional promo video link & social media profiles',
                  'Active WBC Membership or Paid VIP/Contact Pass ($49)',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#9f791e] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={portalLink('exhibition')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#fccd6f] hover:bg-[#f2be56] text-[#050f1e] text-sm font-bold rounded-md transition-colors shadow-sm"
                >
                  <span>Register on www.wbcportal.com/exhibition</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={portalLink('membership')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B1F3A] hover:bg-[#11294b] text-white text-sm font-semibold rounded-md transition-colors"
                >
                  <span>Become a WBC Member</span>
                  <ArrowUpRight className="w-4 h-4 text-[#fccd6f]" />
                </a>
                <a
                  href={portalLink('exhibition', { package: 'vip-delegate' })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 border border-slate-300 bg-white hover:border-[#C9A44C] text-[#0B1F3A] text-sm font-semibold rounded-md transition-colors"
                >
                  <span>VIP / Contact Pass ($49)</span>
                  <ArrowUpRight className="w-4 h-4 text-[#9f791e]" />
                </a>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                <a
                  href="mailto:wbcintlworld@gmail.com"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0B1F3A] hover:text-[#9f791e]"
                >
                  <Mail className="w-4 h-4 text-[#9f791e]" />
                  <span>wbcintlworld@gmail.com</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#128c45] hover:underline"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Global Market Entry Fees & Virtual Stall Packages */}
        <section
          id="lve-entry-fees"
          className="bg-black text-white border border-white/10 rounded-xl p-6 sm:p-8 space-y-6 scroll-mt-36"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold text-[#ebd189] tracking-wide">
                100 Countries &amp; 1,000 Major Business Cities · Standard Global Market Pricing
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Exhibition Entry Fees &amp; Virtual Stall Packages
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                Reach verified buyers and companies across <strong>100 Countries &amp; 1,000 Major Business Cities</strong>. Free 24/7 browsing for visitors — <strong>direct company contact is exclusively for Active WBC Members or Paid Fee ($49) Pass holders</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div
                role="group"
                aria-label="Select currency"
                className="inline-flex items-center rounded-md border border-white/20 bg-[#111111] p-0.5"
              >
                {EXHIBITION_FEE_CURRENCIES.map((cur) => (
                  <button
                    key={cur.code}
                    type="button"
                    onClick={() => setFeeCurrency(cur.code)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                      feeCurrency === cur.code
                        ? 'bg-[#C9A44C] text-black'
                        : 'text-neutral-300 hover:text-white'
                    }`}
                  >
                    {cur.label}
                  </button>
                ))}
              </div>
              <a
                href={portalLink('exhibition')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ebd189] hover:text-white px-2"
              >
                <span>www.wbcportal.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="bg-[#16130b] border border-[#C9A44C]/60 rounded-lg px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs text-neutral-200 leading-relaxed">
              <strong className="text-[#ebd189]">Direct Company Contact Policy (100 Countries · 1,000 Major Business Cities):</strong>{' '}
              WhatsApp, Email, Website, Quotations, and 1-on-1 B2B Meetings with exhibitors are <strong>strictly limited to Active WBC Members or Paid Contact / VIP Pass holders ($49)</strong> to ensure verified, spam-free global trade leads.
            </p>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={portalLink('membership')}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 bg-[#C9A44C] hover:bg-[#d9b65c] text-black text-xs font-bold rounded-md whitespace-nowrap"
              >
                Become a Member
              </a>
              <a
                href={portalLink('exhibition', { package: 'vip-delegate' })}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 border border-white/25 hover:border-[#C9A44C] text-white text-xs font-semibold rounded-md whitespace-nowrap"
              >
                Pay Pass Fee ($49)
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {EXHIBITION_FEE_TIERS.map((tier) => (
              <article
                key={tier.id}
                className={`rounded-xl p-5 flex flex-col justify-between gap-5 border transition-colors ${
                  tier.recommended
                    ? 'bg-[#16130b] border-[#C9A44C]'
                    : 'bg-[#111111] border-white/10 hover:border-[#C9A44C]/60'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-white">{tier.name}</h3>
                      <p className="text-[11px] text-neutral-400">{tier.audience}</p>
                    </div>
                    {tier.recommended && (
                      <span className="text-[10px] font-bold uppercase tracking-wide text-black bg-[#C9A44C] rounded px-2 py-0.5 shrink-0">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="pt-2 border-t border-white/10">
                    <div className="text-2xl sm:text-3xl font-bold text-[#ebd189] tabular-nums">
                      {tier.prices[feeCurrency]}
                    </div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">{tier.billing}</div>
                  </div>

                  <ul className="space-y-2 text-xs text-neutral-200 pt-1">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C9A44C] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-white/10">
                  {tier.action === 'portal' ? (
                    <a
                      href={portalLink('exhibition', { package: tier.id })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold rounded-md transition-colors ${
                        tier.recommended
                          ? 'bg-[#C9A44C] hover:bg-[#d9b65c] text-black'
                          : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (tier.action === 'explore') {
                          jumpToTab('halls');
                        } else {
                          jumpToTab('register');
                        }
                      }}
                      className={`w-full py-2.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                        tier.recommended
                          ? 'bg-[#C9A44C] hover:bg-[#d9b65c] text-black'
                          : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                      }`}
                    >
                      {tier.ctaLabel}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>

          <p className="text-[11px] text-neutral-400 text-center sm:text-left pt-1">
            Note: Indicative global virtual exhibition rates shown for transparency. Official invoices, regional taxes (if applicable), and verified WBC Member 20% discounts are finalized securely inside <strong>www.wbcportal.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
