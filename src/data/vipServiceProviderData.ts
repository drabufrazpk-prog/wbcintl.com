import type { Timestamp } from 'firebase/firestore';

// --- Status Types ---

export type VipMembershipStatus =
  | 'draft'
  | 'submitted'
  | 'payment_pending'
  | 'payment_under_review'
  | 'under_verification'
  | 'approved'
  | 'active'
  | 'renewal_due'
  | 'expired'
  | 'suspended'
  | 'rejected';

export type ProviderApplicationStatus =
  | 'submitted'
  | 'under_review'
  | 'documents_required'
  | 'approved'
  | 'active'
  | 'suspended'
  | 'rejected';

export type PaymentPurpose = 'vip_membership' | 'vip_renewal' | 'provider_registration';
export type PaymentVerificationStatus = 'pending' | 'under_review' | 'verified' | 'rejected';

export type CommissionCategory =
  | 'membership_fee'
  | 'renewal_fee'
  | 'provider_fee'
  | 'referral_commission'
  | 'project_commission'
  | 'jv_fee'
  | 'marketing_package';

export type CommissionStatus = 'pending' | 'invoiced' | 'paid' | 'disputed' | 'cancelled';

export interface MembershipSettings {
  currency: string;
  vipFeeAmount: number;
  vipRenewalAmount: number;
  providerFeeAmount: number;
  renewalMonths: number;
  referralCommissionPct: number;
  projectCommissionPct: number;
  jvFacilitationPct: number;
  paymentInstructions: string;
  paymentMethods: string[];
  feesConfigured: boolean;
  updatedByUid: string;
  updatedAt?: Timestamp | null;
}

export interface VipMembershipRecord {
  uid: string;
  applicationRef: string;
  membershipId: string;
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  country: string;
  city: string;
  companyName: string;
  designation: string;
  businessRegNo: string;
  supportingDocUrl: string;
  notes: string;
  status: VipMembershipStatus;
  paymentVerified: boolean;
  issueDate: string;
  expiryDate: string;
  verificationCode: string;
  adminNote: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface VipPaymentRecord {
  id: string;
  applicantUid: string;
  applicantName: string;
  purpose: PaymentPurpose;
  paymentRef: string;
  amount: number;
  currency: string;
  method: string;
  transactionId: string;
  paymentDate: string;
  receiptUrl: string;
  verificationStatus: PaymentVerificationStatus;
  adminNote: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface ServiceProviderAppRecord {
  id: string;
  applicationRef: string;
  applicantUid: string;
  vipMembershipId: string;
  fullName: string;
  designation: string;
  country: string;
  city: string;
  phone: string;
  whatsapp: string;
  email: string;
  companyName: string;
  businessRegNo: string;
  establishedYear: string;
  website: string;
  businessAddress: string;
  countryOfReg: string;
  companyProfile: string;
  logoUrl: string;
  primaryCategory: string;
  additionalCategories: string[];
  serviceDescription: string;
  experienceYears: string;
  countriesServed: string;
  targetMarkets: string;
  languagesSupported: string;
  docRegCertUrl: string;
  docLicenseUrl: string;
  docTaxUrl: string;
  docProfilePdfUrl: string;
  docRepIdUrl: string;
  docSupportUrl: string;
  declarationAccepted: boolean;
  status: ProviderApplicationStatus;
  adminNote: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface OfficialProviderRecord {
  id: string;
  ownerUid: string;
  vipMembershipId: string;
  certificateCode: string;
  companyName: string;
  logoUrl: string;
  country: string;
  city: string;
  primaryCategory: string;
  approvedCategories: string[];
  industry: string;
  introduction: string;
  servicesOffered: string;
  website: string;
  businessContact: string;
  whatsapp: string;
  languagesSupported: string;
  targetMarkets: string;
  status: 'active' | 'suspended';
  issueDate: string;
  expiryDate: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface VipVerificationRecord {
  code: string;
  kind: 'vip' | 'provider';
  holderName: string;
  companyName: string;
  country: string;
  status: 'active' | 'suspended' | 'expired' | 'revoked';
  issueDate: string;
  expiryDate: string;
  updatedAt?: Timestamp | null;
}

export interface VipCommissionRecord {
  id: string;
  providerUid: string;
  providerName: string;
  invoiceRef: string;
  category: CommissionCategory;
  amount: number;
  currency: string;
  percentage: number;
  agreementRef: string;
  status: CommissionStatus;
  notes: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export interface VipNotificationRecord {
  id: string;
  recipientUid: string;
  title: string;
  body: string;
  category: 'vip' | 'payment' | 'provider' | 'renewal' | 'system';
  isRead: boolean;
  createdAt?: Timestamp | null;
}

export interface VipAuditLogRecord {
  id: string;
  actorUid: string;
  actorEmail: string;
  action: string;
  targetCollection: string;
  targetId: string;
  summary: string;
  createdAt?: Timestamp | null;
}

// --- 50 Official Service Provider Categories Across 10 Departments ---

export interface ServiceDepartment {
  code: string;
  title: string;
  shortTitle: string;
  categories: { id: number; title: string }[];
}

export const SERVICE_DEPARTMENTS: ServiceDepartment[] = [
  {
    code: 'A',
    title: 'Business & Corporate Services',
    shortTitle: 'Business & Corporate',
    categories: [
      { id: 1, title: 'Business Consultancy' },
      { id: 2, title: 'Legal Services' },
      { id: 3, title: 'Tax & Accounting Services' },
      { id: 4, title: 'Company Registration Services' },
      { id: 5, title: 'Trademark & Intellectual Property Services' },
      { id: 6, title: 'Banking & Financial Consultancy' },
      { id: 7, title: 'Investment Advisory' },
      { id: 8, title: 'Insurance Services' },
    ],
  },
  {
    code: 'B',
    title: 'Digital Marketing & Creative Services',
    shortTitle: 'Marketing & Creative',
    categories: [
      { id: 9, title: 'Digital Marketing Agency' },
      { id: 10, title: 'Advertising Agency' },
      { id: 11, title: 'Branding & Graphic Design' },
      { id: 18, title: 'SEO Services' },
      { id: 19, title: 'Social Media Management' },
      { id: 20, title: 'Content Writing & Translation' },
      { id: 46, title: 'Printing & Publishing Services' },
      { id: 47, title: 'Media & PR Agency' },
      { id: 48, title: 'Photography & Video Production' },
    ],
  },
  {
    code: 'C',
    title: 'IT, Software & Technology',
    shortTitle: 'IT & Technology',
    categories: [
      { id: 12, title: 'Website Design & Development' },
      { id: 13, title: 'Mobile App Development' },
      { id: 14, title: 'Software Development' },
      { id: 15, title: 'Cyber Security Services' },
      { id: 16, title: 'Cloud Computing Services' },
      { id: 17, title: 'AI & Automation Solutions' },
    ],
  },
  {
    code: 'D',
    title: 'Human Resources & Outsourcing',
    shortTitle: 'HR & Outsourcing',
    categories: [
      { id: 21, title: 'Call Center / BPO Services' },
      { id: 22, title: 'Customer Support Services' },
      { id: 23, title: 'Virtual Assistant Services' },
      { id: 24, title: 'HR & Recruitment Services' },
      { id: 25, title: 'Corporate Training Institute' },
      { id: 26, title: 'Education & E-Learning Provider' },
    ],
  },
  {
    code: 'E',
    title: 'Events & Global Business Networking',
    shortTitle: 'Events & Networking',
    categories: [
      { id: 27, title: 'Event Management Company' },
      { id: 28, title: 'Conference & Exhibition Organizer' },
      { id: 29, title: 'Business Matchmaking Services' },
      { id: 30, title: 'Joint Venture Consultancy' },
    ],
  },
  {
    code: 'F',
    title: 'International Trade & Logistics',
    shortTitle: 'Trade & Logistics',
    categories: [
      { id: 31, title: 'Import & Export Consultancy' },
      { id: 32, title: 'Customs Clearance Services' },
      { id: 33, title: 'Freight Forwarding' },
      { id: 34, title: 'Shipping & Logistics' },
      { id: 35, title: 'Warehousing Services' },
      { id: 36, title: 'Manufacturing Partner' },
      { id: 37, title: 'Quality Inspection Services' },
      { id: 38, title: 'Procurement & Sourcing' },
    ],
  },
  {
    code: 'G',
    title: 'Healthcare & Medical Services',
    shortTitle: 'Healthcare & Medical',
    categories: [
      { id: 39, title: 'Healthcare Services' },
      { id: 40, title: 'Medical Tourism Services' },
    ],
  },
  {
    code: 'H',
    title: 'Travel & Hospitality',
    shortTitle: 'Travel & Hospitality',
    categories: [
      { id: 41, title: 'Travel & Tourism Agency' },
      { id: 42, title: 'Hotel & Hospitality Services' },
    ],
  },
  {
    code: 'I',
    title: 'Real Estate & Infrastructure',
    shortTitle: 'Real Estate & Build',
    categories: [
      { id: 43, title: 'Real Estate Consultancy' },
      { id: 44, title: 'Construction & Engineering Services' },
      { id: 45, title: 'Architecture & Interior Design' },
    ],
  },
  {
    code: 'J',
    title: 'Research & Business Expansion',
    shortTitle: 'Research & Expansion',
    categories: [
      { id: 49, title: 'Business Research & Market Intelligence' },
      { id: 50, title: 'Franchise Development & Business Expansion' },
    ],
  },
];

export const ALL_50_SERVICE_CATEGORIES = SERVICE_DEPARTMENTS.flatMap((dept) =>
  dept.categories.map((cat) => ({
    ...cat,
    departmentCode: dept.code,
    departmentTitle: dept.title,
  }))
).sort((a, b) => a.id - b.id);

export const THREE_LEVEL_FRAMEWORK = [
  {
    level: 'Level 1',
    title: 'Presidential VIP Membership',
    urdu: 'عالمی نیٹ ورک میں خصوصی ممبرشپ اور Service Provider درخواست دینے کی اہلیت۔',
    desc: 'Exclusive executive global membership granting priority access across the WBC ecosystem and mandatory eligibility to apply as an Official WBC Service Provider.',
    badge: 'Mandatory Prerequisite',
  },
  {
    level: 'Level 2',
    title: 'Official WBC Service Provider',
    urdu: 'VIP ممبرشپ کے بعد الگ منظوری، ویریفکیشن اور سرٹیفکیٹ۔',
    desc: 'Separate independent verification, credential audit, category approval, official certificate, and public listing inside the Global Service Provider Directory.',
    badge: 'Independent Approval',
  },
  {
    level: 'Level 3',
    title: 'Global Business & Investment Collaboration',
    urdu: 'کاروباری ریفرلز، جوائنٹ وینچرز، سرمایہ کاری اور بین الاقوامی پراجیکٹس۔',
    desc: 'High-value cross-border business referrals, joint ventures, investor matchmaking, and contractually agreed international project collaborations.',
    badge: 'Global Deal Flow',
  },
];

export const REGISTRATION_WORKFLOW_STEPS = [
  'Create / sign in to your WBC account',
  'Apply for Presidential VIP Membership',
  'Submit required identity & business documents',
  'Pay the admin-configured membership fee',
  'WBC Admin verifies payment & application',
  'WBC Admin approves Presidential VIP Membership',
  'Receive Digital Membership ID & QR Card',
  'Become eligible to apply as Official Service Provider',
  'Submit 7-step Service Provider application',
  'WBC verifies company, categories & credentials',
  'WBC Admin approves Service Provider status',
  'Official profile published in Global Directory',
];

export const PROVIDER_RESPONSIBILITIES = [
  'International Business Consultancy',
  'Global B2B Business Meetings',
  'Import & Export Networking',
  'Digital & IT Solutions',
  'International Marketing & Branding',
  'Call Center Support',
  'Business Ambassador Coordination',
  'Virtual Staff Training',
  'International Conferences & Events',
  'Joint Venture & Investment Support',
];

export const PROVIDER_BENEFITS = [
  'Official WBC Service Provider Recognition',
  'Global Business Network Access',
  'International Business Referrals',
  'Corporate Client Opportunities',
  'International B2B Networking',
  'Global Marketing & Promotion',
  'Business Matchmaking Opportunities',
  'International Project Collaboration',
  'Global Service Provider Directory Listing',
  'Participation in WBC Events & Exhibitions',
  'International Business Partnership Opportunities',
];

export const VIP_BENEFITS = [
  'Priority eligibility to apply as an Official WBC Service Provider',
  'Official Digital Presidential VIP Membership Card with QR verification',
  'Unique WBC Presidential VIP Membership ID & verification link',
  'Priority inclusion in Global Investor & Project Collaboration Program',
  'Executive networking across 100 countries and 1,000 major business cities',
  'Dedicated membership tracking, renewal reminders & audit history',
  'Priority coordination for B2B meetings, conferences & trade delegations',
  'Access to contractually agreed referral & joint venture opportunities',
];

export const VIP_ELIGIBILITY = [
  'Registered company, agency, institution, consultancy, or verified professional',
  'Valid government-issued identification of authorized representative',
  'Accurate business contact information and verifiable professional credentials',
  'Agreement to WBC policies, confidentiality, AML/compliance & membership terms',
  'Timely payment verification of the admin-configured Presidential VIP fee',
];

export const VIP_STATUS_LABELS: Record<VipMembershipStatus, { label: string; color: string }> = {
  draft: { label: 'Draft', color: 'bg-slate-100 text-slate-700 border-slate-300' },
  submitted: { label: 'Submitted', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  payment_pending: { label: 'Payment Pending', color: 'bg-amber-50 text-amber-800 border-amber-300' },
  payment_under_review: { label: 'Payment Under Review', color: 'bg-amber-50 text-amber-800 border-amber-300' },
  under_verification: { label: 'Under Verification', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  approved: { label: 'Approved', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  active: { label: 'Active', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  renewal_due: { label: 'Renewal Due', color: 'bg-orange-50 text-orange-800 border-orange-300' },
  expired: { label: 'Expired', color: 'bg-rose-50 text-rose-700 border-rose-200' },
  suspended: { label: 'Suspended', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  rejected: { label: 'Rejected', color: 'bg-red-100 text-red-800 border-red-300' },
};

export const PROVIDER_STATUS_LABELS: Record<ProviderApplicationStatus, { label: string; color: string }> = {
  submitted: { label: 'Application Submitted', color: 'bg-blue-50 text-blue-700 border-blue-200' },
  under_review: { label: 'Under Review', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  documents_required: { label: 'Documents Required', color: 'bg-amber-50 text-amber-800 border-amber-300' },
  approved: { label: 'Approved', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  active: { label: 'Active', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
  suspended: { label: 'Suspended', color: 'bg-rose-100 text-rose-800 border-rose-300' },
  rejected: { label: 'Rejected', color: 'bg-red-100 text-red-800 border-red-300' },
};

export const COMMISSION_CATEGORY_LABELS: Record<CommissionCategory, string> = {
  membership_fee: 'Membership Fee',
  renewal_fee: 'Membership Renewal Fee',
  provider_fee: 'Service Provider Registration Fee',
  referral_commission: 'Client Referral Commission',
  project_commission: 'Successful Business Project Commission',
  jv_fee: 'Joint Venture Facilitation Fee',
  marketing_package: 'Marketing & Promotion Package',
};

export const DEFAULT_UNCONFIGURED_SETTINGS: MembershipSettings = {
  currency: 'USD',
  vipFeeAmount: 0,
  vipRenewalAmount: 0,
  providerFeeAmount: 0,
  renewalMonths: 12,
  referralCommissionPct: 0,
  projectCommissionPct: 0,
  jvFacilitationPct: 0,
  paymentInstructions:
    'Official fee schedule and payment instructions are configured by WBC International Super Admin. Please check back once fees are published or confirm directly via www.wbcportal.com.',
  paymentMethods: ['Bank Wire Transfer', 'Authorized Portal Payment', 'Corporate Remittance'],
  feesConfigured: false,
  updatedByUid: 'system',
};

export const VIP_PORTAL_URL = 'https://www.wbcportal.com/membership';
export const SERVICE_PROVIDER_PORTAL_URL = 'https://www.wbcportal.com';
export const INVESTOR_PORTAL_URL = 'https://www.wbcportal.com';
