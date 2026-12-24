/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import {
  ASSETS,
  PORTAL_BASE_URL,
  SOCIAL_LINKS,
  portalLink,
} from './data/wbcData';
import {
  DEFAULT_LOCALE,
  getLanguageByCode,
  persistLocale,
  readStoredLocale,
  type LocaleCode,
} from './data/languagesData';
import { LanguageSelector } from './components/LanguageSelector';
import {
  TranslationStatusBanner,
  type TranslationIssueReason,
} from './components/TranslationStatusBanner';
import type { CountryEntry } from './data/globalNetwork';
import { DEDICATED_PAGES, type PageRoute } from './data/programPagesData';
import { CountryFlag } from './components/CountryFlag';
import { HeroVideo } from './components/HeroVideo';
import { FlagMarquee } from './components/FlagMarquee';
import { VideoAdSection } from './components/VideoAdSection';
import { PublicAnnouncementBanner } from './components/PublicAnnouncementBanner';
import { ToLetAdsSection } from './components/ToLetAdsSection';
import { ToLetVideoSlots34 } from './components/ToLetVideoSlots34';
import { AdvertisingPage } from './components/AdvertisingPage';
import { AdBookingPage } from './components/AdBookingPage';
import { AdminPortalPage } from './components/AdminPortalPage';
import { PromoSlider } from './components/PromoSlider';
import { isValidAdSlotId, type AdSlotId } from './data/adSlotsData';
import { listPublicActiveMedia, type CloudMediaItem } from './data/adminMediaStore';
import { ServicesSection } from './components/ServicesSection';
import { MembershipSection } from './components/MembershipSection';
import { DigitalCardVerificationSection } from './components/DigitalCardVerificationSection';
import { WorldBusinessDirectorySection } from './components/WorldBusinessDirectorySection';
import { GlobalMartBannerSection } from './components/GlobalMartBannerSection';
import {
  EMPLOYERS_PORTAL_URL,
  GlobalPlatformsSection,
  JOBS_INFO_URL,
  JOBS_PORTAL_URL,
  LIFE_PARTNER_INFO_URL,
  LIFE_PARTNER_PORTAL_URL,
} from './components/GlobalPlatformsSection';
import { GlobalJobsPage } from './components/GlobalJobsPage';
import { LifePartnerPage } from './components/LifePartnerPage';
import { EventsPage } from './components/EventsPage';
import { GlobalExpoPage } from './components/GlobalExpoPage';
import { ReferralProgramPage } from './components/ReferralProgramPage';
import { LiveVirtualExhibitionPage } from './components/LiveVirtualExhibitionPage';
import { LiveVirtualExhibitionHomeSection } from './components/LiveVirtualExhibitionHomeSection';
import { ExhibitorStallPage } from './components/ExhibitorStallPage';
import {
  listApprovedExhibitors,
  type ExhibitorRecord,
} from './data/liveExhibitionStore';
import { MembershipProfilePage } from './components/MembershipProfilePage';
import { LegalTermsPage } from './components/LegalTermsPage';
import { LegalAndInnovationSection } from './components/LegalAndInnovationSection';
import { GlobalChamberMouSection } from './components/GlobalChamberMouSection';
import { GlobalNetworkSection } from './components/GlobalNetworkSection';
import { ProgramsDirectoryGrid } from './components/ProgramsDirectoryGrid';
import {
  AmbassadorsPage,
  CorporatePartnersPage,
  CoordinatorsPage,
  FranchiseSalesPage,
  GlobalMartPage,
  JointVenturePage,
  ServiceProvidersPage,
  StudentInternshipPage,
} from './components/ProgramPages';
import { WHATSAPP_DISPLAY, WHATSAPP_URL, WhatsAppFloatButton, WhatsAppIcon } from './components/WhatsAppIcon';
import { OfficesAndContact } from './components/OfficesAndContact';
import { LegalModal } from './components/LegalModal';
import { WbcChatApp } from './components/chat/WbcChatApp';
import { WbcChatFloatButton } from './components/WbcChatFloatButton';
import { InvestorCollaborationPage } from './components/InvestorCollaborationPage';
import {
  VipServiceProvidersPage,
  type VipPageTab,
} from './components/vip/VipServiceProvidersPage';

const ACTIVE_HUBS = [
  { code: 'US', name: 'USA' },
  { code: 'NL', name: 'Netherlands (Under Process)' },
  { code: 'DE', name: 'Germany' },
  { code: 'MY', name: 'Malaysia' },
  { code: 'ZA', name: 'South Africa' },
  { code: 'PK', name: 'Pakistan' },
];

const VALID_PAGES: PageRoute[] = [
  'home',
  'membership',
  'ambassadors',
  'joint-venture',
  'corporate-partners',
  'coordinators',
  'service-providers',
  'franchise-sales',
  'student-internship',
  'global-mart',
  'global-jobs',
  'life-partner',
  'events',
  'global-expo',
  'live-virtual-exhibition',
  'referral-program',
  'vip-service-providers',
  'investor-collaboration',
  'advertising',
  'ad-booking',
  'admin',
  'chat',
  'legal-terms',
];

const CLEAN_PATH_ROUTES: Partial<Record<PageRoute, string>> = {
  'global-jobs': '/global-jobs',
  'life-partner': '/life-partner',
  events: '/events',
  'global-expo': '/global-expo',
  'live-virtual-exhibition': '/live-virtual-exhibition',
  'referral-program': '/referral-program',
  'vip-service-providers': '/vip-service-providers',
  'investor-collaboration': '/investor-collaboration',
  advertising: '/advertise',
  chat: '/chat',
};

const DEFAULT_SEO = {
  title: 'WBC International — World Business Collaboration',
  description:
    'WBC International connects businesses, entrepreneurs, investors, professionals, and global opportunities across 100 target countries and 1,000 major business cities.',
  url: 'https://www.wbcintl.com/',
};

const ROUTE_SEO: Partial<Record<PageRoute, { title: string; description: string; url: string }>> = {
  'global-jobs': {
    title: 'WBC Global Jobs & Careers | WBC International',
    description:
      'Discover global employment opportunities and connect with employers through WBC Global Jobs. Explore careers and register as a job seeker or employer.',
    url: 'https://www.wbcintl.com/global-jobs',
  },
  'life-partner': {
    title: 'WBC Global Life Partner & Matrimonial | WBC International',
    description:
      'Find meaningful connections and explore suitable life partner profiles through WBC Global Life Partner, a dignified and privacy-focused matrimonial platform.',
    url: 'https://www.wbcintl.com/life-partner',
  },
  'global-mart': {
    title: 'WBC International Marketplace | Connecting Global Buyers & Sellers',
    description:
      'Explore export-ready international products, wholesale trade lots, and verified B2B suppliers across 50 WBC International Marketplace categories worldwide.',
    url: 'https://www.wbcintl.com/#/global-mart',
  },
  events: {
    title: 'Events, Competitions, Conferences & Leadership Seminar | WBC International',
    description:
      'One unified page for World Business Leadership Competition, Conference & Seminar plus all WBC Events, Competitions & Conferences with 10 award categories and booking on www.wbcportal.com.',
    url: 'https://www.wbcintl.com/events',
  },
  'global-expo': {
    title: 'WBC International – Global Expo | 50 Industry Categories',
    description:
      'Dedicated Global Expo page featuring 50 Global Industry Exhibition Categories, flagship sectors, planned host countries, and stall booking on www.wbcportal.com.',
    url: 'https://www.wbcintl.com/global-expo',
  },
  'referral-program': {
    title: 'Member Referral & Bonus Program | WBC International',
    description:
      'International-standard single-level member referral system: earn 10%–15% direct commission plus $100 / PKR 15,000 bonus and free renewal credit after 10 verified members.',
    url: 'https://www.wbcintl.com/referral-program',
  },
  'live-virtual-exhibition': {
    title: 'WBC International Global Live Virtual Exhibition Portal',
    description:
      '24/7 digital international trade exhibition featuring 50 dedicated product halls, 50 categories, 14+ country pavilions, approved company stalls, product galleries, and online registration.',
    url: 'https://www.wbcintl.com/live-virtual-exhibition',
  },
  advertising: {
    title: 'Advertising & Direct Booking Deep Links | WBC International',
    description:
      'Official advertising rate card and direct booking deep links for Single Size Flyers, Double Size Banners, Business Class Videos, and Executive Class Video on www.wbcintl.com.',
    url: 'https://www.wbcintl.com/advertise',
  },
  'ad-booking': {
    title: 'TO LET Ad Booking & Payment | WBC International',
    description:
      'Register and book flyer and 10-second video advertising slots on www.wbcintl.com via www.wbcportal.com/advertise.',
    url: 'https://www.wbcintl.com/ad-booking',
  },
  'vip-service-providers': {
    title: 'Presidential VIP Membership & Official Service Providers | WBC International',
    description:
      'Official WBC Presidential VIP Membership and Global Official Service Provider Network featuring 50 categories across 10 departments, digital QR credentials, and public verification.',
    url: 'https://www.wbcintl.com/vip-service-providers',
  },
  'investor-collaboration': {
    title: 'Global Investor & Project Collaboration Program | WBC International',
    description:
      'International business investment facilitation and project matching platform led from Islamabad, Pakistan with Presidential VIP Membership priority access.',
    url: 'https://www.wbcintl.com/investor-collaboration',
  },
  chat: {
    title: 'WBC International Chat | Connect Globally. Collaborate Instantly.',
    description:
      'Private and group business text messaging with approved document and image sharing for verified WBC International members.',
    url: 'https://www.wbcintl.com/chat',
  },
};

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function readCurrentPage(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/global-jobs') return 'global-jobs';
  if (path === '/life-partner') return 'life-partner';
  if (path === '/events' || path === '/leadership-conference') return 'events';
  if (path === '/global-expo') return 'global-expo';
  if (path === '/referral-program') return 'referral-program';
  if (path === '/vip-service-providers') return 'vip-service-providers';
  if (path === '/investor-collaboration') return 'investor-collaboration';
  if (path === '/advertise' || path === '/advertising') return 'advertising';
  if (path === '/ad-booking') return 'ad-booking';
  if (path === '/chat') return 'chat';
  if (path === '/live-virtual-exhibition' || path.startsWith('/exhibitor/')) {
    return 'live-virtual-exhibition';
  }
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim() as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function readSlotFromLocation(): AdSlotId | null {
  const searchParams = new URLSearchParams(window.location.search);
  const directSlot = searchParams.get('slot');
  if (isValidAdSlotId(directSlot)) return directSlot;
  const hashQuery = window.location.hash.split('?')[1];
  if (hashQuery) {
    const hashSlot = new URLSearchParams(hashQuery).get('slot');
    if (isValidAdSlotId(hashSlot)) return hashSlot;
  }
  return null;
}

function readExhibitorSlug(): string | null {
  const path = window.location.pathname.replace(/\/+$/, '');
  const match = path.match(/^\/exhibitor\/([a-zA-Z0-9-]+)$/i);
  return match ? match[1].toLowerCase() : null;
}

function clearGoogleTranslateCookies(): void {
  const host = window.location.hostname;
  document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=${host}; path=/;`;
  document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=.${host}; path=/;`;
}

function setGoogleTranslateCookie(gtCode: string): void {
  const value = `/en/${gtCode}`;
  const host = window.location.hostname;
  document.cookie = `googtrans=${value}; path=/;`;
  if (host.includes('.')) {
    document.cookie = `googtrans=${value}; domain=.${host}; path=/;`;
  }
}

function getGoogleTranslateFlags(): { ready: boolean; error: boolean } {
  const win = window as unknown as { __wbcGtReady?: boolean; __wbcGtError?: boolean };
  return { ready: Boolean(win.__wbcGtReady), error: Boolean(win.__wbcGtError) };
}

function reloadGoogleTranslateScript(): void {
  const win = window as unknown as { __wbcGtReady?: boolean; __wbcGtError?: boolean };
  win.__wbcGtError = false;
  const old = document.getElementById('wbc-gt-script');
  if (old) old.remove();
  const script = document.createElement('script');
  script.id = 'wbc-gt-script';
  script.type = 'text/javascript';
  script.async = true;
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  script.onerror = () => {
    win.__wbcGtError = true;
  };
  document.body.appendChild(script);
}

export default function App() {
  const [locale, setLocale] = useState<LocaleCode>(() =>
    typeof window !== 'undefined' ? readStoredLocale() : DEFAULT_LOCALE
  );
  const [activePage, setActivePage] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? readCurrentPage() : 'home'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [platformsMenuOpen, setPlatformsMenuOpen] = useState(false);
  const [selectedCountryCode, setSelectedCountryCode] = useState<string | null>(null);
  const [selectedAdSlot, setSelectedAdSlot] = useState<AdSlotId>(() =>
    typeof window !== 'undefined' ? (readSlotFromLocation() ?? 'flyer') : 'flyer'
  );
  const [highlightedAdSlot, setHighlightedAdSlot] = useState<AdSlotId | undefined>(() =>
    typeof window !== 'undefined' ? (readSlotFromLocation() ?? undefined) : undefined
  );
  const [liveMedia, setLiveMedia] = useState<CloudMediaItem[]>([]);
  const [approvedExhibitors, setApprovedExhibitors] = useState<ExhibitorRecord[]>([]);
  const [exhibitorSlug, setExhibitorSlug] = useState<string | null>(() =>
    typeof window !== 'undefined' ? readExhibitorSlug() : null
  );
  const [lveInitialTab, setLveInitialTab] = useState<string | undefined>(undefined);
  const [vipInitialTab, setVipInitialTab] = useState<VipPageTab>('overview');
  const [legalOpen, setLegalOpen] = useState(false);
  const [translationIssue, setTranslationIssue] = useState<{
    locale: LocaleCode;
    reason: TranslationIssueReason;
  } | null>(null);
  const pollTimerRef = useRef<number | null>(null);
  const platformsMenuRef = useRef<HTMLDivElement | null>(null);

  const reloadLiveMedia = () => {
    listPublicActiveMedia().then(setLiveMedia);
  };

  const reloadApprovedExhibitors = () => {
    listApprovedExhibitors().then(setApprovedExhibitors);
  };

  useEffect(() => {
    reloadLiveMedia();
    reloadApprovedExhibitors();
    return () => {
      if (pollTimerRef.current !== null) {
        window.clearTimeout(pollTimerRef.current);
      }
    };
  }, []);

  const currentLang = getLanguageByCode(locale);
  const t = currentLang.ui;

  useEffect(() => {
    document.documentElement.dir = currentLang.dir;
    document.documentElement.lang = currentLang.code;
  }, [currentLang.code, currentLang.dir]);

  const stopPolling = () => {
    if (pollTimerRef.current !== null) {
      window.clearTimeout(pollTimerRef.current);
      pollTimerRef.current = null;
    }
  };

  const triggerGoogleCombo = (
    targetLocale: LocaleCode,
    gtCode: string,
    attemptsLeft = 14,
    reportFailures = true
  ) => {
    stopPolling();
    const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
    if (combo) {
      const hasOption = Array.from(combo.options).some((opt) => opt.value === gtCode);
      if (!hasOption) {
        if (reportFailures) {
          setTranslationIssue({ locale: targetLocale, reason: 'unsupported' });
        }
        return;
      }
      setTranslationIssue(null);
      if (combo.value !== gtCode) {
        combo.value = gtCode;
        combo.dispatchEvent(new Event('change'));
      }
      return;
    }

    const { error } = getGoogleTranslateFlags();
    if (error) {
      if (reportFailures) {
        setTranslationIssue({ locale: targetLocale, reason: 'blocked' });
      }
      return;
    }

    if (attemptsLeft > 0) {
      pollTimerRef.current = window.setTimeout(
        () => triggerGoogleCombo(targetLocale, gtCode, attemptsLeft - 1, reportFailures),
        450
      );
    } else if (reportFailures) {
      setTranslationIssue({ locale: targetLocale, reason: 'blocked' });
    }
  };

  // Restore saved non-English translation cleanly when the page loads/refreshes
  useEffect(() => {
    const option = getLanguageByCode(locale);
    if (option.isEnglishVariant || option.googleCode === 'en') {
      clearGoogleTranslateCookies();
      return;
    }
    setGoogleTranslateCookie(option.googleCode);
    triggerGoogleCombo(option.code, option.googleCode);
    // Intentionally run once on mount to hydrate Google Translate from stored preference
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep Google Translate synced when switching between dedicated SPA pages
  useEffect(() => {
    const option = getLanguageByCode(locale);
    if (!option.isEnglishVariant && option.googleCode !== 'en') {
      const timer = window.setTimeout(() => {
        triggerGoogleCombo(option.code, option.googleCode, 4, false);
      }, 150);
      return () => window.clearTimeout(timer);
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activePage, locale]);

  const applyLanguage = (nextLocale: LocaleCode) => {
    stopPolling();
    const nextOption = getLanguageByCode(nextLocale);
    const prevOption = getLanguageByCode(locale);
    setLocale(nextLocale);
    persistLocale(nextLocale);
    setTranslationIssue(null);
    document.documentElement.dir = nextOption.dir;
    document.documentElement.lang = nextOption.code;

    if (nextOption.isEnglishVariant || nextOption.googleCode === 'en') {
      clearGoogleTranslateCookies();
      const wasTranslatedDom =
        !prevOption.isEnglishVariant ||
        document.documentElement.classList.contains('translated-ltr') ||
        document.documentElement.classList.contains('translated-rtl');
      const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
      if (combo) {
        combo.value = 'en';
        combo.dispatchEvent(new Event('change'));
      }
      // Guarantee pristine original English copy when reverting from a translated DOM
      if (wasTranslatedDom) {
        window.setTimeout(() => {
          if (
            document.documentElement.classList.contains('translated-ltr') ||
            document.documentElement.classList.contains('translated-rtl')
          ) {
            window.location.reload();
          }
        }, 250);
      }
      return;
    }

    setGoogleTranslateCookie(nextOption.googleCode);
    triggerGoogleCombo(nextOption.code, nextOption.googleCode);
  };

  const retryTranslation = () => {
    const option = getLanguageByCode(locale);
    if (option.isEnglishVariant || option.googleCode === 'en') return;
    setTranslationIssue(null);
    const combo = document.querySelector<HTMLSelectElement>('.goog-te-combo');
    if (!combo) {
      reloadGoogleTranslateScript();
    }
    setGoogleTranslateCookie(option.googleCode);
    triggerGoogleCombo(option.code, option.googleCode, 14, true);
  };

  useEffect(() => {
    const onLocationChange = () => {
      setActivePage(readCurrentPage());
      setExhibitorSlug(readExhibitorSlug());
      const locSlot = readSlotFromLocation();
      if (locSlot) {
        setSelectedAdSlot(locSlot);
        setHighlightedAdSlot(locSlot);
      } else {
        setHighlightedAdSlot(undefined);
      }
    };
    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  useEffect(() => {
    const seo = ROUTE_SEO[activePage] ?? DEFAULT_SEO;
    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', seo.url);
  }, [activePage]);

  useEffect(() => {
    if (!platformsMenuOpen) return undefined;
    const onClickOutside = (event: MouseEvent) => {
      if (platformsMenuRef.current && !platformsMenuRef.current.contains(event.target as Node)) {
        setPlatformsMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPlatformsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [platformsMenuOpen]);

  const navigateTo = (page: PageRoute) => {
    setMobileMenuOpen(false);
    setPlatformsMenuOpen(false);
    setExhibitorSlug(null);
    if (page !== 'live-virtual-exhibition') setLveInitialTab(undefined);
    if (page !== 'vip-service-providers') setVipInitialTab('overview');
    setActivePage(page);
    const cleanPath = CLEAN_PATH_ROUTES[page];
    if (page === 'home') {
      window.history.pushState(null, '', '/');
    } else if (cleanPath) {
      window.history.pushState(null, '', cleanPath);
    } else {
      window.history.pushState(null, '', `/#/${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openExhibitionTab = (tab?: string) => {
    setLveInitialTab(tab);
    setExhibitorSlug(null);
    setActivePage('live-virtual-exhibition');
    window.history.pushState(null, '', '/live-virtual-exhibition');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVipTab = (tab: VipPageTab) => {
    setMobileMenuOpen(false);
    setPlatformsMenuOpen(false);
    setExhibitorSlug(null);
    setVipInitialTab(tab);
    setActivePage('vip-service-providers');
    window.history.pushState(null, '', '/vip-service-providers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openExhibitorStall = (slug: string) => {
    setExhibitorSlug(slug.toLowerCase());
    setActivePage('live-virtual-exhibition');
    window.history.pushState(null, '', `/exhibitor/${encodeURIComponent(slug.toLowerCase())}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToHomeSection = (id: string) => {
    setMobileMenuOpen(false);
    setPlatformsMenuOpen(false);
    if (activePage !== 'home') {
      setActivePage('home');
      window.history.pushState(null, '', '/');
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCountryFromMarquee = (country: CountryEntry) => {
    setSelectedCountryCode(country.code);
    scrollToHomeSection('network');
  };

  const renderActivePage = () => {
    const shared = { onBack: () => navigateTo('home'), onNavigate: navigateTo };
    switch (activePage) {
      case 'membership':
        return (
          <MembershipProfilePage
            onBack={() => navigateTo('home')}
            onOpenTermsPage={() => navigateTo('legal-terms')}
            onOpenReferralProgram={() => navigateTo('referral-program')}
          />
        );
      case 'referral-program':
        return (
          <ReferralProgramPage
            onBack={() => navigateTo('home')}
            onOpenMembership={() => navigateTo('membership')}
            onNavigate={navigateTo}
          />
        );
      case 'vip-service-providers':
        return (
          <VipServiceProvidersPage
            onBack={() => navigateTo('home')}
            initialTab={vipInitialTab}
            onNavigate={navigateTo}
          />
        );
      case 'investor-collaboration':
        return (
          <InvestorCollaborationPage
            onBack={() => navigateTo('home')}
            onOpenMembership={() => navigateTo('membership')}
            onOpenChat={() => navigateTo('chat')}
            onNavigate={navigateTo}
          />
        );
      case 'legal-terms':
        return <LegalTermsPage onBack={() => navigateTo('home')} />;
      case 'ambassadors':
        return <AmbassadorsPage {...shared} />;
      case 'joint-venture':
        return <JointVenturePage {...shared} />;
      case 'corporate-partners':
        return <CorporatePartnersPage {...shared} />;
      case 'coordinators':
        return <CoordinatorsPage {...shared} />;
      case 'service-providers':
        return <ServiceProvidersPage {...shared} />;
      case 'franchise-sales':
        return <FranchiseSalesPage {...shared} />;
      case 'student-internship':
        return <StudentInternshipPage {...shared} />;
      case 'global-mart':
        return <GlobalMartPage {...shared} />;
      case 'global-jobs':
        return <GlobalJobsPage onBack={() => navigateTo('home')} />;
      case 'life-partner':
        return <LifePartnerPage onBack={() => navigateTo('home')} />;
      case 'events':
        return (
          <EventsPage
            onBack={() => navigateTo('home')}
            onOpenGlobalExpo={() => navigateTo('global-expo')}
            onNavigate={navigateTo}
          />
        );
      case 'global-expo':
        return (
          <GlobalExpoPage
            onBack={() => navigateTo('home')}
            onOpenLeadership={() => navigateTo('events')}
            onNavigate={navigateTo}
          />
        );
      case 'live-virtual-exhibition': {
        if (exhibitorSlug) {
          const found = approvedExhibitors.find(
            (e) => e.slug.toLowerCase() === exhibitorSlug.toLowerCase()
          );
          if (found) {
            return (
              <ExhibitorStallPage
                exhibitor={found}
                onBack={() => openExhibitionTab('halls')}
              />
            );
          }
        }
        return (
          <LiveVirtualExhibitionPage
            approvedExhibitors={approvedExhibitors}
            initialTab={lveInitialTab}
            onBack={() => navigateTo('home')}
            onOpenExhibitor={openExhibitorStall}
          />
        );
      }
      case 'advertising':
        return (
          <AdvertisingPage
            initialSlot={highlightedAdSlot}
            onBack={() => navigateTo('home')}
            onBookSlot={(slotId) => {
              setSelectedAdSlot(slotId);
              navigateTo('ad-booking');
            }}
          />
        );
      case 'ad-booking':
        return (
          <AdBookingPage
            initialSlot={selectedAdSlot}
            onBack={() => navigateTo('home')}
            onOpenAdvertising={() => navigateTo('advertising')}
          />
        );
      case 'admin':
        return (
          <AdminPortalPage
            onBack={() => navigateTo('home')}
            onMediaChanged={reloadLiveMedia}
            onExhibitorsChanged={reloadApprovedExhibitors}
          />
        );
      default:
        return null;
    }
  };

  if (activePage === 'chat') {
    return <WbcChatApp onExitToSite={() => navigateTo('home')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-20 bg-[#050f1e]/95 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-[1320px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Larger WBC logo + single-line brand wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3 text-white hover:text-[#ebd189] transition-colors whitespace-nowrap shrink-0 cursor-pointer notranslate"
          >
            <img
              src={ASSETS.logo}
              alt="WBC International"
              referrerPolicy="no-referrer"
              className="h-11 sm:h-12 w-auto object-contain shrink-0"
            />
            <span className="font-display text-lg sm:text-xl font-bold tracking-tight whitespace-nowrap shrink-0">
              WBC International
            </span>
          </button>

          {/* Zone 2: Concise single-line nav links + Global Platforms dropdown */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-slate-200"
          >
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`hover:text-[#ebd189] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'home' ? 'text-[#ebd189]' : ''
              }`}
            >
              {t.navHome}
            </button>
            <a
              href={portalLink('membership')}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ebd189] transition-colors whitespace-nowrap shrink-0"
            >
              {t.navMembership}
            </a>
            <button
              type="button"
              onClick={() => scrollToHomeSection('partnerships')}
              className="hover:text-[#ebd189] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.navPrograms}
            </button>
            <div ref={platformsMenuRef} className="relative shrink-0">
              <button
                type="button"
                aria-expanded={platformsMenuOpen}
                aria-haspopup="menu"
                onClick={() => setPlatformsMenuOpen((open) => !open)}
                className={`inline-flex items-center gap-1 hover:text-[#ebd189] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePage === 'global-jobs' ||
                  activePage === 'life-partner' ||
                  activePage === 'vip-service-providers' ||
                  activePage === 'investor-collaboration' ||
                  activePage === 'events' ||
                  activePage === 'live-virtual-exhibition'
                    ? 'text-[#ebd189]'
                    : ''
                }`}
              >
                <span>Global Platforms</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    platformsMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {platformsMenuOpen && (
                <div
                  role="menu"
                  className="absolute top-full left-0 mt-3 w-72 rounded-lg bg-[#071529] border border-white/15 shadow-xl py-1.5 z-50 max-h-[82vh] overflow-y-auto"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => navigateTo('global-jobs')}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer ${
                      activePage === 'global-jobs'
                        ? 'bg-white/10 text-[#ebd189] font-semibold'
                        : 'text-slate-100 hover:bg-white/10 hover:text-[#ebd189]'
                    }`}
                  >
                    Global Jobs
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => navigateTo('life-partner')}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer ${
                      activePage === 'life-partner'
                        ? 'bg-white/10 text-[#ebd189] font-semibold'
                        : 'text-slate-100 hover:bg-white/10 hover:text-[#ebd189]'
                    }`}
                  >
                    Life Partner
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => navigateTo('events')}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer ${
                      activePage === 'events'
                        ? 'bg-white/10 text-[#ebd189] font-semibold'
                        : 'text-slate-100 hover:bg-white/10 hover:text-[#ebd189]'
                    }`}
                  >
                    Events &amp; Conferences
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => openExhibitionTab('halls')}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer ${
                      activePage === 'live-virtual-exhibition'
                        ? 'bg-white/10 text-[#ebd189] font-semibold'
                        : 'text-slate-100 hover:bg-white/10 hover:text-[#ebd189]'
                    }`}
                  >
                    Live Exhibition
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => navigateTo('investor-collaboration')}
                    className={`block w-full text-left px-4 py-2 text-sm transition-colors cursor-pointer ${
                      activePage === 'investor-collaboration'
                        ? 'bg-white/10 text-[#ebd189] font-semibold'
                        : 'text-slate-100 hover:bg-white/10 hover:text-[#ebd189]'
                    }`}
                  >
                    Investor Collaboration
                  </button>

                  <div className="my-1.5 pt-2 pb-1 px-4 border-t border-white/10 text-[11px] font-semibold uppercase tracking-wider text-[#ebd189]">
                    Official Service Providers
                  </div>
                  {(
                    [
                      { label: 'Become an Official Service Provider', tab: 'apply' },
                      { label: 'Presidential VIP Membership', tab: 'vip' },
                      { label: 'Service Provider Categories', tab: 'categories' },
                      { label: 'Registration & Application', tab: 'apply' },
                      { label: 'Global Service Provider Directory', tab: 'directory' },
                      { label: 'Membership Benefits', tab: 'overview' },
                      { label: 'Verification & Approval', tab: 'verify' },
                    ] as Array<{ label: string; tab: VipPageTab }>
                  ).map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      role="menuitem"
                      onClick={() => openVipTab(item.tab)}
                      className="block w-full text-left px-4 py-1.5 text-xs text-slate-200 hover:bg-white/10 hover:text-[#ebd189] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => navigateTo('chat')}
                    className="block w-full text-left px-4 py-2.5 mt-1.5 text-sm text-[#ebd189] font-semibold border-t border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    WBC International Chat
                  </button>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => openExhibitionTab('halls')}
              className={`hover:text-[#ebd189] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'live-virtual-exhibition' ? 'text-[#ebd189]' : ''
              }`}
            >
              Live Exhibition
            </button>
            <button
              type="button"
              onClick={() => navigateTo('global-mart')}
              className={`hover:text-[#ebd189] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'global-mart' ? 'text-[#ebd189]' : ''
              }`}
            >
              {t.navGlobalMart}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('advertising')}
              className={`hover:text-[#ebd189] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'advertising' ? 'text-[#ebd189]' : ''
              }`}
            >
              {t.navAdvertising}
            </button>
            <button
              type="button"
              onClick={() => scrollToHomeSection('contact')}
              className="hover:text-[#ebd189] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.navContact}
            </button>
          </nav>

          {/* Zone 3: 50-language selector (desktop + mobile) + primary portal CTA + mobile menu trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <LanguageSelector
              value={locale}
              onChange={applyLanguage}
              variant="header"
            />
            <a
              href={PORTAL_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.navPortal}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden w-10 h-10 rounded-md border border-white/20 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#071529] border-b border-white/15 px-4 py-4 max-h-[80vh] overflow-y-auto space-y-1">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="block w-full text-left px-3 py-2 text-sm font-semibold text-[#ebd189] hover:bg-white/5 rounded-md cursor-pointer"
            >
              Home Overview
            </button>
            <div className="pt-2 pb-1 px-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Dedicated Program Pages
            </div>
            {DEDICATED_PAGES.map((pg) => (
              <button
                key={pg.id}
                type="button"
                onClick={() => navigateTo(pg.id)}
                className={`block w-full text-left px-3 py-2 text-sm rounded-md cursor-pointer ${
                  activePage === pg.id
                    ? 'bg-white/10 text-[#ebd189] font-semibold'
                    : 'text-slate-200 hover:bg-white/5 hover:text-[#ebd189]'
                }`}
              >
                {pg.shortTitle}
              </button>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 space-y-2.5">
              <div className="flex flex-wrap gap-2">
                <a
                  href={portalLink('membership')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 text-xs text-slate-200 bg-white/5 hover:bg-white/10 rounded-md"
                >
                  Membership Cards
                </a>
                <button
                  type="button"
                  onClick={() => navigateTo('chat')}
                  className="px-3 py-2 text-xs font-semibold text-[#050f1e] bg-[#c59b38] hover:bg-[#d9b65c] rounded-md cursor-pointer"
                >
                  WBC Chat
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('admin')}
                  className="px-3 py-2 text-xs text-[#ebd189] bg-white/5 hover:bg-white/10 rounded-md cursor-pointer"
                >
                  Admin Upload (Flyers &amp; Videos)
                </button>
                <button
                  type="button"
                  onClick={() => scrollToHomeSection('contact')}
                  className="px-3 py-2 text-xs text-slate-200 bg-white/5 rounded-md cursor-pointer"
                >
                  Contact &amp; Offices
                </button>
              </div>
              <a
                href={PORTAL_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:hidden inline-flex w-full items-center justify-center gap-1.5 px-4 py-2.5 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors"
              >
                <span>{t.navPortal}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <LanguageSelector
                value={locale}
                onChange={applyLanguage}
                variant="mobile-drawer"
                onAfterSelect={() => setMobileMenuOpen(false)}
              />
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {translationIssue && (
          <TranslationStatusBanner
            locale={translationIssue.locale}
            reason={translationIssue.reason}
            onRetry={retryTranslation}
            onResetEnglish={() => applyLanguage(DEFAULT_LOCALE)}
            onDismiss={() => setTranslationIssue(null)}
          />
        )}
        {activePage !== 'home' ? (
          renderActivePage()
        ) : (
          <>
            {/* Hero with Static International Flags & White Buildings Backdrop */}
            <HeroVideo
              t={t}
              onExplore={() => scrollToHomeSection('partnerships')}
              onOpenEvents={() => navigateTo('events')}
            />

            {/* 100 Countries Vector Flag Marquee Slider */}
            <FlagMarquee onSelectCountry={handleSelectCountryFromMarquee} />

            {/* Official WBC International Executive Class Video Section */}
            <VideoAdSection
              cloudMedia={liveMedia}
              onBookSlot={(slotId) => {
                setSelectedAdSlot(slotId);
                navigateTo('ad-booking');
              }}
            />

            {/* Double-Size International Public Announcement Banner (Directly Below Executive Class Video) */}
            <PublicAnnouncementBanner
              cloudMedia={liveMedia}
              onBookSlot={(slotId) => {
                setSelectedAdSlot(slotId);
                navigateTo('ad-booking');
              }}
            />

            {/* Flyer Slot (Front Page) & Business Class Video Ad Slots */}
            <ToLetAdsSection
              cloudMedia={liveMedia}
              onBookSlot={(slotId) => {
                setSelectedAdSlot(slotId);
                navigateTo('ad-booking');
              }}
              onOpenAdvertising={() => navigateTo('advertising')}
            />

            {/* Official Flagship Events: Separate Leadership Conference & Global Expo Pages */}
            <PromoSlider
              onOpenEvents={() => navigateTo('events')}
              onOpenGlobalExpo={() => navigateTo('global-expo')}
              onOpenLeadership={() => navigateTo('events')}
            />

            {/* WBC International Global Live Virtual Exhibition Section */}
            <LiveVirtualExhibitionHomeSection
              approvedExhibitors={approvedExhibitors}
              onOpenExhibition={openExhibitionTab}
              onOpenExhibitor={openExhibitorStall}
            />

            {/* About, Vision, Mission & Why Join WBC */}
            <section id="about" className="bg-white py-20 lg:py-24 border-b border-slate-200">
              <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  <div className="lg:col-span-6 space-y-6">
                    <div>
                      <p className="text-xs font-semibold text-[#9f791e] tracking-wide mb-2">
                        About WBC International (Private) Limited
                      </p>
                      <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1b34] tracking-tight leading-tight">
                        One Network. Global Connections. Unlimited Possibilities.
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      WBC International is a global business development, networking, and professional services platform connecting companies, entrepreneurs, startups, investors, students, and women leaders worldwide. This website (<strong>www.wbcintl.com</strong>) introduces our global ecosystem, while all operational registrations, member accounts, payments, and partner applications are processed securely through <strong>www.wbcportal.com</strong>.
                    </p>

                    <div className="pt-4 border-t border-slate-200">
                      <p className="text-xs font-semibold text-slate-500 mb-3">
                        Active Regional Presence & Representatives
                      </p>
                      <div className="flex flex-wrap items-center gap-4">
                        {ACTIVE_HUBS.map((hub) => (
                          <div key={hub.code} className="inline-flex items-center gap-2 text-sm font-medium text-[#0a1b34]">
                            <CountryFlag code={hub.code} label={hub.name} className="w-6 h-4 rounded-[2px]" />
                            <span>{hub.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg">
                      <h3 className="text-lg font-bold text-[#0a1b34]">Our Vision</h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        To establish and complete a connected international business network across 100 target countries and 1,000 major business cities, uniting entrepreneurs, investors, and corporate leaders under one platform.
                      </p>
                    </div>

                    <div className="p-6 bg-slate-50 border border-slate-200 rounded-lg">
                      <h3 className="text-lg font-bold text-[#0a1b34]">Our Mission</h3>
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        To facilitate bilateral trade, cross-border joint ventures, professional training, women entrepreneurship, and youth leadership through digital portals and global exhibitions.
                      </p>
                    </div>

                    <div className="sm:col-span-2 p-6 bg-[#0a1b34] text-white rounded-lg">
                      <h3 className="text-lg font-bold text-[#ebd189]">Why Join WBC International?</h3>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200">
                        <span>• Build international business connections</span>
                        <span>• Explore global trade & investment</span>
                        <span>• Develop strategic joint ventures</span>
                        <span>• Promote your business worldwide</span>
                        <span>• Access professional training & events</span>
                        <span>• Enjoy 5%–20% partner discounts</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Global Chambers of Commerce, Business Councils & Women's Chambers MoU Collaboration Note */}
            <GlobalChamberMouSection onViewMembership={() => scrollToHomeSection('membership')} />

            {/* Dedicated Program Pages Hub + WBC Global Mart + Poster Ad Slot */}
            <ProgramsDirectoryGrid onNavigate={navigateTo} cloudMedia={liveMedia} />

            {/* Global Membership Cards (Compact on Home + Inline Benefits + Full Detail Modal) */}
            <MembershipSection
              onOpenMembershipPage={() => navigateTo('membership')}
              onOpenReferralProgram={() => navigateTo('referral-program')}
              onOpenTermsPage={() => navigateTo('legal-terms')}
            />

            {/* Automatic Digital Cards & QR Verification */}
            <DigitalCardVerificationSection />

            {/* WBC International World Business Directory (Members Only -> www.wbcportal.com) */}
            <WorldBusinessDirectorySection />

            {/* Compact WBC Global Mart Strip (Small Visual + Buy/Sell/Import/Export Slogan) */}
            <GlobalMartBannerSection onOpenGlobalMart={() => navigateTo('global-mart')} />

            {/* Explore Our Global Platforms: WBC Global Jobs & WBC Global Life Partner */}
            <GlobalPlatformsSection onNavigate={navigateTo} />

            {/* Our 25 Global Services */}
            <ServicesSection />

            {/* Global Network Explorer (Gold World Map + 100 Target Countries + 1,000 Major Business Cities; 1,094 records) */}
            <GlobalNetworkSection
              selectedCountryCode={selectedCountryCode}
              onClearCountry={() => setSelectedCountryCode(null)}
            />

            {/* TO LET Video Slots 03 & 04 (Directly Above Student Innovation & Investor Forum) */}
            <ToLetVideoSlots34
              cloudMedia={liveMedia}
              onBookSlot={(slotId) => {
                setSelectedAdSlot(slotId);
                navigateTo('ad-booking');
              }}
              onOpenAdvertising={() => navigateTo('advertising')}
            />

            {/* Student Innovation & Investor Forum + Legal Status & International Expansion Notice */}
            <LegalAndInnovationSection
              onOpenTermsPage={() => navigateTo('legal-terms')}
              onOpenStudentInternship={() => navigateTo('student-internship')}
            />

            {/* Global Offices, Double-Size TO LET Flyer, Islamabad Map, QR Code, Social Media & Contact Form */}
            <OfficesAndContact
              cloudMedia={liveMedia}
              onBookSlot={(slotId) => {
                setSelectedAdSlot(slotId);
                navigateTo('ad-booking');
              }}
            />
          </>
        )}
      </main>

      {/* Quiet Deep Navy Corporate Footer */}
      <footer className="bg-[#050f1e] text-slate-300 border-t border-white/10">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={ASSETS.logo}
                  alt="WBC International"
                  referrerPolicy="no-referrer"
                  className="h-14 w-auto object-contain shrink-0"
                />
                <div>
                  <div className="font-display text-xl font-bold text-white">WBC International</div>
                  <div className="text-xs text-[#ebd189]">World Business Collaboration</div>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Independent private platform. Connect • Expand • Succeed Worldwide. All member registrations, payments, and operational data are managed centrally at <a href={PORTAL_BASE_URL} target="_blank" rel="noopener noreferrer" className="text-[#ebd189] underline">www.wbcportal.com</a>.
              </p>
            </div>

            <div className="lg:col-span-3 space-y-2 text-xs">
              <h4 className="font-semibold text-white text-sm mb-3">Dedicated Program Pages</h4>
              {DEDICATED_PAGES.map((pg) => (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() => navigateTo(pg.id)}
                  className="block text-left text-slate-300 hover:text-[#ebd189] transition-colors cursor-pointer"
                >
                  {pg.shortTitle}
                </button>
              ))}
            </div>

            <div className="lg:col-span-2 space-y-2 text-xs">
              <h4 className="font-semibold text-white text-sm mb-3">Portal Actions</h4>
              {[
                { label: 'Register / Join', href: portalLink('register') },
                { label: 'Membership Portal', href: portalLink('membership') },
                { label: 'World Business Directory', href: portalLink('directory') },
                { label: 'Member Login', href: portalLink('login') },
                { label: 'Country JV Form', href: portalLink('country-jv') },
                { label: 'City JV Form', href: portalLink('city-jv') },
                { label: 'Sell Franchise', href: portalLink('sell-franchise') },
                { label: 'Marketplace Seller', href: portalLink('global-mart') },
                { label: 'Global Jobs Portal', href: JOBS_PORTAL_URL },
                { label: 'Employer Registration', href: EMPLOYERS_PORTAL_URL },
                { label: 'Jobs Info & FAQ', href: JOBS_INFO_URL },
                { label: 'Life Partner Portal', href: LIFE_PARTNER_PORTAL_URL },
                { label: 'Matrimonial Benefits & FAQ', href: LIFE_PARTNER_INFO_URL },
                { label: 'Live Virtual Exhibition', href: portalLink('exhibition') },
                { label: 'Book TO LET Ad Space', href: portalLink('ad-booking') },
                { label: 'Student Innovation & Investor Forum', href: portalLink('innovation-forum') },
                { label: 'Student Internship Program', href: portalLink('student-internship') },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-slate-300 hover:text-[#ebd189] transition-colors"
                >
                  {link.label} →
                </a>
              ))}
              <button
                type="button"
                onClick={() => navigateTo('chat')}
                className="block text-left text-[#ebd189] hover:text-white font-semibold cursor-pointer pt-1"
              >
                WBC International Chat →
              </button>
              <button
                type="button"
                onClick={() => navigateTo('admin')}
                className="block text-left text-[#ebd189] hover:text-white font-semibold cursor-pointer pt-1"
              >
                Admin Login (Flyers &amp; Videos) →
              </button>
              <button
                type="button"
                onClick={() => setLegalOpen(true)}
                className="block text-left hover:text-[#ebd189] cursor-pointer pt-1"
              >
                Legal & Disclaimers
              </button>
            </div>

            <div className="lg:col-span-3 space-y-4 text-xs">
              <div className="notranslate">
                <h4 className="font-semibold text-white text-sm mb-3">Translate Website (50 Languages)</h4>
                <LanguageSelector
                  value={locale}
                  onChange={applyLanguage}
                  variant="footer"
                />
              </div>

              <div>
                <h4 className="font-semibold text-white text-sm mb-2">Social Media</h4>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  {SOCIAL_LINKS.map((s) => (
                    <a
                      key={s.name}
                      href={s.name === 'WhatsApp' ? WHATSAPP_URL : s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1.5 underline underline-offset-4 ${
                        s.name === 'WhatsApp'
                          ? 'text-[#4ade80] font-semibold hover:text-[#86efac]'
                          : 'text-slate-300 hover:text-[#ebd189]'
                      }`}
                    >
                      {s.name === 'WhatsApp' && <WhatsAppIcon className="w-4 h-4 shrink-0" />}
                      <span className={s.name === 'WhatsApp' ? 'notranslate wbc-ltr-isolate' : ''}>
                        {s.name === 'WhatsApp' ? `WhatsApp (${WHATSAPP_DISPLAY})` : s.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 pb-16 sm:pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-slate-400">
            <p className="notranslate wbc-ltr-isolate">
              © {new Date().getFullYear()} WBC International (Private) Limited · www.wbcintl.com · Portal: www.wbcportal.com
            </p>
            <p>
              Membership, partnerships & opportunities are subject to verification and separate agreements. Investment returns are not guaranteed.
            </p>
          </div>
        </div>
      </footer>

      <LegalModal
        open={legalOpen}
        onClose={() => setLegalOpen(false)}
        onOpenTermsPage={() => navigateTo('legal-terms')}
      />

      <div className="wbc-wa-float fixed bottom-5 right-4 sm:right-5 z-40 flex items-end gap-3 sm:gap-4">
        <WbcChatFloatButton inline onClick={() => navigateTo('chat')} />
        <WhatsAppFloatButton inline />
      </div>
    </div>
  );
}
