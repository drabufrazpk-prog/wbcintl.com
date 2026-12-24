import conferenceImg from '../assets/images/wbc_leadership_conference_1797959560059.jpg';
import expoImg from '../assets/images/wbc_international_expo_1797959558361.jpg';

export const PORTAL_BASE_URL = 'https://www.wbcportal.com';

const PORTAL_SECTION_PATHS: Record<string, string> = {
  membership: '/membership',
  'discount-card': '/membership',
  advertise: '/advertise',
  advertising: '/advertise',
  'ad-booking': '/advertise',
  marketplace: '/marketplace',
  'global-mart': '/marketplace',
  exhibition: '/exhibition',
  jobs: '/jobs',
  employers: '/employers',
  'jobs-info': '/jobs-info',
  'life-partner': '/life-partner',
  'life-partner-info': '/life-partner-info',
  'innovation-forum': '/innovation-forum',
  'student-innovation': '/innovation-forum',
  'student-internship': '/student-internship',
  events: '/events',
};

export const portalLink = (section?: string, params?: Record<string, string>) => {
  const key = section ? section.trim().toLowerCase() : '';
  const path = PORTAL_SECTION_PATHS[key] ?? '';
  const base = `${PORTAL_BASE_URL}${path}`;
  if (!params || Object.keys(params).length === 0) return base;
  const qs = new URLSearchParams(params).toString();
  return qs ? `${base}?${qs}` : base;
};

export const ASSETS = {
  logo: '/assets/aistudio/logo_last_cdfab8b2.png',
  qr: '/assets/aistudio/QR_WBC_e58710b4.jpeg',
  video: '/assets/aistudio/WBC_International_video_creation_202609082148_28d69d46.mp4',
  worldMap:
    '/assets/aistudio/vMhMSn1Yld37yQCLFYoqgLtHHYdV867sv64P5zpKsxtdHeusEM2HM8MPjn1beWiaw5dqGjq1zRcSpgRZ6nL4puTv5Ms5b6pJfunR-hThU7fyS8mQIV0rByYn0ZtZ-TCw8ncrVarTrW7V0ewkM9HMvUgtTiPhLg_N9iEhAJiU_QU_2c7291a9.jpg',
  expo2027: '/assets/aistudio/Expo_2027_47500ef1.webp',
  leadership2027: '/assets/aistudio/Ldership_Compitiion_0d38a277.webp',
  cardYouth: '/assets/aistudio/Youth__Student_caed_6949d764.webp',
  cardWomen: '/assets/aistudio/Women.100__00717357.webp',
  cardBusiness: '/assets/aistudio/Business_Card_e19de8cd.webp',
  cardCeo: '/assets/aistudio/Ceo_card_41322ca7.webp',
  cardCeoPkr: '/assets/aistudio/CEO___Exective_Card_4f127bcc.webp',
  cardPresidential: '/assets/aistudio/VIP_card_bffaa59f.webp',
  membershipPdf2027: '/assets/aistudio/WBC_Global_Business_Membership_2027_d6d75fff.pdf',
};

export const PEXELS_REFERENCE_VIDEO =
  'https://www.pexels.com/video/colorful-array-of-international-flags-indoors-35559231/';
export const PEXELS_FLAGS_VIDEO_MP4 =
  'https://videos.pexels.com/video-files/35559231/15067023_2560_1440_30fps.mp4';

export interface MembershipPrivilege {
  title: string;
  urduTitle: string;
  description: string;
  urduDescription: string;
}

export interface MembershipTier {
  id: string;
  sectionCode: string;
  name: string;
  urduName: string;
  shortName: string;
  subtitle: string;
  image?: string;
  pkrImage?: string;
  pkrFee: string;
  usdFee: string;
  eurFee: string;
  gbpFee: string;
  feeNote?: string;
  targetAudience: string;
  benefits: string[];
  pdfPrivileges: MembershipPrivilege[];
  featured?: boolean;
  tierType: 'flagship' | 'corporate';
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'youth-student',
    sectionCode: '7.1',
    name: 'Global Youth & Student Card',
    urduName: 'ڈبلیو بی سی گلوبل یوتھ اینڈ اسٹوڈنٹ کارڈ',
    shortName: 'Youth & Student',
    subtitle: 'Learn • Empower • Grow Globally',
    image: ASSETS.cardYouth,
    pkrFee: 'PKR 10,000',
    usdFee: 'US$50',
    eurFee: '€50',
    gbpFee: '£50',
    feeNote: 'Male & Female / Year',
    targetAudience: 'University and college students, recent graduates, and emerging youth leaders seeking global education, mentorship, and career growth.',
    benefits: [
      'Education & Skills Discounts: 5% to 20% fee concessions at partner universities, colleges, IT bootcamps, and language academies.',
      'Internships & Job Placement: Direct access to paid and unpaid internships and entry-level placements at WBC partner companies.',
      'Mentorship & Global Youth Forums: Career counseling from industry leaders, scholarship workshops, youth expos, and networking events.',
      'Daily Student Savings: Member discounts on books, stationery, transport, cafes, restaurants, sports gear, and mobile accessories.',
      'Digital Membership ID card with QR verification & Free Entry to all WBC Exhibitions & Expos.',
    ],
    pdfPrivileges: [
      {
        title: 'Education & Skills Discounts',
        urduTitle: 'تعلیمی و اسکلز ڈسکاؤنٹ',
        description: '5% to 20% fee concessions at partner universities, colleges, IT bootcamps, language academies, IELTS/PTE, and professional certifications.',
        urduDescription: 'پارٹنر یونیورسٹیز، کالجز، آئی ٹی بوٹ کیمپس، لینگویج اکیڈمیز، IELTS/PTE اور پروفیشنل سرٹیفکیشنز کی فیس میں 5% سے 20% تک خصوصی رعایت۔',
      },
      {
        title: 'Internships & Job Placement',
        urduTitle: 'انٹرن شپ اور جاب پلیسمنٹ',
        description: 'Direct access to paid and unpaid internships and entry-level career placements at WBC partner companies.',
        urduDescription: 'WBC کے پارٹنر کارپوریٹ اداروں اور کمپنیوں میں پیڈ اور نان پیڈ انٹرن شپس اور کیریئر مواقع تک براہ راست رسائی۔',
      },
      {
        title: 'Mentorship & Global Youth Forums',
        urduTitle: 'ماہرین کی مینٹورشپ اور عالمی یوتھ فورمز',
        description: 'Career counseling from industry leaders, scholarship workshops, youth expos, and international student networking events.',
        urduDescription: 'کامیاب کاروباری رہنماؤں سے کیریئر کونسلنگ، اسکالرشپ ورکشاپس، یوتھ ایکسپوز اور بین الاقوامی اسٹوڈنٹ نیٹ ورکنگ ایونٹس۔',
      },
      {
        title: 'Daily Student Savings',
        urduTitle: 'روزمرہ بچت اور لائف اسٹائل',
        description: 'Member discounts on books, stationery, transport, cafes, restaurants, sports gear, and mobile accessories.',
        urduDescription: 'کتابوں، اسٹیشنری، ٹرانسپورٹ، کیفے، ریسٹورنٹس، اسپورٹس اور موبائل ایسیسریز پر ممبر ڈسکاؤنٹ۔',
      },
    ],
    featured: true,
    tierType: 'flagship',
  },
  {
    id: 'women-empowerment',
    sectionCode: '7.2',
    name: 'Global Women Empowerment Card',
    urduName: 'ڈبلیو بی سی ویمن امپاورمنٹ بزنس کارڈ',
    shortName: 'Women Empowerment',
    subtitle: 'Women in Business & Global Leadership',
    image: ASSETS.cardWomen,
    pkrFee: 'PKR 15,000',
    usdFee: 'US$100',
    eurFee: '€100',
    gbpFee: '£100',
    targetAudience: 'Women in business, corporate leaders, entrepreneurs, and professionals seeking global growth and empowerment.',
    benefits: [
      'Women Entrepreneurship & B2B Support: Brand development, e-commerce enablement, digital marketing, and direct B2B buyer connections.',
      'Trade Exhibitions & Stalls: Subsidized exhibition stalls at national and international Women Expos and trade fairs.',
      'International Women Delegations: Participation in global women business delegations, executive training, and grant/financing guidance.',
      'Fashion, Wellness & Family Discounts: Special privileges at boutiques, beauty salons, jewelry stores, kids’ care brands, and partner hospitals.',
      'Digital Membership ID card with QR verification & Free Entry to all WBC Exhibitions & Expos.',
    ],
    pdfPrivileges: [
      {
        title: 'Women Entrepreneurship & B2B Support',
        urduTitle: 'ویمن انٹرپرینیورشپ اور B2B سپورٹ',
        description: 'Brand development, e-commerce enablement, digital marketing, and direct connections with B2B buyers worldwide.',
        urduDescription: 'خواتین کے کاروبار کی برانڈنگ، ای کامرس، ڈیجیٹل مارکیٹنگ اور عالمی B2B خریداروں سے براہ راست روابط۔',
      },
      {
        title: 'Trade Exhibitions & Stalls',
        urduTitle: 'تجارتی نمائشیں اور اسٹالز',
        description: 'Subsidized exhibition stalls at national and international Women Expos and trade fairs.',
        urduDescription: 'قومی اور بین الاقوامی ویمن ایکسپوز اور تجارتی میلوں میں مصنوعات کی نمائش کے لیے خصوصی رعایت پر اسٹالز۔',
      },
      {
        title: 'International Women Delegations',
        urduTitle: 'بین الاقوامی ویمن ڈیلیگیشنز',
        description: 'Participation in global women business delegations, executive training sessions, and grant/financing guidance.',
        urduDescription: 'عالمی سطح پر خواتین کاروباری وفود میں شمولیت، لیڈرشپ ٹریننگ سیشنز اور گرانٹس / فنانسنگ رہنمائی۔',
      },
      {
        title: 'Fashion, Wellness & Family Discounts',
        urduTitle: 'فیشن، سیلون اور فیملی ڈسکاؤنٹ',
        description: 'Special privileges at boutiques, beauty salons, jewelry stores, kids’ care brands, and partner hospitals.',
        urduDescription: 'لیڈیز ملبوسات، بوتیک، بیوٹی سیلونز، جیولری، بچوں کی مصنوعات اور ہسپتالوں میں خصوصی رعایت۔',
      },
    ],
    featured: true,
    tierType: 'flagship',
  },
  {
    id: 'business-development',
    sectionCode: '7.3',
    name: 'Global Business Development Card',
    urduName: 'ڈبلیو بی سی گلوبل بزنس ڈیولپمنٹ ممبرشپ کارڈ',
    shortName: 'Business Development',
    subtitle: 'Connect • Expand • Succeed Worldwide',
    image: ASSETS.cardBusiness,
    pkrFee: 'PKR 25,000',
    usdFee: 'US$150',
    eurFee: '€150',
    gbpFee: '£150',
    targetAudience: 'Corporate companies, SMEs, business professionals, entrepreneurs, company directors, and executives.',
    benefits: [
      'Eligibility & Target Audience: Ideal for corporate companies, SMEs, business professionals, entrepreneurs, company directors, and executives.',
      'B2B Networking & Matchmaking: Direct B2B meetings with domestic and international corporations, importers, exporters, and distributors.',
      'International Trade Delegations & Expos: Official delegate participation in outbound trade missions, global expos, and industrial conferences.',
      'Corporate Directory & Joint Ventures: Verified listing in the WBC Global Business Directory, JV matchmaking, and corporate hotel/travel discounts.',
      'Digital Membership ID card with QR verification & Free Entry to all WBC Exhibitions & Expos.',
    ],
    pdfPrivileges: [
      {
        title: 'Eligibility & Target Audience',
        urduTitle: 'اہلیت',
        description: 'Ideal for corporate companies, SMEs, business professionals, entrepreneurs, company directors, and executives.',
        urduDescription: 'کارپوریٹ کمپنیوں، ایس ایم ایز، بزنس پروفیشنلز، انٹرپرینیورز، کمپنی ڈائریکٹرز اور ایگزیکٹوز کے لیے موزوں۔',
      },
      {
        title: 'B2B Networking & Matchmaking',
        urduTitle: 'B2B بزنس نیٹ ورکنگ اور میچ میکنگ',
        description: 'Direct B2B meetings with domestic and international corporations, importers, exporters, and distributors.',
        urduDescription: 'مقامی اور بین الاقوامی کمپنیوں، امپورٹرز، ایکسپورٹرز اور ڈسٹری بیوٹرز کے ساتھ براہ راست B2B ملاقاتیں۔',
      },
      {
        title: 'International Trade Delegations & Expos',
        urduTitle: 'بین الاقوامی تجارتی وفود اور ایکسپوز',
        description: 'Official delegate participation in outbound trade missions, global expos, and industrial conferences.',
        urduDescription: 'مختلف ممالک کے کاروباری دوروں، عالمی نمائشوں، کانفرنسز اور بزنس سمٹس میں بطور آفیشل ممبر شمولیت۔',
      },
      {
        title: 'Corporate Directory & Joint Ventures',
        urduTitle: 'کارپوریٹ پروموشن اور جوائنٹ وینچرز',
        description: 'Verified listing in the WBC Global Business Directory, joint-venture matchmaking, and corporate hotel/travel discounts.',
        urduDescription: 'WBC بزنس ڈائریکٹری میں کمپنی کی شمولیت، جوائنٹ وینچرز اور کارپوریٹ ٹریول / ہوٹل ڈسکاؤنٹ۔',
      },
    ],
    featured: true,
    tierType: 'flagship',
  },
  {
    id: 'ceo-executive',
    sectionCode: '7.4',
    name: 'CEO & Executive Membership',
    urduName: 'ڈبلیو بی سی گلوبل سی ای او اینڈ ایگزیکٹو کارڈ',
    shortName: 'CEO & Executive',
    subtitle: 'Exclusively for Industry Leaders',
    image: ASSETS.cardCeo,
    pkrImage: ASSETS.cardCeoPkr,
    pkrFee: 'PKR 45,000',
    usdFee: 'US$250',
    eurFee: '€250',
    gbpFee: '£250',
    targetAudience: 'Corporate directors, CEOs, senior executives, business leaders, industry executive directors, chairmen, and large industrial enterprises.',
    benefits: [
      'Exclusively for Industry Leaders: Tailored for corporate directors, CEOs, senior executives, chairmen, and large industrial enterprises.',
      'High-Level Delegations & Chambers Access: Priority participation in senior-level trade delegations, chambers of commerce, and executive forums.',
      'Strategic Partnerships & Investment: Direct matchmaking with multinational corporations, international investors, and regional franchises.',
      'Global Expos & Executive Privileges: Opportunities as a panelist/speaker at global summits plus priority hotel, airline, and clinic discounts.',
      'Digital Membership ID card with QR verification & Free Entry to all WBC Exhibitions & Expos.',
    ],
    pdfPrivileges: [
      {
        title: 'Exclusively for Industry Leaders',
        urduTitle: 'صنعتی رہنماؤں کے لیے مخصوص',
        description: 'Tailored for corporate directors, CEOs, senior executives, business leaders, chairmen, and large industrial enterprises.',
        urduDescription: 'کارپوریٹ ڈائریکٹرز، سی ای اوز، سینئر ایگزیکٹوز، بزنس لیڈرز، چیئرمینز اور بڑی صنعتوں کے سربراہان کے لیے۔',
      },
      {
        title: 'High-Level Delegations & Chambers Access',
        urduTitle: 'اعلیٰ سطحی وفود اور چیمبرز تک رسائی',
        description: 'Priority participation in senior-level international trade delegations, chambers of commerce, and executive forums.',
        urduDescription: 'بین الاقوامی تجارتی وفود، چیمبرز آف کامرس اور ایگزیکٹو بزنس فورمز میں ترجیحی شرکت۔',
      },
      {
        title: 'Strategic Partnerships & Investment',
        urduTitle: 'اسٹریٹجک شراکت داری اور سرمایہ کاری',
        description: 'Direct matchmaking with multinational corporations, international investors, industrial ventures, and regional franchises.',
        urduDescription: 'ملٹی نیشنل کمپنیوں، بین الاقوامی سرمایہ کاروں، صنعتی منصوبوں اور علاقائی فرنچائزز کے ساتھ براہ راست روابط۔',
      },
      {
        title: 'Global Expos & Executive Privileges',
        urduTitle: 'عالمی سمٹس اور ایگزیکٹو مراعات',
        description: 'Opportunities as a panelist/speaker at global summits alongside priority discounts at partner hotels, airlines, and clinics.',
        urduDescription: 'بین الاقوامی نمائشوں میں بطور اسپیکر/پینلسٹ شمولیت اور پارٹنر ہوٹلز، ایئر لائنز و ہیلتھ چیک اپس پر خصوصی رعایت۔',
      },
    ],
    featured: true,
    tierType: 'flagship',
  },
  {
    id: 'presidential-vip',
    sectionCode: '7.5',
    name: 'Presidential VIP Membership',
    urduName: 'ڈبلیو بی سی گلوبل پریزیڈنشل وی آئی پی کارڈ',
    shortName: 'Presidential VIP',
    subtitle: 'Highest Tier of Global Privileges',
    image: ASSETS.cardPresidential,
    pkrFee: 'PKR 85,000',
    usdFee: 'US$495',
    eurFee: '€495',
    gbpFee: '£495',
    targetAudience: 'Presidential & VIP members, global leaders, distinguished executives, and visionary entrepreneurs.',
    benefits: [
      'Presidential & VIP Distinction: Exclusively for presidential & VIP members, global leaders, distinguished executives, and visionary entrepreneurs.',
      'Global Investor & Project Collaboration Program: Priority inclusion for verified investor-project matching, private investment meeting coordination, consultancy & deal-facilitation support.',
      'VIP Global Delegations & Leadership: Leadership roles in flagship international trade delegations and VIP access to diplomatic & business forums.',
      'Global Investment, JVs & Master Franchises: Direct B2B partnerships with multinational boards, institutional investors, and master franchise programs.',
      'Keynote Representation & Premium Privileges: Keynote speaker/VIP pavilion access at global expos, plus elite 5-star hotel, airline, and health discounts.',
      'Digital Membership ID card with QR verification & Free Entry to all WBC Exhibitions & Expos.',
    ],
    pdfPrivileges: [
      {
        title: 'Presidential & VIP Distinction',
        urduTitle: 'پریزیڈنشل اور وی آئی پی اعزاز',
        description: 'Exclusively for presidential & VIP members, global leaders, distinguished executives, and visionary entrepreneurs.',
        urduDescription: 'صرف پریزیڈنشل اور وی آئی پی ممبران، عالمی رہنماؤں، ممتاز ایگزیکٹوز اور وژنری انٹرپرینیورز کے لیے۔',
      },
      {
        title: 'Global Investor & Project Collaboration Program',
        urduTitle: 'گلوبل انویسٹر اور پروجیکٹ کولیابوریشن پروگرام',
        description: 'Priority inclusion for verified investor-project matching, project evaluation consultancy, private investment meeting coordination, and written deal-facilitation support.',
        urduDescription: 'مصدقہ انویسٹر-پروجیکٹ میچنگ، پروجیکٹ جائزہ کنسلٹنسی، نجی سرمایہ کاری میٹنگ کوآرڈینیشن اور معاہدہ سہولت کاری میں ترجیحی شمولیت۔',
      },
      {
        title: 'VIP Global Delegations & Leadership',
        urduTitle: 'وی آئی پی گلوبل ڈیلیگیشنز اور قیادت',
        description: 'Leadership roles in flagship international trade delegations and VIP access to global diplomatic and business forums.',
        urduDescription: 'اعلیٰ سطحی بین الاقوامی تجارتی وفود کی قیادت اور عالمی سفارتی و بزنس فورمز میں VIP رسائی۔',
      },
      {
        title: 'Global Investment, JVs & Master Franchises',
        urduTitle: 'عالمی سرمایہ کاری، جوائنٹ وینچرز اور ماسٹر فرنچائزز',
        description: 'Direct B2B partnerships with multinational boards, institutional investors, and country master franchise programs.',
        urduDescription: 'ملٹی نیشنل کمپنیوں، سرمایہ کاروں اور کنٹری ماسٹر فرنچائز پروگرامز کے ساتھ براہ راست شراکت داری۔',
      },
      {
        title: 'Keynote Representation & Premium Privileges',
        urduTitle: 'کلیدی نمائندگی اور پریمیم مراعات',
        description: 'Keynote speaker/VIP pavilion access at global expos, plus elite corporate & family discounts at 5-star hotels, airlines, and executive health centers.',
        urduDescription: 'عالمی ایکسپوز میں بطور کلیدی مقرر/VIP پویلین سہولت، فائیو اسٹار ہوٹلز، ایئر لائنز اور ایگزیکٹو ہیلتھ چیک اپس پر اعلیٰ ترین رعایت۔',
      },
    ],
    featured: true,
    tierType: 'flagship',
  },
];

export const KEY_MEMBERSHIP_BENEFITS_2027 = [
  { num: '01', en: 'Global Business Networking & Corporate Connections', ur: 'گلوبل بزنس نیٹ ورکنگ اور کارپوریٹ روابط' },
  { num: '02', en: 'International B2B Meetings & Business Matchmaking', ur: 'انٹرنیشنل B2B میٹنگز اور بزنس میچ میکنگ' },
  { num: '03', en: 'Global Business Directory Listing', ur: 'گلوبل بزنس ڈائریکٹری میں مستند شمولیت' },
  { num: '04', en: 'International Business Promotion & Branding', ur: 'بین الاقوامی بزنس پروموشن اور برانڈنگ' },
  { num: '05', en: 'Trade, Import & Export Networking', ur: 'تجارت، امپورٹ اور ایکسپورٹ نیٹ ورکنگ' },
  { num: '06', en: 'Startup Development & Entrepreneur Support', ur: 'اسٹارٹ اپ ڈیولپمنٹ اور انٹرپرینیور سپورٹ' },
  { num: '07', en: 'Investor Connections & Joint Venture Opportunities', ur: 'سرمایہ کاروں سے روابط اور جوائنٹ وینچر کے مواقع' },
  { num: '08', en: 'International Conferences, Summits & Exhibitions (Expos)', ur: 'بین الاقوامی کانفرنسز، سمٹس اور نمائشیں (Expos)' },
  { num: '09', en: 'Business Delegations & Networking Events', ur: 'بزنس ڈیلیگیشنز (تجارتی وفود) اور نیٹ ورکنگ ایونٹس' },
  { num: '10', en: 'Professional Training, Consultancy & IT Support', ur: 'پروفیشنل ٹریننگ، کنسلٹنسی اور آئی ٹی سپورٹ' },
  { num: '11', en: 'Corporate Partnerships & Business Collaboration', ur: 'کارپوریٹ پارٹنرشپس اور عالمی کاروباری اشتراک' },
  { num: '12', en: 'Selected Member Discounts (5% to 20%) & Privileges', ur: 'منتخب ممبر ڈسکاؤنٹس (5% تا 20%) اور خصوصی مراعات تک رسائی' },
];

export const MEMBERSHIP_INSTRUCTIONS_2027 = [
  {
    step: '1',
    title: 'Select Category',
    urduTitle: 'کیٹیگری کا انتخاب',
    en: 'Choose the membership tier that matches your profile (Youth/Student, Women Empowerment, Business Development, CEO & Executive, or Presidential VIP).',
    ur: 'اپنی پروفائل کے مطابق موزوں ممبرشپ کارڈ کا انتخاب کریں۔',
  },
  {
    step: '2',
    title: 'Submit Application & KYC',
    urduTitle: 'درخواست اور تصدیق',
    en: 'Complete registration via www.wbcportal.com or contact your Country Coordinator with valid ID/Passport, photo, and company details (if applicable).',
    ur: 'ویب سائٹ یا اپنے کنٹری کوآرڈینیٹر کے ذریعے شناختی دستاویزات، تصویر اور کاروباری تفصیلات جمع کرائیں۔',
  },
  {
    step: '3',
    title: 'Fee Payment & Activation',
    urduTitle: 'فیس کی ادائیگی اور اجراء',
    en: 'Annual fees are payable in PKR (Pakistan) or US$ (International). Upon verification, your official Member ID and QR-enabled card are issued.',
    ur: 'سالانہ فیس پاکستانی روپے یا امریکی ڈالر میں ادا کریں۔ تصدیق کے بعد آپ کا آفیشل ممبر آئی ڈی اور کیو آر کوڈ والا کارڈ جاری کیا جائے گا۔',
  },
  {
    step: '4',
    title: 'Redeeming Benefits',
    urduTitle: 'مراعات کا حصول',
    en: 'Present your active WBC Card at partner organizations to claim 5%–20% discounts and access B2B meetings, expos, and delegations. Cards are valid for 1 year and are non-transferable.',
    ur: '5% سے 20% رعایت، B2B میٹنگز اور نمائشوں میں شرکت کے لیے پارٹنر اداروں پر اپنا فعال کارڈ دکھائیں۔ کارڈ ایک سال کے لیے کارآمد اور ناقابل انتقال ہے۔',
  },
];

export const DISCOUNT_SECTORS_2027 = [
  {
    sector: 'Healthcare & Medical',
    urSector: 'صحت اور میڈیکل',
    services: 'Private hospitals, lab tests, diagnostic centers, dental & eye clinics, physiotherapy, and pharmacies.',
    urServices: 'نجی ہسپتال، لیبارٹری ٹیسٹس، ڈائیگناسٹک سینٹرز، ڈینٹل و آئی کلینکس، فزیوتھراپی اور فارمیسیز۔',
    discount: '5%–20%',
  },
  {
    sector: 'Optical Shops & Eyewear',
    urSector: 'آپٹیکل شاپس اور عینکیں',
    services: 'Optical shops, prescription glasses, designer sunglasses, contact lenses, eye-testing labs, and vision care centers.',
    urServices: 'آپٹیکل شاپس، نظر کے چشمے، سن گلاسز، کانٹیکٹ لینز، آئی ٹیسٹنگ لیبز اور وژن کیئر سینٹرز۔',
    discount: '5%–20%',
  },
  {
    sector: 'Ladies Fashion & Wellness',
    urSector: 'لیڈیز فیشن اور ویلنس',
    services: 'Ladies apparel, boutiques, designer stores, beauty salons, cosmetics, and fitness clubs.',
    urServices: 'لیڈیز ملبوسات، بوتیک، ڈیزائنر اسٹورز، بیوٹی سیلونز، کاسمیٹکس اور فٹنس کلبز۔',
    discount: '5%–20%',
  },
  {
    sector: 'Kids Products & Care',
    urSector: 'بچوں کی مصنوعات و کیئر',
    services: 'Kids’ garments, toys, books, stationery, baby gear, and Montessori/daycare centers.',
    urServices: 'بچوں کے ملبوسات، کھلونے، کتابیں، اسٹیشنری، بیبی کیئر اور مونٹیسوری / ڈے کیئر سینٹرز۔',
    discount: '5%–20%',
  },
  {
    sector: 'Education & Training',
    urSector: 'تعلیم اور ٹریننگ',
    services: 'Universities, schools, IT bootcamps, language academies, skills training, and certifications.',
    urServices: 'یونیورسٹیز، اسکولز، آئی ٹی بوٹ کیمپس، لینگویج اکیڈمیز، اسکلز ڈیولپمنٹ اور سرٹیفکیشنز۔',
    discount: '5%–20%',
  },
  {
    sector: 'Personal Accessories',
    urSector: 'پرسنل ایسیسریز',
    services: 'Eyewear, watches, jewelry, handbags, footwear, perfumes, leather goods, and mobile accessories.',
    urServices: 'چشمے، گھڑیاں، جیولری، ہینڈ بیگز، جوتے، پرفیومز، لیدر مصنوعات اور موبائل ایسیسریز۔',
    discount: '5%–20%',
  },
  {
    sector: 'Sports & Health Aids',
    urSector: 'اسپورٹس اور ہیلتھ ایڈز',
    services: 'Sports & gym gear, men’s formal accessories, orthopedic aids, and corporate gifts.',
    urServices: 'اسپورٹس و جم گیئر، مردانہ فارمل ایسیسریز، میڈیکل و آرتھو ایسیسریز اور کارپوریٹ تحائف۔',
    discount: '5%–20%',
  },
  {
    sector: 'Shopping & Home Decor',
    urSector: 'شاپنگ اور ہوم ڈیکور',
    services: 'Shopping malls, superstores, groceries, and home decor/household accessories.',
    urServices: 'شاپنگ مالز، سپر اسٹورز، گروسری اور گھریلو آرائش کی مصنوعات۔',
    discount: '5%–20%',
  },
  {
    sector: 'Hotels & Restaurants',
    urSector: 'ہوٹلز اور ریسٹورنٹس',
    services: 'Hotels, guesthouses, conference venues, restaurants, cafes, and bakeries.',
    urServices: 'ہوٹلز، گیسٹ ہاؤسز، کانفرنس وینیوز، ریسٹورنٹس، کیفے اور بیکریز۔',
    discount: '5%–20%',
  },
  {
    sector: 'Travel, Auto & Corporate',
    urSector: 'ٹریول، آٹو اور کارپوریٹ',
    services: 'Travel agencies, airlines, rent-a-car, transport services, auto dealerships, real estate, courier/logistics, legal/tax advisory, IT services, and corporate business solutions.',
    urServices: 'ٹریول ایجنسیز، ایئر لائنز، رینٹ اے کار، ٹرانسپورٹ سروسز، آٹو ڈیلرشپس، رئیل اسٹیٹ، کوریئر/لاجسٹکس، قانونی و ٹیکس مشاورت، آئی ٹی اور کارپوریٹ بزنس خدمات۔',
    discount: '5%–20%',
  },
];

export type ServiceCategory =
  | 'All'
  | 'Trade & Networking'
  | 'Corporate & Finance'
  | 'Digital & IT'
  | 'Programs & Events'
  | 'Advisory & Legal';

export interface ServiceItem {
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'All'>;
  description: string;
}

export const GLOBAL_SERVICES: ServiceItem[] = [
  { number: '01', title: 'Global Business Networking', category: 'Trade & Networking', description: 'Connect with verified companies, entrepreneurs, and corporate leaders across 100 target countries.' },
  { number: '02', title: 'Global B2B Business Directory', category: 'Trade & Networking', description: 'Structured international directory listing manufacturers, exporters, importers, suppliers, and startups.' },
  { number: '03', title: 'International B2B Meetings & Matchmaking', category: 'Trade & Networking', description: 'Curated one-on-one meetings pairing qualified buyers, sellers, and strategic partners worldwide.' },
  { number: '04', title: 'International Trade & Import–Export', category: 'Trade & Networking', description: 'Cross-border trade facilitation, sourcing guidance, and bilateral market entry introductions.' },
  { number: '05', title: 'Global Investment & Joint Ventures', category: 'Corporate & Finance', description: 'Investor registration, project showcase, and structured Country & City Joint Venture partnerships.' },
  { number: '06', title: 'Business Development & Consultancy', category: 'Corporate & Finance', description: 'Commercial growth strategy, market expansion planning, and international representation advisory.' },
  { number: '07', title: 'Digital & IT Services', category: 'Digital & IT', description: 'Websites, e-commerce, mobile apps, CRM, ERP, cloud systems, automation, and SEO solutions.' },
  { number: '08', title: 'Professional & Virtual Staff Training', category: 'Digital & IT', description: 'Remote workforce onboarding, business communication, sales operations, and executive upskilling.' },
  { number: '09', title: 'Global Business Promotion & Branding', category: 'Digital & IT', description: 'International campaign promotion, digital marketing, social media management, and brand visibility.' },
  { number: '10', title: 'International Business Delegations & Tours', category: 'Programs & Events', description: 'Organized trade missions and executive delegation visits to key commercial capitals.' },
  { number: '11', title: 'International Conferences, Summits & Exhibitions', category: 'Programs & Events', description: 'WBC International Expo, World Business Leadership Competition & Conference, keynote forums, and exhibitor pavilions.' },
  { number: '12', title: 'Women Entrepreneurship & Global Leadership', category: 'Programs & Events', description: 'Dedicated network, awards, training, and investor access for women-led businesses.' },
  { number: '13', title: 'Student Development & Global Youth Programs', category: 'Programs & Events', description: '3-Month & 6-Month global internships, mentorship, career pathways, and student ID cards.' },
  { number: '14', title: 'National & Global Leadership Competitions', category: 'Programs & Events', description: 'Annual international recognition honoring CEOs, startups, exporters, women, and young leaders.' },
  { number: '15', title: 'Global Membership & Discount Partner Network', category: 'Trade & Networking', description: 'QR-verified shopping and service discount privileges of 5%, 10%, 15%, and 20% at partner merchants.' },
  { number: '16', title: 'International Business Partnerships & Corporate Collaboration', category: 'Trade & Networking', description: 'MoUs with chambers of commerce, trade associations, and institutional corporate groups.' },
  { number: '17', title: 'WBC International Marketplace', category: 'Trade & Networking', description: 'Connecting global buyers and sellers across export products, bulk trade offers, and verified suppliers.' },
  { number: '18', title: 'Business Taxes & Accounting Services', category: 'Corporate & Finance', description: 'Bookkeeping, corporate taxation support, financial reporting, and audit readiness referrals.' },
  { number: '19', title: 'Commission Agent / Indenter / Broker Services', category: 'Corporate & Finance', description: 'Commercial brokerage, indenting representation, and deal facilitation under written terms.' },
  { number: '20', title: 'WBC International Joint Venture Program', category: 'Corporate & Finance', description: 'Licensed Country (10% share) and City (15% share) partnership model backed by formal agreements.' },
  { number: '21', title: 'Global Ambassador & Coordinators Network', category: 'Programs & Events', description: 'International representation scaling across 100 target countries, 1,000 major business cities, and 20,000 coordinators.' },
  { number: '22', title: 'Hospitality Services & Health Awareness Program', category: 'Advisory & Legal', description: 'Executive travel hospitality coordination alongside international community health initiatives.' },
  { number: '23', title: 'Global Sell Your Company Franchise Services', category: 'Corporate & Finance', description: 'Structuring, marketing, and placing business franchises in Pakistan and international markets.' },
  { number: '24', title: 'Healthcare Services', category: 'Advisory & Legal', description: 'Connecting clinics, pharmaceutical companies, laboratories, and healthcare suppliers globally.' },
  { number: '25', title: 'Legal & Compliance Services', category: 'Advisory & Legal', description: 'Cross-border contracts, company registration guidance, IP, and regulatory compliance referrals.' },
];

export interface HeroSlide {
  id: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
}

export const PROMO_SLIDES: HeroSlide[] = [
  {
    id: 'leadership-conference',
    kicker: 'Official Flagship Events in the World · Under Process',
    title: 'World Business Leadership Competition & Conference',
    description:
      'Recognizing excellence across 10 international award categories including Best Global Business Leader, Best CEO, Best Women Leader, and Best Startup.',
    image: conferenceImg,
    ctaLabel: 'Nominate & Join',
    ctaHref: portalLink('events', { event: 'leadership-conference' }),
  },
  {
    id: 'wbc-international-expo',
    kicker: 'Under Process · Dates Not Announced',
    title: 'WBC International Expo',
    description:
      'Global trade exhibition showcasing Health, Food, Beauty, Cloth & Textile, Machinery, and Robotics across Europe, Asia, the Americas, Africa, Pakistan, and Qatar.',
    image: expoImg,
    ctaLabel: 'Register Delegation',
    ctaHref: portalLink('events', { event: 'wbc-international-expo' }),
  },
  {
    id: 'global-network',
    kicker: '100 Target Countries · 1,000 Major Business Cities',
    title: 'Expand Your Enterprise Across Global Markets',
    description:
      'Partner as a Country Joint Venture, City Joint Venture, Global Ambassador, or City Coordinator with established regional hubs in Pakistan, USA, Germany, Malaysia, Netherlands, and South Africa.',
    image: ASSETS.worldMap,
    ctaLabel: 'Apply as Partner',
    ctaHref: portalLink('joint-venture'),
  },
];

export interface OfficeLocation {
  id: string;
  country: string;
  countryCode: string;
  officeTitle: string;
  licenseNote?: string;
  address: string;
  phone?: string;
  whatsapp?: string;
  emails: string[];
  isHeadOffice?: boolean;
}

export const GLOBAL_OFFICES: OfficeLocation[] = [
  {
    id: 'pakistan',
    country: 'Pakistan',
    countryCode: 'PK',
    officeTitle: 'Global Operational Head Office',
    address:
      'WBC International (Private) Limited, Avenue#3, Sector G, Liberty Arcade, Commercial Area, Bahria Enclave, Islamabad, Pakistan',
    whatsapp: '+92-305-55-444-75',
    emails: ['pakistan@wbcintl.com', 'global@wbcintl.com', 'wbcintlpk@gmail.com'],
    isHeadOffice: true,
  },
  {
    id: 'usa',
    country: 'United States',
    countryCode: 'US',
    officeTitle: 'North America Regional Office',
    licenseNote: 'Operated under license by JV Partner: PAK PROS LLC',
    address: '23206 Sibley Road, Brownstown, MI 48193, Michigan, USA',
    emails: ['america@wbcintl.com'],
  },
  {
    id: 'germany',
    country: 'Germany',
    countryCode: 'DE',
    officeTitle: 'Europe Regional Office',
    address: 'Kaiserstr. 81, 60329 Frankfurt, Germany',
    phone: '+49-160-996-617-97',
    emails: ['europe@wbcintl.com'],
  },
  {
    id: 'malaysia',
    country: 'Malaysia',
    countryCode: 'MY',
    officeTitle: 'Asia Pacific Regional Office',
    address: 'Sungai Bc, Kuala Lumpur, Malaysia',
    emails: ['asia@wbcintl.com'],
  },
  {
    id: 'south-africa',
    country: 'South Africa',
    countryCode: 'ZA',
    officeTitle: 'Africa Regional Office',
    licenseNote: 'Operated under license by JV Partner: ChefG Pvt Ltd',
    address: 'Voortrekker Road, 1540, Brakpan, Johannesburg, South Africa',
    phone: '+27-84-281-55-07',
    whatsapp: '+27-84-281-55-07',
    emails: ['africa@wbcintl.com'],
  },
  {
    id: 'netherlands',
    country: 'Netherlands',
    countryCode: 'NL',
    officeTitle: 'Global Head Office — Under Process',
    licenseNote: 'Status: Under Construction / Under Processing',
    address:
      'Amsterdam, Netherlands (Under Process). Future global headquarters overseeing worldwide governance, EU expansion, and international joint ventures.',
    emails: ['info@wbcintl.com', 'europe@wbcintl.com'],
  },
];

export const SOCIAL_LINKS = [
  { name: 'WhatsApp', href: 'https://wa.me/923055544475', handle: '+92-305-55-444-75' },
  { name: 'Facebook', href: 'https://www.facebook.com/', handle: '@wbcintl' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', handle: 'WBC International' },
  { name: 'Instagram', href: 'https://www.instagram.com/', handle: '@wbcintl' },
  { name: 'YouTube', href: 'https://www.youtube.com/', handle: 'WBC International' },
  { name: 'X (Twitter)', href: 'https://x.com/', handle: '@wbcintl' },
  { name: 'TikTok', href: 'https://www.tiktok.com/', handle: '@wbcintl' },
];

export interface LegalDoc {
  id: string;
  title: string;
  summary: string;
  clauses: string[];
}

export const LEGAL_DOCS: LegalDoc[] = [
  {
    id: 'terms',
    title: 'Terms & Conditions',
    summary: 'General terms governing access to www.wbcintl.com and redirection to www.wbcportal.com.',
    clauses: [
      'WBC International (Private) Limited is an independent private global business networking, development, and collaboration platform.',
      'This introduction website (www.wbcintl.com) provides corporate information, programs, events, and promotional content only. All operational registrations, payments, and member records are processed exclusively via www.wbcportal.com.',
      'Use of WBC International trademarks, logos, and branding requires prior written authorization from WBC International management.',
    ],
  },
  {
    id: 'membership',
    title: 'Membership & Payment Policy',
    summary: 'Rules for annual membership categories, fees, verification, and digital ID cards.',
    clauses: [
      'All membership applications are subject to review, verification, and approval via www.wbcportal.com.',
      'Published annual fees (PKR / USD / EUR / GBP) apply to standard membership categories and are subject to updates posted inside the portal.',
      'Approved members receive a unique Membership ID, QR-verifiable digital card, issue/expiry dates, and PDF copy.',
    ],
  },
  {
    id: 'jv',
    title: 'Joint Venture & Franchise Notice',
    summary: 'Country & City Joint Venture terms, revenue-sharing policy, and USA regional exclusions.',
    clauses: [
      'A partnership application or preliminary discussion does not automatically establish an official appointment, exclusive territory, or authority to represent WBC International.',
      'The proposed Country Joint Venture initial fee is US$5,000 / €5,000 / £5,000 depending on market region. Draft revenue-sharing allocates 10% to Country JV Partner, 15% to City JV Partner, and 75% to WBC International on eligible collected revenue with verified attribution.',
      'USA regional franchise structure comprises 5 territories covering all 50 U.S. states and 250 major business cities (5 cities per state).',
    ],
  },
  {
    id: 'ambassador',
    title: 'Ambassador & Coordinator Terms',
    summary: 'Terms governing Global Ambassadors and 20,000 City Coordinators worldwide.',
    clauses: [
      'Draft Country Ambassador fee is US$1,000, subject to formal review and signed written agreement.',
      'Commissions and referral attributions apply strictly to eligible collected payments tracked inside www.wbcportal.com.',
      'Coordinators across Student, Women Business, Business, and Elite Executive tracks operate under approved guidelines and conduct standards.',
    ],
  },
  {
    id: 'investor',
    title: 'Investor Disclaimer',
    summary: 'Risk disclosure regarding investment introductions and business proposals.',
    clauses: [
      'WBC International facilitates business introductions and networking only; it is not a licensed bank, brokerage, or investment fund.',
      'Investment returns, project funding, and commercial outcomes are never guaranteed.',
      'All prospective investors and project owners must conduct independent legal, financial, and commercial due diligence prior to entering any transaction.',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy Policy & Service Agreements',
    summary: 'Data handling, member privacy, and third-party service provider terms.',
    clauses: [
      'This introduction website does not store a local membership database or collect payment credentials.',
      'Information submitted on the contact inquiry form is handled solely for responding to business inquiries or directing applicants to www.wbcportal.com.',
      'Official Service Providers, Corporate Partners, and Discount Card merchants operate under separate written agreements defining deliverables, compliance, and confidentiality.',
    ],
  },
];

export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'ar'
  | 'zh-CN'
  | 'zh-TW'
  | 'ru'
  | 'pt-BR'
  | 'pt-PT'
  | 'ur'
  | 'bn'
  | 'id'
  | 'ms'
  | 'ja'
  | 'ko'
  | 'de'
  | 'it'
  | 'tr'
  | 'fa'
  | 'sw'
  | 'ha'
  | 'am'
  | 'yo'
  | 'ig'
  | 'zu'
  | 'nl'
  | 'pl'
  | 'uk'
  | 'vi'
  | 'th'
  | 'tl'
  | 'ps'
  | 'prs'
  | 'so';

export interface LangTranslation {
  label: string;
  googleCode?: string;
  dir: 'ltr' | 'rtl';
  heroTitle: string;
  heroSubtitle: string;
  heroTagline: string;
  ctaJoin: string;
  ctaExplore: string;
  navAbout: string;
  navServices: string;
  navMembership: string;
  navPartners: string;
  navContact: string;
  navPortal: string;
}

export const TRANSLATIONS: Record<LangCode, LangTranslation> = {
  en: {
    label: 'English',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'CONNECTING THE WORLD. EMPOWERING BUSINESS. CREATING GLOBAL OPPORTUNITIES.',
    ctaJoin: 'Join via WBC Portal',
    ctaExplore: 'Explore Programs',
    navAbout: 'About',
    navServices: 'Services',
    navMembership: 'Membership',
    navPartners: 'Partnerships',
    navContact: 'Contact',
    navPortal: 'Member Portal',
  },
  es: {
    label: 'Spanish (Español)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'CONECTANDO EL MUNDO. IMPULSANDO NEGOCIOS. CREANDO OPORTUNIDADES GLOBALES.',
    ctaJoin: 'Unirse vía WBC Portal',
    ctaExplore: 'Explorar programas',
    navAbout: 'Nosotros',
    navServices: 'Servicios',
    navMembership: 'Membresía',
    navPartners: 'Alianzas',
    navContact: 'Contacto',
    navPortal: 'Portal de Miembros',
  },
  fr: {
    label: 'French (Français)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'CONNECTER LE MONDE. RENFORCER LES ENTREPRISES. CRÉER DES OPPORTUNITÉS.',
    ctaJoin: 'Rejoindre via WBC Portal',
    ctaExplore: 'Découvrir les programmes',
    navAbout: 'À propos',
    navServices: 'Services',
    navMembership: 'Adhésion',
    navPartners: 'Partenariats',
    navContact: 'Contact',
    navPortal: 'Portail Membre',
  },
  ar: {
    label: 'Arabic (العربية)',
    dir: 'rtl',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'التعاون التجاري العالمي',
    heroTagline: 'نربط العالم. نمكّن الأعمال. نخلق فرصاً عالمية.',
    ctaJoin: 'انضم عبر بوابة WBC',
    ctaExplore: 'استكشف البرامج',
    navAbout: 'عن الشركة',
    navServices: 'الخدمات',
    navMembership: 'العضوية',
    navPartners: 'الشراكات',
    navContact: 'اتصل بنا',
    navPortal: 'بوابة الأعضاء',
  },
  'zh-CN': {
    label: 'Chinese (Simplified · 简体中文)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: '连接世界。赋能企业。创造全球机遇。',
    ctaJoin: '通过 WBC 门户加入',
    ctaExplore: '探索项目',
    navAbout: '关于我们',
    navServices: '服务',
    navMembership: '会员',
    navPartners: '合作',
    navContact: '联系我们',
    navPortal: '会员门户',
  },
  'zh-TW': {
    label: 'Chinese (Traditional · 繁體中文)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: '連接世界。賦能企業。創造全球機遇。',
    ctaJoin: '透過 WBC 門戶加入',
    ctaExplore: '探索項目',
    navAbout: '關於我們',
    navServices: '服務',
    navMembership: '會員',
    navPartners: '合作',
    navContact: '聯絡我們',
    navPortal: '會員門戶',
  },
  ru: {
    label: 'Russian (Русский)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'СОЕДИНЯЕМ МИР. РАЗВИВАЕМ БИЗНЕС. СОЗДАЕМ ГЛОБАЛЬНЫЕ ВОЗМОЖНОСТИ.',
    ctaJoin: 'Присоединиться через портал',
    ctaExplore: 'Изучить программы',
    navAbout: 'О нас',
    navServices: 'Услуги',
    navMembership: 'Членство',
    navPartners: 'Партнерство',
    navContact: 'Контакты',
    navPortal: 'Портал',
  },
  'pt-BR': {
    label: 'Portuguese (Brazil)',
    googleCode: 'pt',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'CONECTANDO O MUNDO. IMPULSIONANDO NEGÓCIOS. CRIANDO OPORTUNIDADES GLOBAIS.',
    ctaJoin: 'Participar via WBC Portal',
    ctaExplore: 'Explorar programas',
    navAbout: 'Sobre nós',
    navServices: 'Serviços',
    navMembership: 'Associação',
    navPartners: 'Parcerias',
    navContact: 'Contato',
    navPortal: 'Portal de Membros',
  },
  'pt-PT': {
    label: 'Portuguese (Portugal)',
    googleCode: 'pt',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'LIGANDO O MUNDO. CAPACITANDO NEGÓCIOS. CRIANDO OPORTUNIDADES GLOBAIS.',
    ctaJoin: 'Aderir via WBC Portal',
    ctaExplore: 'Explorar programas',
    navAbout: 'Sobre nós',
    navServices: 'Serviços',
    navMembership: 'Membros',
    navPartners: 'Parcerias',
    navContact: 'Contacto',
    navPortal: 'Portal de Membros',
  },
  ur: {
    label: 'Urdu (اردو)',
    dir: 'rtl',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'ورلڈ بزنس کولیبوریشن',
    heroTagline: 'دنیا کو جوڑیں۔ کاروبار کو مضبوط کریں۔ عالمی مواقع پیدا کریں۔',
    ctaJoin: 'پورٹل کے ذریعے شامل ہوں',
    ctaExplore: 'پروگرامز دیکھیں',
    navAbout: 'تعارف',
    navServices: 'خدمات',
    navMembership: 'ممبرشپ',
    navPartners: 'شراکت داری',
    navContact: 'رابطہ',
    navPortal: 'ممبر پورٹل',
  },
  bn: {
    label: 'Bengali (বাংলা)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'বিশ্বকে সংযুক্ত করা। ব্যবসাকে শক্তিশালী করা। বৈশ্বিক সুযোগ সৃষ্টি করা।',
    ctaJoin: 'WBC পোর্টালে যোগ দিন',
    ctaExplore: 'প্রোগ্রাম দেখুন',
    navAbout: 'সম্পর্কে',
    navServices: 'সেবা',
    navMembership: 'সদস্যপদ',
    navPartners: 'অংশীদারিত্ব',
    navContact: 'যোগাযোগ',
    navPortal: 'সদস্য পোর্টাল',
  },
  id: {
    label: 'Indonesian (Bahasa Indonesia)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'MENGHUBUNGKAN DUNIA. MEMBERDAYAKAN BISNIS. MENCIPTAKAN PELUANG GLOBAL.',
    ctaJoin: 'Gabung via WBC Portal',
    ctaExplore: 'Jelajahi Program',
    navAbout: 'Tentang',
    navServices: 'Layanan',
    navMembership: 'Keanggotaan',
    navPartners: 'Kemitraan',
    navContact: 'Kontak',
    navPortal: 'Portal Anggota',
  },
  ms: {
    label: 'Malay (Bahasa Melayu)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'MENGHUBUNGKAN DUNIA. MEMPERKASA PERNIAGAAN. MENCIPTA PELUANG GLOBAL.',
    ctaJoin: 'Sertai melalui WBC Portal',
    ctaExplore: 'Terokai Program',
    navAbout: 'Tentang Kami',
    navServices: 'Perkhidmatan',
    navMembership: 'Keahlian',
    navPartners: 'Perkongsian',
    navContact: 'Hubungi',
    navPortal: 'Portal Ahli',
  },
  ja: {
    label: 'Japanese (日本語)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: '世界をつなぐ。ビジネスを力づける。グローバルな機会を創造する。',
    ctaJoin: 'WBCポータルから参加',
    ctaExplore: 'プログラムを見る',
    navAbout: '概要',
    navServices: 'サービス',
    navMembership: '会員',
    navPartners: 'パートナー',
    navContact: 'お問い合わせ',
    navPortal: '会員ポータル',
  },
  ko: {
    label: 'Korean (한국어)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: '세계를 연결하고, 비즈니스를 강화하며, 글로벌 기회를 창출합니다.',
    ctaJoin: 'WBC 포털로 가입하기',
    ctaExplore: '프로그램 살펴보기',
    navAbout: '소개',
    navServices: '서비스',
    navMembership: '멤버십',
    navPartners: '파트너십',
    navContact: '문의하기',
    navPortal: '회원 포털',
  },
  de: {
    label: 'German (Deutsch)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'DIE WELT VERBINDEN. UNTERNEHMEN STÄRKEN. GLOBALE CHANCEN SCHAFFEN.',
    ctaJoin: 'Über WBC-Portal beitreten',
    ctaExplore: 'Programme entdecken',
    navAbout: 'Über uns',
    navServices: 'Leistungen',
    navMembership: 'Mitgliedschaft',
    navPartners: 'Partnerschaften',
    navContact: 'Kontakt',
    navPortal: 'Mitgliederportal',
  },
  it: {
    label: 'Italian (Italiano)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'CONNETTERE IL MONDO. POTENZIARE IL BUSINESS. CREARE OPPORTUNITÀ GLOBALI.',
    ctaJoin: 'Unisciti tramite WBC Portal',
    ctaExplore: 'Scopri i programmi',
    navAbout: 'Chi siamo',
    navServices: 'Servizi',
    navMembership: 'Iscrizione',
    navPartners: 'Partnership',
    navContact: 'Contatti',
    navPortal: 'Portale Membri',
  },
  tr: {
    label: 'Turkish (Türkçe)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'DÜNYAYI BAĞLIYORUZ. İŞ DÜNYASINI GÜÇLENDİRİYORUZ. KÜRESEL FIRSATLAR YARATIYORUZ.',
    ctaJoin: 'WBC Portal ile Katıl',
    ctaExplore: 'Programları Keşfet',
    navAbout: 'Hakkımızda',
    navServices: 'Hizmetler',
    navMembership: 'Üyelik',
    navPartners: 'Ortaklıklar',
    navContact: 'İletişim',
    navPortal: 'Üye Portalı',
  },
  fa: {
    label: 'Persian (فارسی)',
    dir: 'rtl',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'همکاری تجاری جهانی',
    heroTagline: 'اتصال جهان. توانمندسازی کسب‌وکار. ایجاد فرصت‌های جهانی.',
    ctaJoin: 'عضویت از طریق پورتال WBC',
    ctaExplore: 'مشاهده برنامه‌ها',
    navAbout: 'درباره ما',
    navServices: 'خدمات',
    navMembership: 'عضویت',
    navPartners: 'شراکت‌ها',
    navContact: 'تماس با ما',
    navPortal: 'پورتال اعضا',
  },
  sw: {
    label: 'Swahili (Kiswahili)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'KUUNGANISHA DUNIA. KUWEZESHA BIASHARA. KUUNDA FURSA ZA KIMATAIFA.',
    ctaJoin: 'Jiunge kupitia WBC Portal',
    ctaExplore: 'Gundua Programu',
    navAbout: 'Kuhusu',
    navServices: 'Huduma',
    navMembership: 'Uanachama',
    navPartners: 'Ushirikiano',
    navContact: 'Mawasiliano',
    navPortal: 'Tovuti ya Wanachama',
  },
  ha: {
    label: 'Hausa',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'HADA DUNIYA. KARFAFA KASUWANCI. KIRKIRO DAMAMMAKIN DUNIYA.',
    ctaJoin: 'Shiga ta WBC Portal',
    ctaExplore: 'Bincika Shirye-shirye',
    navAbout: 'Game da Mu',
    navServices: 'Ayyuka',
    navMembership: 'Kasancewa Memba',
    navPartners: 'Hadaka',
    navContact: 'Tuntube Mu',
    navPortal: 'Portal na Membobi',
  },
  am: {
    label: 'Amharic (አማርኛ)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'ዓለምን ማገናኘት። ንግድን ማጠናከር። ዓለም አቀፍ እድሎችን መፍጠር።',
    ctaJoin: 'በWBC ፖርታል ይቀላቀሉ',
    ctaExplore: 'ፕሮግራሞችን ይመልከቱ',
    navAbout: 'ስለ እኛ',
    navServices: 'አገልግሎቶች',
    navMembership: 'አባልነት',
    navPartners: 'አጋርነት',
    navContact: 'ያግኙን',
    navPortal: 'የአባላት ፖርታል',
  },
  yo: {
    label: 'Yoruba (Èdè Yorùbá)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'SÍSOPỌ̀ ÀGBÁYÉ. FÚN OWÓ NÍ AGBÁRA. DÁ ÀWỌN ÀNFÀÀNÍ ÀGBÁYÉ SÍLẸ̀.',
    ctaJoin: 'Darapọ̀ nípasẹ̀ WBC Portal',
    ctaExplore: 'Ṣàwárí Àwọn Ètò',
    navAbout: 'Nípa Wa',
    navServices: 'Iṣẹ́',
    navMembership: 'Ọmọ Ẹgbẹ́',
    navPartners: 'Àjọṣepọ̀',
    navContact: 'Kàn sí Wa',
    navPortal: 'Pọ́tálì Ọmọ Ẹgbẹ́',
  },
  ig: {
    label: 'Igbo (Asụsụ Igbo)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'IJIKỌ ỤWA. INYE AZỤMAHỊA IKE. IMEPỤTA OHERE ỤWA.',
    ctaJoin: 'Sonye site na WBC Portal',
    ctaExplore: 'Chọgharịa Mmemme',
    navAbout: 'Banyere Anyị',
    navServices: 'Ọrụ',
    navMembership: 'Ndị Otu',
    navPartners: 'Mmekọrịta',
    navContact: 'Kpọtụrụ Anyị',
    navPortal: 'Portal Ndị Otu',
  },
  zu: {
    label: 'Zulu (isiZulu)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'UKUXHUMANISA UMHLABA. UKUQINISA AMABHIZINISI. UKUDALA AMATHUBA OMHLABA.',
    ctaJoin: 'Joyina nge-WBC Portal',
    ctaExplore: 'Hlola Izinhlelo',
    navAbout: 'Mayelana Nathi',
    navServices: 'Izinsizakalo',
    navMembership: 'Ubulungu',
    navPartners: 'Ukubambisana',
    navContact: 'Xhumana Nathi',
    navPortal: 'Iphothali Yamalungu',
  },
  nl: {
    label: 'Dutch (Nederlands)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'DE WERELD VERBINDEN. ONDERNEMEN VERSTERKEN. WERELDWIJDE KANSEN CREËREN.',
    ctaJoin: 'Lid worden via WBC Portal',
    ctaExplore: 'Programma’s ontdekken',
    navAbout: 'Over ons',
    navServices: 'Diensten',
    navMembership: 'Lidmaatschap',
    navPartners: 'Partnerschappen',
    navContact: 'Contact',
    navPortal: 'Ledenportaal',
  },
  pl: {
    label: 'Polish (Polski)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'ŁĄCZYMY ŚWIAT. WZMACNIAMY BIZNES. TWORZYMY GLOBALNE MOŻLIWOŚCI.',
    ctaJoin: 'Dołącz przez WBC Portal',
    ctaExplore: 'Poznaj programy',
    navAbout: 'O nas',
    navServices: 'Usługi',
    navMembership: 'Członkostwo',
    navPartners: 'Partnerstwo',
    navContact: 'Kontakt',
    navPortal: 'Portal Członkowski',
  },
  uk: {
    label: 'Ukrainian (Українська)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'ОБ’ЄДНУЄМО СВІТ. РОЗВИВАЄМО БІЗНЕС. СТВОРЮЄМО ГЛОБАЛЬНІ МОЖЛИВОСТІ.',
    ctaJoin: 'Приєднатися через портал',
    ctaExplore: 'Переглянути програми',
    navAbout: 'Про нас',
    navServices: 'Послуги',
    navMembership: 'Членство',
    navPartners: 'Партнерство',
    navContact: 'Контакти',
    navPortal: 'Портал учасників',
  },
  vi: {
    label: 'Vietnamese (Tiếng Việt)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'KẾT NỐI THẾ GIỚI. TRAO QUYỀN DOANH NGHIỆP. TẠO CƠ HỘI TOÀN CẦU.',
    ctaJoin: 'Tham gia qua WBC Portal',
    ctaExplore: 'Khám phá chương trình',
    navAbout: 'Giới thiệu',
    navServices: 'Dịch vụ',
    navMembership: 'Thành viên',
    navPartners: 'Hợp tác',
    navContact: 'Liên hệ',
    navPortal: 'Cổng thành viên',
  },
  th: {
    label: 'Thai (ไทย)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'เชื่อมโยงโลก เสริมพลังธุรกิจ สร้างโอกาสระดับสากล',
    ctaJoin: 'เข้าร่วมผ่าน WBC Portal',
    ctaExplore: 'สำรวจโปรแกรม',
    navAbout: 'เกี่ยวกับเรา',
    navServices: 'บริการ',
    navMembership: 'สมาชิก',
    navPartners: 'ความร่วมมือ',
    navContact: 'ติดต่อเรา',
    navPortal: 'พอร์ทัลสมาชิก',
  },
  tl: {
    label: 'Filipino (Tagalog)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'PAG-UUGNAY SA MUNDO. PAGPAPALAKAS NG NEGOSYO. PAGLIKHA NG PANDAIGDIGANG OPORTUNIDAD.',
    ctaJoin: 'Sumali via WBC Portal',
    ctaExplore: 'Tuklasin ang mga Programa',
    navAbout: 'Tungkol sa Amin',
    navServices: 'Mga Serbisyo',
    navMembership: 'Membership',
    navPartners: 'Pakikipagtulungan',
    navContact: 'Makipag-ugnayan',
    navPortal: 'Portal ng Miyembro',
  },
  ps: {
    label: 'Pashto (پښتو)',
    dir: 'rtl',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'نړیواله سوداګریزه همکاري',
    heroTagline: 'نړۍ نښلول. سوداګري پیاوړې کول. نړیوال فرصتونه رامنځته کول.',
    ctaJoin: 'د WBC پورټل له لارې یوځای شئ',
    ctaExplore: 'پروګرامونه وګورئ',
    navAbout: 'زموږ په اړه',
    navServices: 'خدمتونه',
    navMembership: 'غړیتوب',
    navPartners: 'شراکتونه',
    navContact: 'اړیکه',
    navPortal: 'د غړو پورټل',
  },
  prs: {
    label: 'Dari (دری)',
    googleCode: 'fa',
    dir: 'rtl',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'همکاری تجارتی جهانی',
    heroTagline: 'اتصال جهان. توانمندسازی تجارت. ایجاد فرصت‌های جهانی.',
    ctaJoin: 'از طریق پورتال WBC بپیوندید',
    ctaExplore: 'برنامه‌ها را ببینید',
    navAbout: 'درباره ما',
    navServices: 'خدمات',
    navMembership: 'عضویت',
    navPartners: 'شراکت‌ها',
    navContact: 'تماس با ما',
    navPortal: 'پورتال اعضا',
  },
  so: {
    label: 'Somali (Soomaali)',
    dir: 'ltr',
    heroTitle: 'WBC INTERNATIONAL',
    heroSubtitle: 'World Business Collaboration',
    heroTagline: 'ISKU XIRKA ADDUUNKA. XOOJINTA GANACSIGA. ABUURISTA FURSADO CAALAMI AH.',
    ctaJoin: 'Ku biir WBC Portal',
    ctaExplore: 'Sahmi Barnaamijyada',
    navAbout: 'Naga Saabsan',
    navServices: 'Adeegyada',
    navMembership: 'Xubinnimada',
    navPartners: 'Iskaashiga',
    navContact: 'Nala Soo Xiriir',
    navPortal: 'Xarunta Xubnaha',
  },
};
