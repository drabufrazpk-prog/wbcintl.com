import { useCallback, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Crown,
  Globe2,
  Lock,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { auth } from '../../firebase';
import type { PageRoute } from '../../data/programPagesData';
import vipHeroImg from '../../assets/images/wbc_vip_service_providers_1798052554381.jpg';
import {
  ALL_50_SERVICE_CATEGORIES,
  DEFAULT_UNCONFIGURED_SETTINGS,
  PROVIDER_BENEFITS,
  PROVIDER_RESPONSIBILITIES,
  REGISTRATION_WORKFLOW_STEPS,
  SERVICE_DEPARTMENTS,
  THREE_LEVEL_FRAMEWORK,
  VIP_BENEFITS,
  VIP_ELIGIBILITY,
  VIP_PORTAL_URL,
  VIP_STATUS_LABELS,
  type MembershipSettings,
  type OfficialProviderRecord,
  type PaymentPurpose,
  type ServiceProviderAppRecord,
  type VipCommissionRecord,
  type VipMembershipRecord,
  type VipNotificationRecord,
  type VipPaymentRecord,
} from '../../data/vipServiceProviderData';
import {
  checkIsVipAdmin,
  fetchActiveOfficialProviders,
  fetchMembershipSettings,
  fetchMyCommissions,
  fetchMyOfficialProviderProfile,
  fetchMyPayments,
  fetchMyProviderApps,
  fetchMyVipMembership,
  fetchMyVipNotifications,
  signInWithGoogleForVip,
  submitPaymentReference,
  submitVipMembershipApplication,
} from '../../data/vipServiceProviderStore';
import {
  CredentialVerificationLookup,
  DigitalVipMembershipCard,
} from './VipCardsAndCertificates';
import { VipServiceProviderApplication } from './VipServiceProviderApplication';
import { VipMemberAndProviderDashboard } from './VipMemberAndProviderDashboard';
import { VipSuperAdminPanel } from './VipSuperAdminPanel';

export type VipPageTab =
  | 'overview'
  | 'categories'
  | 'directory'
  | 'vip'
  | 'apply'
  | 'dashboard'
  | 'verify'
  | 'admin';

interface VipServiceProvidersPageProps {
  onBack: () => void;
  initialTab?: VipPageTab;
  onNavigate?: (page: PageRoute) => void;
}

export function VipServiceProvidersPage({
  onBack,
  initialTab = 'overview',
  onNavigate,
}: VipServiceProvidersPageProps) {
  const [tab, setTab] = useState<VipPageTab>(initialTab);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [settings, setSettings] = useState<MembershipSettings>(DEFAULT_UNCONFIGURED_SETTINGS);
  const [vipMembership, setVipMembership] = useState<VipMembershipRecord | null>(null);
  const [providerApps, setProviderApps] = useState<ServiceProviderAppRecord[]>([]);
  const [officialProvider, setOfficialProvider] = useState<OfficialProviderRecord | null>(null);
  const [directory, setDirectory] = useState<OfficialProviderRecord[]>([]);
  const [payments, setPayments] = useState<VipPaymentRecord[]>([]);
  const [commissions, setCommissions] = useState<VipCommissionRecord[]>([]);
  const [notifications, setNotifications] = useState<VipNotificationRecord[]>([]);

  const [authMsg, setAuthMsg] = useState('');
  const [vipMsg, setVipMsg] = useState('');
  const [savingVip, setSavingVip] = useState(false);

  // Filters
  const [deptFilter, setDeptFilter] = useState('ALL');
  const [catSearch, setCatSearch] = useState('');
  const [dirSearch, setDirSearch] = useState('');
  const [dirCountry, setDirCountry] = useState('');
  const [dirCategory, setDirCategory] = useState('');

  // VIP Application Form
  const [vipForm, setVipForm] = useState({
    fullName: '',
    phone: '',
    whatsapp: '',
    country: 'Pakistan',
    city: '',
    companyName: '',
    designation: '',
    businessRegNo: '',
    supportingDocUrl: '',
    notes: '',
  });

  // Payment Form
  const [payForm, setPayForm] = useState({
    purpose: 'vip_membership' as PaymentPurpose,
    amount: 0,
    method: 'Bank Wire Transfer',
    transactionId: '',
    paymentDate: new Date().toISOString().slice(0, 10),
    receiptUrl: '',
  });

  const initialVerifyCode = useMemo(() => {
    try {
      return new URLSearchParams(window.location.search).get('verify') || '';
    } catch {
      return '';
    }
  }, []);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (initialVerifyCode) {
      setTab('verify');
    }
  }, [initialVerifyCode]);

  const loadPublicData = useCallback(async () => {
    const [cfg, list] = await Promise.all([
      fetchMembershipSettings(),
      fetchActiveOfficialProviders(),
    ]);
    setSettings(cfg);
    setDirectory(list);
    if (cfg.feesConfigured) {
      setPayForm((p) => ({
        ...p,
        amount: p.purpose === 'vip_renewal' ? cfg.vipRenewalAmount : p.purpose === 'provider_registration' ? cfg.providerFeeAmount : cfg.vipFeeAmount,
        method: cfg.paymentMethods[0] || p.method,
      }));
    }
  }, []);

  const loadUserData = useCallback(async (u: User) => {
    const [adminOk, vip, apps, myProv, myPays, myComs, myNotifs] = await Promise.all([
      checkIsVipAdmin(u),
      fetchMyVipMembership(u.uid),
      fetchMyProviderApps(u.uid),
      fetchMyOfficialProviderProfile(u.uid),
      fetchMyPayments(u.uid),
      fetchMyCommissions(u.uid),
      fetchMyVipNotifications(u.uid),
    ]);
    setIsAdmin(adminOk);
    setVipMembership(vip);
    setProviderApps(apps);
    setOfficialProvider(myProv);
    setPayments(myPays);
    setCommissions(myComs);
    setNotifications(myNotifs);
    setVipForm((prev) => ({
      fullName: vip?.fullName || prev.fullName || u.displayName || '',
      phone: vip?.phone || prev.phone,
      whatsapp: vip?.whatsapp || prev.whatsapp,
      country: vip?.country || prev.country || 'Pakistan',
      city: vip?.city || prev.city,
      companyName: vip?.companyName || prev.companyName,
      designation: vip?.designation || prev.designation,
      businessRegNo: vip?.businessRegNo || prev.businessRegNo,
      supportingDocUrl: vip?.supportingDocUrl || prev.supportingDocUrl,
      notes: vip?.notes || prev.notes,
    }));
  }, []);

  useEffect(() => {
    void loadPublicData();
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) {
        void loadUserData(u);
      } else {
        setIsAdmin(false);
        setVipMembership(null);
        setProviderApps([]);
        setOfficialProvider(null);
        setPayments([]);
        setCommissions([]);
        setNotifications([]);
      }
    });
    return () => unsub();
  }, [loadPublicData, loadUserData]);

  const handleSignIn = async () => {
    setAuthMsg('');
    try {
      await signInWithGoogleForVip();
    } catch (err) {
      setAuthMsg(err instanceof Error ? err.message : 'Sign-in cancelled.');
    }
  };

  const handleVipSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      void handleSignIn();
      return;
    }
    setVipMsg('');
    if (!vipForm.fullName.trim() || !vipForm.city.trim()) {
      setVipMsg('Please fill in Full Name and City.');
      return;
    }
    setSavingVip(true);
    try {
      const saved = await submitVipMembershipApplication(user, vipForm, vipMembership);
      setVipMembership(saved);
      setVipMsg(`Presidential VIP application saved! Reference: ${saved.applicationRef}`);
      void loadUserData(user);
    } catch (err) {
      setVipMsg(err instanceof Error ? err.message : 'Failed to submit VIP application.');
    } finally {
      setSavingVip(false);
    }
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setVipMsg('');
    if (!payForm.transactionId.trim()) {
      setVipMsg('Please enter the bank/portal Transaction ID.');
      return;
    }
    setSavingVip(true);
    try {
      const created = await submitPaymentReference(user, {
        applicantName: vipMembership?.fullName || user.displayName || 'WBC Applicant',
        purpose: payForm.purpose,
        amount: Number(payForm.amount) || 0,
        currency: settings.currency,
        method: payForm.method,
        transactionId: payForm.transactionId,
        paymentDate: payForm.paymentDate,
        receiptUrl: payForm.receiptUrl,
      });
      setVipMsg(`Payment reference ${created.paymentRef} submitted for admin verification (never auto-approved).`);
      setPayForm((p) => ({ ...p, transactionId: '', receiptUrl: '' }));
      void loadUserData(user);
    } catch (err) {
      setVipMsg(err instanceof Error ? err.message : 'Could not submit payment reference.');
    } finally {
      setSavingVip(false);
    }
  };

  const filteredDepartments = useMemo(() => {
    const q = catSearch.trim().toLowerCase();
    return SERVICE_DEPARTMENTS.filter((d) => deptFilter === 'ALL' || d.code === deptFilter)
      .map((d) => ({
        ...d,
        categories: q
          ? d.categories.filter((c) => c.title.toLowerCase().includes(q) || String(c.id).includes(q))
          : d.categories,
      }))
      .filter((d) => d.categories.length > 0);
  }, [deptFilter, catSearch]);

  const filteredDirectory = useMemo(() => {
    const q = dirSearch.trim().toLowerCase();
    const ctry = dirCountry.trim().toLowerCase();
    const cat = dirCategory.trim().toLowerCase();
    return directory.filter((p) => {
      if (ctry && !p.country.toLowerCase().includes(ctry)) return false;
      if (cat && !p.approvedCategories.some((c) => c.toLowerCase().includes(cat))) return false;
      if (q) {
        const hay = `${p.companyName} ${p.city} ${p.country} ${p.introduction} ${p.servicesOffered} ${p.approvedCategories.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [directory, dirSearch, dirCountry, dirCategory]);

  const NAV_TABS: { id: VipPageTab; label: string }[] = [
    { id: 'overview', label: 'Overview & Levels' },
    { id: 'categories', label: '50 Categories' },
    { id: 'vip', label: 'Presidential VIP' },
    { id: 'apply', label: 'Become a Provider' },
    { id: 'directory', label: `Global Directory (${directory.length})` },
    { id: 'verify', label: 'Verify Credential' },
    { id: 'dashboard', label: 'My Dashboard' },
    ...(isAdmin ? [{ id: 'admin' as VipPageTab, label: 'Super Admin' }] : []),
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Corporate Hero Banner */}
      <section className="relative bg-[#050f1e] text-white overflow-hidden border-b border-[#c59b38]/40">
        <img
          src={vipHeroImg}
          alt="Global executives collaborating at WBC International summit"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#050f1e] via-[#050f1e]/88 to-[#0b2545]/75"
        />

        <div className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ebd189] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
            <div className="flex flex-wrap items-center gap-2">
              {user ? (
                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs text-slate-200">
                  Signed in: <strong>{user.email}</strong>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleSignIn}
                  className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-xs font-semibold text-white cursor-pointer"
                >
                  Sign In with Google
                </button>
              )}
            </div>
          </div>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c59b38]/20 border border-[#c59b38]/60 text-[#fccd6f] text-xs font-semibold">
              <Crown className="w-3.5 h-3.5" />
              <span>WBC International (Pvt.) Ltd. · Islamabad, Pakistan</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-tight">
              Presidential VIP Membership &amp; Global Official Service Provider Network
            </h1>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Connecting Businesses. Empowering Partnerships. Creating Global Opportunities across 50 official service categories and 100 target countries.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={VIP_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-sm font-bold shadow-lg"
            >
              <span>Register on www.wbcportal.com</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={() => setTab('vip')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 border border-[#ebd189]/50 text-white text-sm font-semibold cursor-pointer"
            >
              <Crown className="w-4 h-4 text-[#fccd6f]" />
              <span>Apply for Presidential VIP</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('apply')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-slate-100 text-sm font-semibold cursor-pointer"
            >
              <Lock className="w-4 h-4 text-[#ebd189]" />
              <span>Service Provider Application</span>
            </button>
          </div>

          {authMsg && <p className="text-xs text-amber-300">{authMsg}</p>}
        </div>
      </section>

      {/* Sub-Navigation Tabs */}
      <div className="sticky top-20 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto py-2">
          {NAV_TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                tab === item.id
                  ? 'bg-[#0a1b34] text-[#ebd189]'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 space-y-10">
        {tab === 'overview' && (
          <div className="space-y-12">
            {/* Unlocked Ecosystem: Referral System & Income Programs */}
            <div className="bg-gradient-to-br from-[#071529] via-[#0B1F3A] to-[#050f1e] text-white rounded-2xl border border-[#c59b38]/60 p-6 sm:p-8 space-y-5 shadow-md">
              <div className="space-y-2 max-w-3xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ebd189] uppercase tracking-wider">
                  <Crown className="w-4 h-4" />
                  <span>Gateway to Referral &amp; Earning Programs</span>
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold">
                  Active Presidential VIP Membership Unlocks WBC&apos;s Full Earning Network
                </h2>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  After obtaining an active Presidential VIP Membership, members qualify to join the <strong>WBC Referral &amp; Bonus System</strong> as well as earning tracks across Coordinators, Ambassadors, Official Service Providers, Investor Collaboration, Global Expo, Conferences/Seminars, Joint Ventures, Franchise Sales, and other commercial programs.
                </p>
                <p className="text-xs sm:text-sm text-[#ebd189] leading-relaxed" dir="rtl">
                  فعال پریزیڈینشل وی آئی پی ممبرشپ کے بعد آپ ریفرل سسٹم، کوآرڈینیٹر، ایمبیسیڈر، آفیشل سروس پرووائیڈر، انویسٹر کولابوریشن، گلوبل ایکسپو، کانفرنسز اور دیگر تمام آمدنی والے پروگراموں میں شامل ہو سکتے ہیں۔
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {(
                  [
                    { label: 'Referral & Bonus Program', route: 'referral-program' },
                    { label: 'Coordinators Program', route: 'coordinators' },
                    { label: 'Ambassadors Program', route: 'ambassadors' },
                    { label: 'Investor Collaboration', route: 'investor-collaboration' },
                    { label: 'Global Expo', route: 'global-expo' },
                    { label: 'Events & Conferences', route: 'events' },
                    { label: 'Joint Ventures', route: 'joint-venture' },
                    { label: 'Franchise Sales', route: 'franchise-sales' },
                  ] as Array<{ label: string; route: PageRoute }>
                ).map((item) =>
                  onNavigate ? (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="px-3.5 py-2 rounded-md bg-white/10 hover:bg-[#c59b38] hover:text-[#050f1e] border border-white/20 text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {item.label} →
                    </button>
                  ) : (
                    <span
                      key={item.route}
                      className="px-3.5 py-2 rounded-md bg-white/10 border border-white/20 text-xs font-semibold"
                    >
                      {item.label}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* 3-Level Framework */}
            <div className="space-y-5">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold text-[#9f791e] uppercase tracking-wider">
                  Structured Global Architecture
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0a1b34] mt-1">
                  3-Level Membership &amp; Service Provider Hierarchy
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {THREE_LEVEL_FRAMEWORK.map((lvl, idx) => (
                  <div
                    key={lvl.level}
                    className={`rounded-2xl p-6 border space-y-3 shadow-sm ${
                      idx === 0
                        ? 'bg-[#0a1b34] text-white border-[#c59b38]'
                        : 'bg-white text-[#0a1b34] border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#c59b38]">
                        {lvl.level}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          idx === 0
                            ? 'bg-[#c59b38]/20 text-[#fccd6f]'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {lvl.badge}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold">{lvl.title}</h3>
                    <p
                      className={`text-sm font-medium leading-relaxed ${
                        idx === 0 ? 'text-[#ebd189]' : 'text-[#9f791e]'
                      }`}
                      dir="rtl"
                    >
                      {lvl.urdu}
                    </p>
                    <p className={`text-xs leading-relaxed ${idx === 0 ? 'text-slate-200' : 'text-slate-600'}`}>
                      {lvl.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div
                dir="rtl"
                className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-950 font-medium"
              >
                اہم اصول: Presidential VIP Membership کو لازمی رکھیں، لیکن VIP ممبرشپ اور Service Provider کی منظوری دو الگ فیصلے ہیں۔
              </div>
            </div>

            {/* Configurable Fee Banner */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold text-[#9f791e] uppercase tracking-wider">
                  Admin-Configurable Fee Schedule
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0a1b34]">
                  {settings.feesConfigured
                    ? `Official Schedule (${settings.currency})`
                    : 'Fees Configured by WBC Super Admin'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {settings.paymentInstructions}
                </p>
              </div>
              {settings.feesConfigured ? (
                <div className="grid grid-cols-3 gap-3 shrink-0 text-center">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] uppercase text-slate-500 font-semibold">VIP Fee</div>
                    <div className="font-mono font-bold text-[#0a1b34]">{settings.currency} {settings.vipFeeAmount}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] uppercase text-slate-500 font-semibold">Renewal</div>
                    <div className="font-mono font-bold text-[#0a1b34]">{settings.currency} {settings.vipRenewalAmount}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[10px] uppercase text-slate-500 font-semibold">Provider</div>
                    <div className="font-mono font-bold text-[#0a1b34]">{settings.currency} {settings.providerFeeAmount}</div>
                  </div>
                </div>
              ) : (
                <a
                  href={VIP_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0a1b34] text-[#ebd189] text-xs font-bold shrink-0"
                >
                  <span>Confirm Fees on www.wbcportal.com</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* 12-Step Workflow */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#0a1b34]">
                12-Step Mandatory Registration Workflow
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {REGISTRATION_WORKFLOW_STEPS.map((text, idx) => (
                  <div key={text} className="p-4 rounded-xl bg-white border border-slate-200 flex items-start gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#0a1b34] text-[#ebd189] text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-medium text-slate-800 leading-relaxed">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Responsibilities & Benefits */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h3 className="text-xl font-bold text-[#0a1b34] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#9f791e]" />
                  <span>Official Service Provider Responsibilities</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {PROVIDER_RESPONSIBILITIES.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#9f791e] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#0a1b34] text-white rounded-2xl p-6 space-y-4 border border-[#c59b38]/40">
                <h3 className="text-xl font-bold text-[#ebd189] flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#fccd6f]" />
                  <span>Approved Provider Benefits</span>
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                  {PROVIDER_BENEFITS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#fccd6f] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {tab === 'categories' && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#9f791e] uppercase tracking-wider">
                  10 Official Departments · 50 Selectable Categories
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0a1b34]">
                  WBC Official Service Provider Categories
                </h2>
              </div>
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={catSearch}
                  onChange={(e) => setCatSearch(e.target.value)}
                  placeholder="Search 50 categories..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 bg-white text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setDeptFilter('ALL')}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                  deptFilter === 'ALL'
                    ? 'bg-[#0a1b34] text-[#ebd189] border-[#0a1b34]'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                All (50)
              </button>
              {SERVICE_DEPARTMENTS.map((d) => (
                <button
                  key={d.code}
                  type="button"
                  onClick={() => setDeptFilter(d.code)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                    deptFilter === d.code
                      ? 'bg-[#0a1b34] text-[#ebd189] border-[#0a1b34]'
                      : 'bg-white text-slate-700 border-slate-200'
                  }`}
                >
                  {d.code}. {d.shortTitle}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredDepartments.map((dept) => (
                <div key={dept.code} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <h3 className="font-bold text-[#0a1b34]">
                      {dept.code}. {dept.title}
                    </h3>
                    <span className="text-[11px] font-mono text-[#9f791e] font-semibold">
                      {dept.categories.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {dept.categories.map((cat) => (
                      <div
                        key={cat.id}
                        className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 flex items-start gap-2"
                      >
                        <span className="font-mono font-bold text-[#9f791e] shrink-0">
                          {String(cat.id).padStart(2, '0')}
                        </span>
                        <span className="font-medium leading-snug">{cat.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'vip' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-[#0a1b34] text-white rounded-2xl p-6 space-y-4 border border-[#c59b38]/40">
                  <h3 className="font-display text-xl font-bold text-[#ebd189]">
                    Presidential VIP Benefits
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-200">
                    {VIP_BENEFITS.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#fccd6f] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                  <h4 className="font-bold text-[#0a1b34]">Eligibility Requirements</h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {VIP_ELIGIBILITY.map((e) => (
                      <li key={e}>• {e}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                {vipMembership && (
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[#0a1b34]">
                        Application Ref: <span className="font-mono">{vipMembership.applicationRef}</span>
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${VIP_STATUS_LABELS[vipMembership.status].color}`}>
                        {VIP_STATUS_LABELS[vipMembership.status].label}
                      </span>
                    </div>
                    <DigitalVipMembershipCard member={vipMembership} />
                  </div>
                )}

                {vipMsg && (
                  <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800">
                    {vipMsg}
                  </div>
                )}

                <form onSubmit={handleVipSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#0a1b34]">
                      {vipMembership ? 'Update / Renew Presidential VIP Profile' : 'Presidential VIP Membership Application'}
                    </h3>
                    <a href={VIP_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-[#9f791e] font-semibold underline">
                      Or Register at wbcportal.com
                    </a>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <input required placeholder="Full Name *" value={vipForm.fullName} onChange={(e) => setVipForm({ ...vipForm, fullName: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                    <input placeholder="Company / Agency Name" value={vipForm.companyName} onChange={(e) => setVipForm({ ...vipForm, companyName: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                    <input placeholder="Designation / Position" value={vipForm.designation} onChange={(e) => setVipForm({ ...vipForm, designation: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                    <input placeholder="Business Reg. Number" value={vipForm.businessRegNo} onChange={(e) => setVipForm({ ...vipForm, businessRegNo: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                    <input required placeholder="Country *" value={vipForm.country} onChange={(e) => setVipForm({ ...vipForm, country: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                    <input required placeholder="City *" value={vipForm.city} onChange={(e) => setVipForm({ ...vipForm, city: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                    <input placeholder="Phone Number" value={vipForm.phone} onChange={(e) => setVipForm({ ...vipForm, phone: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                    <input placeholder="WhatsApp Number" value={vipForm.whatsapp} onChange={(e) => setVipForm({ ...vipForm, whatsapp: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                    <input placeholder="Supporting Document HTTPS URL" value={vipForm.supportingDocUrl} onChange={(e) => setVipForm({ ...vipForm, supportingDocUrl: e.target.value })} className="sm:col-span-2 px-3 py-2 border border-slate-300 rounded-lg" />
                    <textarea rows={2} placeholder="Brief business introduction / notes" value={vipForm.notes} onChange={(e) => setVipForm({ ...vipForm, notes: e.target.value })} className="sm:col-span-2 px-3 py-2 border border-slate-300 rounded-lg" />
                  </div>
                  <button type="submit" disabled={savingVip} className="px-6 py-2.5 rounded-lg bg-[#0a1b34] hover:bg-[#132f57] text-[#ebd189] font-bold cursor-pointer disabled:opacity-50">
                    {user ? (savingVip ? 'Saving...' : 'Submit VIP Application') : 'Sign In & Submit VIP Application'}
                  </button>
                </form>

                {user && (
                  <form onSubmit={handlePaymentSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 text-xs">
                    <h4 className="text-base font-bold text-[#0a1b34]">Submit Payment Reference (No Card Numbers / CVV)</h4>
                    <p className="text-slate-600">
                      Never enter card numbers, CVV codes, or payment passwords. Submitting a receipt places your payment in <strong>Under Review</strong> until verified by WBC Admin.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <select value={payForm.purpose} onChange={(e) => setPayForm({ ...payForm, purpose: e.target.value as PaymentPurpose })} className="px-3 py-2 border border-slate-300 rounded-lg bg-white">
                        <option value="vip_membership">Presidential VIP Membership</option>
                        <option value="vip_renewal">VIP Membership Renewal</option>
                        <option value="provider_registration">Service Provider Fee</option>
                      </select>
                      <input type="number" min="0" step="0.01" placeholder={`Amount (${settings.currency})`} value={payForm.amount} onChange={(e) => setPayForm({ ...payForm, amount: Number(e.target.value) })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                      <select value={payForm.method} onChange={(e) => setPayForm({ ...payForm, method: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg bg-white">
                        {settings.paymentMethods.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                      <input required placeholder="Transaction / Transfer ID *" value={payForm.transactionId} onChange={(e) => setPayForm({ ...payForm, transactionId: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                      <input type="date" value={payForm.paymentDate} onChange={(e) => setPayForm({ ...payForm, paymentDate: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                      <input placeholder="Receipt HTTPS URL (optional)" value={payForm.receiptUrl} onChange={(e) => setPayForm({ ...payForm, receiptUrl: e.target.value })} className="px-3 py-2 border border-slate-300 rounded-lg" />
                    </div>
                    <button type="submit" disabled={savingVip} className="px-5 py-2.5 rounded-lg bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] font-bold cursor-pointer">
                      Submit Payment Reference
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {tab === 'apply' && (
          <VipServiceProviderApplication
            user={user}
            vipMembership={vipMembership}
            onSignIn={() => void handleSignIn()}
            onGoToVipTab={() => setTab('vip')}
            onSubmitted={() => {
              if (user) void loadUserData(user);
            }}
          />
        )}

        {tab === 'directory' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#9f791e] uppercase tracking-wider">
                Public Verified Listings Only
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0a1b34]">
                Global Official Service Provider Directory
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-white p-4 rounded-xl border border-slate-200 text-xs">
              <input placeholder="Search company, city, services..." value={dirSearch} onChange={(e) => setDirSearch(e.target.value)} className="px-3 py-2.5 border border-slate-300 rounded-lg" />
              <input placeholder="Filter by country..." value={dirCountry} onChange={(e) => setDirCountry(e.target.value)} className="px-3 py-2.5 border border-slate-300 rounded-lg" />
              <select value={dirCategory} onChange={(e) => setDirCategory(e.target.value)} className="px-3 py-2.5 border border-slate-300 rounded-lg bg-white">
                <option value="">All 50 Service Categories</option>
                {ALL_50_SERVICE_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.title}>{c.id}. {c.title}</option>
                ))}
              </select>
            </div>

            {filteredDirectory.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
                <Globe2 className="w-10 h-10 text-[#9f791e] mx-auto" />
                <h3 className="font-bold text-[#0a1b34]">No Approved Providers Matching Filters Yet</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Only verified and approved Presidential VIP Members who pass independent Service Provider review appear publicly in this directory.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredDirectory.map((p) => (
                  <article key={p.id} className="bg-white border border-slate-200 hover:border-[#c59b38] rounded-xl p-5 space-y-3 transition-colors">
                    <div className="flex items-start gap-3">
                      {p.logoUrl ? (
                        <img src={p.logoUrl} alt={p.companyName} referrerPolicy="no-referrer" className="w-12 h-12 rounded-lg object-contain border border-slate-200 bg-white shrink-0" />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-[#0a1b34] text-[#ebd189] flex items-center justify-center shrink-0">
                          <Building2 className="w-6 h-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="font-bold text-[#0a1b34] truncate">{p.companyName}</h3>
                        <p className="text-xs text-slate-500">{p.city}, {p.country}</p>
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 mt-0.5">
                          <ShieldCheck className="w-3 h-3" /> WBC Verified Official Provider
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{p.introduction}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.approvedCategories.slice(0, 3).map((cat) => (
                        <span key={cat} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-[#0a1b34]">
                          {cat}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-mono text-[10px] text-slate-500">{p.certificateCode}</span>
                      {p.website && (
                        <a href={p.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#9f791e] hover:underline">
                          Website <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'verify' && <CredentialVerificationLookup initialCode={initialVerifyCode} />}

        {tab === 'dashboard' && (
          user ? (
            <VipMemberAndProviderDashboard
              vipMembership={vipMembership}
              providerApps={providerApps}
              officialProvider={officialProvider}
              payments={payments}
              commissions={commissions}
              notifications={notifications}
              settings={settings}
              onRefresh={() => void loadUserData(user)}
              onGoToTab={(t) => setTab(t)}
            />
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-4">
              <Crown className="w-10 h-10 text-[#9f791e] mx-auto" />
              <h3 className="text-xl font-bold text-[#0a1b34]">Sign In to Access Your VIP &amp; Provider Dashboard</h3>
              <button type="button" onClick={handleSignIn} className="px-6 py-2.5 rounded-lg bg-[#0a1b34] text-[#ebd189] text-sm font-semibold cursor-pointer">
                Sign In with Google
              </button>
            </div>
          )
        )}

        {tab === 'admin' && isAdmin && user && (
          <VipSuperAdminPanel
            adminUser={user}
            settings={settings}
            onSettingsSaved={() => void loadPublicData()}
          />
        )}
      </div>
    </div>
  );
}
