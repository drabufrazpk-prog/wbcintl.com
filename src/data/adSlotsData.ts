import { portalLink } from './wbcData';

export type AdCurrency = 'USD' | 'GBP' | 'EUR' | 'PKR';

export type AdSlotId =
  | 'executive-10s'
  | 'public-announcement'
  | 'flyer-double'
  | 'flyer'
  | 'flyer-2'
  | 'flyer-3'
  | 'flyer-4'
  | 'video-10s-1'
  | 'video-10s-2'
  | 'video-10s-3'
  | 'video-10s-4';

export type AdPaymentMethodId = 'wbc-portal' | 'bank-transfer' | 'mobile-wallet' | 'qr-pay';

export interface AdSlotOption {
  id: AdSlotId;
  type: 'flyer' | 'video';
  shortLabel: string;
  title: string;
  slotTag: string;
  durationLabel: string;
  summary: string;
  pricing: Record<AdCurrency, number>;
  features: string[];
  defaultVideoId?: string;
  defaultVideoUrl?: string;
  defaultVideoTitle?: string;
}

export const CURRENCY_META: Record<AdCurrency, { symbol: string; label: string; region: string }> = {
  USD: { symbol: '$', label: 'USD ($)', region: 'International' },
  GBP: { symbol: '£', label: 'GBP (£)', region: 'United Kingdom' },
  EUR: { symbol: '€', label: 'EUR (€)', region: 'Europe' },
  PKR: { symbol: 'PKR ', label: 'PKR', region: 'Pakistan' },
};

export const FREE_WBC_VIDEOS = [
  {
    slotId: 'video-10s-1' as AdSlotId,
    slotNumber: '1',
    youtubeId: 'nQSYqC52LZU',
    watchUrl: 'https://youtu.be/nQSYqC52LZU?si=tYXSbcWhzflOUalq',
    title: 'WBC International — Business Class Video 1',
    subtitle: 'Free WBC showcase running until booked by an advertiser',
  },
  {
    slotId: 'video-10s-2' as AdSlotId,
    slotNumber: '2',
    youtubeId: 'FXqQAdZuQX0',
    watchUrl: 'https://youtu.be/FXqQAdZuQX0?si=z1ETmt8KA_B7zFtv',
    title: 'WBC International — Business Class Video 2',
    subtitle: 'Free WBC showcase running until booked by an advertiser',
  },
];

export const AD_SLOT_OPTIONS: AdSlotOption[] = [
  {
    id: 'executive-10s',
    type: 'video',
    shortLabel: 'Executive Class Video',
    title: 'Executive Class Video — 10-Second Slot',
    slotTag: 'Executive Class Video',
    durationLabel: '10-second promo video · 30 days',
    summary:
      'Flagship Executive Class video placement right beneath the World-Leading Companies recognition showcase on the WBC International home page.',
    pricing: {
      USD: 500,
      GBP: 500,
      EUR: 500,
      PKR: 100000,
    },
    features: [
      'Top Executive Class homepage placement',
      '10-second continuous rotating showcase',
      'Direct click-through & portal booking link',
      'Global reach across 100 target countries',
    ],
  },
  {
    id: 'public-announcement',
    type: 'flyer',
    shortLabel: 'Public Announcement (Double Size)',
    title: 'Public Announcement — Double Size Flyer Banner',
    slotTag: 'Public Announcement',
    durationLabel: '30-day homepage display · Double size · 10-sec rotation',
    summary:
      'Executive full-width double-size Public Announcement banner directly below the Executive Class Video on the WBC International home page. Supports 50+ rotating flyers.',
    pricing: {
      USD: 200,
      GBP: 200,
      EUR: 200,
      PKR: 50000,
    },
    features: [
      'Prime placement directly below Executive Class Video',
      'Full-width double-size banner (2x standard flyer size)',
      '10-second auto-rotation supporting 50+ announcements',
      'Direct click-through link to your website or WhatsApp',
    ],
  },
  {
    id: 'flyer-double',
    type: 'flyer',
    shortLabel: 'Double Size Flyer Slot',
    title: 'TO LET — Double Size Flyer Slot',
    slotTag: 'Double Size Flyer',
    durationLabel: '30-day homepage display · Double size · 10-sec rotation',
    summary:
      'Full-width double-size featured flyer banner (2x standard flyer size) displayed prominently on the WBC International home page. Supports 50+ rotating flyers.',
    pricing: {
      USD: 200,
      GBP: 200,
      EUR: 200,
      PKR: 50000,
    },
    features: [
      'Full-width double-size banner (2x standard flyer size)',
      '10-second auto-rotation supporting 50+ flyers',
      'Direct click-through link to your website or WhatsApp',
      'Global audience across 100 target countries',
    ],
  },
  {
    id: 'flyer',
    type: 'flyer',
    shortLabel: 'Single Size Flyer 1',
    title: 'Single Size Flyer Slot (Front Page) — 1',
    slotTag: 'Flyer 1',
    durationLabel: '30-day homepage display · 10-sec rotation',
    summary:
      'Display your company flyer, trade offer, event banner, or product poster in Single Size Flyer Slot 1 on the WBC International front page. Rotates every 10 seconds.',
    pricing: {
      USD: 100,
      GBP: 100,
      EUR: 100,
      PKR: 25000,
    },
    features: [
      'Front page Single Size Flyer placement (Slot 1)',
      '10-second auto-rotation supporting 50+ flyers',
      'Direct click-through link to your website or WhatsApp',
      'High-resolution poster or flyer display (JPG / PNG / WebP)',
    ],
  },
  {
    id: 'flyer-2',
    type: 'flyer',
    shortLabel: 'Single Size Flyer 2',
    title: 'Single Size Flyer Slot (Front Page) — 2',
    slotTag: 'Flyer 2',
    durationLabel: '30-day homepage display · 10-sec rotation',
    summary:
      'Display your company flyer, trade offer, event banner, or product poster in Single Size Flyer Slot 2 on the WBC International front page. Rotates every 10 seconds.',
    pricing: {
      USD: 100,
      GBP: 100,
      EUR: 100,
      PKR: 25000,
    },
    features: [
      'Front page Single Size Flyer placement (Slot 2)',
      '10-second auto-rotation supporting 50+ flyers',
      'Direct click-through link to your website or WhatsApp',
      'High-resolution poster or flyer display (JPG / PNG / WebP)',
    ],
  },
  {
    id: 'flyer-3',
    type: 'flyer',
    shortLabel: 'Single Size Flyer 3',
    title: 'Single Size Flyer Slot (Front Page) — 3',
    slotTag: 'Flyer 3',
    durationLabel: '30-day homepage display · 10-sec rotation',
    summary:
      'Display your company flyer, trade offer, event banner, or product poster in Single Size Flyer Slot 3 above the Student Innovation Forum. Rotates every 10 seconds.',
    pricing: {
      USD: 100,
      GBP: 100,
      EUR: 100,
      PKR: 25000,
    },
    features: [
      'Front page Single Size Flyer placement above Innovation Forum (Slot 3)',
      '10-second auto-rotation supporting 50+ flyers',
      'Direct click-through link to your website or WhatsApp',
      'High-resolution poster or flyer display (JPG / PNG / WebP)',
    ],
  },
  {
    id: 'flyer-4',
    type: 'flyer',
    shortLabel: 'Single Size Flyer 4',
    title: 'Single Size Flyer Slot (Front Page) — 4',
    slotTag: 'Flyer 4',
    durationLabel: '30-day homepage display · 10-sec rotation',
    summary:
      'Display your company flyer, trade offer, event banner, or product poster in Single Size Flyer Slot 4 above the Student Innovation Forum. Rotates every 10 seconds.',
    pricing: {
      USD: 100,
      GBP: 100,
      EUR: 100,
      PKR: 25000,
    },
    features: [
      'Front page Single Size Flyer placement above Innovation Forum (Slot 4)',
      '10-second auto-rotation supporting 50+ flyers',
      'Direct click-through link to your website or WhatsApp',
      'High-resolution poster or flyer display (JPG / PNG / WebP)',
    ],
  },
  {
    id: 'video-10s-1',
    type: 'video',
    shortLabel: 'Business Class Video 1',
    title: 'Business Class Video 1 — 10-Second Slot',
    slotTag: 'Business Class Video 1',
    durationLabel: '10-second promo video · 30 days',
    summary:
      'Feature your 10-second promotional video in Business Class Video 1 on the WBC International home page.',
    pricing: {
      USD: 200,
      GBP: 200,
      EUR: 200,
      PKR: 50000,
    },
    features: [
      'Dedicated 16:9 homepage video slot (Business Class Video 1)',
      'Supports YouTube video embed or link submission',
      'Direct booking/inquiry button linked to your business',
      '30-day global display across 100 target countries',
    ],
    defaultVideoId: 'nQSYqC52LZU',
    defaultVideoUrl: 'https://youtu.be/nQSYqC52LZU?si=tYXSbcWhzflOUalq',
    defaultVideoTitle: 'WBC International — Business Class Video 1',
  },
  {
    id: 'video-10s-2',
    type: 'video',
    shortLabel: 'Business Class Video 2',
    title: 'Business Class Video 2 — 10-Second Slot',
    slotTag: 'Business Class Video 2',
    durationLabel: '10-second promo video · 30 days',
    summary:
      'Feature your 10-second promotional video in Business Class Video 2 on the WBC International home page.',
    pricing: {
      USD: 200,
      GBP: 200,
      EUR: 200,
      PKR: 50000,
    },
    features: [
      'Dedicated 16:9 homepage video slot (Business Class Video 2)',
      'Supports YouTube video embed or link submission',
      'Direct booking/inquiry button linked to your business',
      '30-day global display across 100 target countries',
    ],
    defaultVideoId: 'FXqQAdZuQX0',
    defaultVideoUrl: 'https://youtu.be/FXqQAdZuQX0?si=z1ETmt8KA_B7zFtv',
    defaultVideoTitle: 'WBC International — Business Class Video 2',
  },
  {
    id: 'video-10s-3',
    type: 'video',
    shortLabel: 'Business Class Video 3',
    title: 'Business Class Video 3 — 10-Second Slot',
    slotTag: 'Business Class Video 3',
    durationLabel: '10-second promo video · 30 days',
    summary:
      'Placed directly above the WBC Student Innovation & Investor Forum section. Reserve Business Class Video 3 for your 10-second brand video.',
    pricing: {
      USD: 200,
      GBP: 200,
      EUR: 200,
      PKR: 50000,
    },
    features: [
      'Prime placement above Student Innovation & Investor Forum (Video 3)',
      'Autoplay continuous loop with Play/Pause and Mute controls',
      'Direct booking/inquiry button linked to your business',
      '30-day global display across 100 target countries',
    ],
  },
  {
    id: 'video-10s-4',
    type: 'video',
    shortLabel: 'Business Class Video 4',
    title: 'Business Class Video 4 — 10-Second Slot',
    slotTag: 'Business Class Video 4',
    durationLabel: '10-second promo video · 30 days',
    summary:
      'Placed directly above the WBC Student Innovation & Investor Forum section. Reserve Business Class Video 4 for your 10-second brand video.',
    pricing: {
      USD: 200,
      GBP: 200,
      EUR: 200,
      PKR: 50000,
    },
    features: [
      'Prime placement above Student Innovation & Investor Forum (Video 4)',
      'Autoplay continuous loop with Play/Pause and Mute controls',
      'Direct booking/inquiry button linked to your business',
      '30-day global display across 100 target countries',
    ],
  },
];

export interface AdPaymentMethod {
  id: AdPaymentMethodId;
  label: string;
  subtitle: string;
  instructions: string;
  requiresRef?: boolean;
  refPlaceholder?: string;
}

export const AD_PAYMENT_METHODS: AdPaymentMethod[] = [
  {
    id: 'wbc-portal',
    label: 'Online Checkout (WBC Portal)',
    subtitle: 'Card / International Payment on www.wbcportal.com',
    instructions:
      'Complete your booking registration here and open the secure checkout directly on www.wbcportal.com with your booking reference and selected package attached.',
  },
  {
    id: 'bank-transfer',
    label: 'Bank Transfer / IBAN Wire',
    subtitle: 'USD / GBP / EUR / PKR corporate account transfer',
    instructions:
      'Submit your booking to generate your official reference number. Share the transfer slip via WhatsApp (+92-305-55-444-75) or email global@wbcintl.com for slot activation after payment verification on www.wbcportal.com.',
    requiresRef: true,
    refPlaceholder: 'Optional: Bank transfer / wire reference ID',
  },
  {
    id: 'mobile-wallet',
    label: 'EasyPaisa / JazzCash (Pakistan)',
    subtitle: 'Flyer PKR 25,000 · Video PKR 50,000 · Executive PKR 100,000',
    instructions:
      'For Pakistan advertisers paying in PKR. Confirm the official wallet number on www.wbcportal.com or via WhatsApp (+92-305-55-444-75) before transferring, then enter your transaction ID below.',
    requiresRef: true,
    refPlaceholder: 'Optional: EasyPaisa / JazzCash TID',
  },
  {
    id: 'qr-pay',
    label: 'Official WBC QR Payment',
    subtitle: 'Scan the official WBC QR code to open the payment portal',
    instructions:
      'Scan the official WBC QR code shown below to open the payment desk and confirm your booking reference.',
    requiresRef: true,
    refPlaceholder: 'Optional: Payment receipt or reference ID',
  },
];

export interface SavedAdBooking {
  reference: string;
  createdAt: string;
  slotId: AdSlotId;
  slotLabel: string;
  currency: AdCurrency;
  months: number;
  unitPrice: number;
  totalPrice: number;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  countryCity: string;
  targetUrl: string;
  creativeTitle: string;
  videoUrl: string;
  notes: string;
  paymentMethod: AdPaymentMethodId;
  paymentRef: string;
  portalBookingUrl: string;
}

export function formatAdPrice(amount: number, currency: AdCurrency): string {
  const { symbol } = CURRENCY_META[currency];
  return `${symbol}${amount.toLocaleString('en-US')}`;
}

export function extractYouTubeId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  const match = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

export const SITE_BASE_URL = 'https://www.wbcintl.com';

export function isValidAdSlotId(value: string | null | undefined): value is AdSlotId {
  if (!value) return false;
  return AD_SLOT_OPTIONS.some((option) => option.id === value);
}

export function buildSiteAdvertiseDeepLink(slot?: AdSlotId, currency?: AdCurrency): string {
  const params = new URLSearchParams();
  if (slot) params.set('slot', slot);
  if (currency) params.set('currency', currency);
  const qs = params.toString();
  return qs ? `${SITE_BASE_URL}/advertise?${qs}` : `${SITE_BASE_URL}/advertise`;
}

export function buildAdPortalBookingUrl(params: {
  slot?: AdSlotId;
  currency?: AdCurrency;
  months?: number;
  reference?: string;
  paymentMethod?: AdPaymentMethodId;
}): string {
  const query: Record<string, string> = { type: 'to-let-ad' };
  if (params.slot) query.slot = params.slot;
  if (params.currency) query.currency = params.currency;
  if (params.months) query.months = String(params.months);
  if (params.reference) query.ref = params.reference;
  if (params.paymentMethod) query.payment = params.paymentMethod;
  return portalLink('ad-booking', query);
}

export const AD_BOOKING_STORAGE_KEY = 'wbc_to_let_ad_bookings_v1';

export function loadSavedAdBookings(): SavedAdBooking[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(AD_BOOKING_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistAdBooking(booking: SavedAdBooking): SavedAdBooking[] {
  const existing = loadSavedAdBookings().filter((b) => b.reference !== booking.reference);
  const next = [booking, ...existing].slice(0, 10);
  try {
    window.localStorage.setItem(AD_BOOKING_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota failures
  }
  return next;
}
