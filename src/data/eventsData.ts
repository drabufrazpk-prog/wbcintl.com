import {
  Award,
  Briefcase,
  Cpu,
  Globe2,
  HeartPulse,
  Lightbulb,
  Mic2,
  Shirt,
  Sparkles,
  Users,
  Utensils,
  Wrench,
} from 'lucide-react';
import { GLOBAL_COUNTRIES, GLOBAL_REGIONS, type GlobalRegion } from './globalNetwork';

export const EVENT_REGIONS_LABEL = 'Europe · Asia · Americas · Africa · Pakistan · Qatar';

export const LEADERSHIP_CATEGORIES = [
  'Best Global Business Leader',
  'Best Chief Executive Officer (CEO)',
  'Best Women Business Leader',
  'Best Young Entrepreneur',
  'Best Exporter & Trade Enterprise',
  'Best Emerging Startup',
  'Best Digital & IT Innovator',
  'Best Industrial Manufacturer',
  'Best Corporate Social Impact',
  'Best International Franchise Brand',
];

export const CONFERENCE_SEMINAR_TRACKS = [
  {
    icon: Mic2,
    title: 'Keynote Summits & Leadership Panels',
    desc: 'High-level keynote addresses and executive discussions with global CEOs, diplomats, chambers, and policy leaders.',
  },
  {
    icon: Briefcase,
    title: 'Executive Seminars & Masterclasses',
    desc: 'Practical leadership seminars on cross-border expansion, governance, corporate finance, taxation, and trade strategy.',
  },
  {
    icon: Lightbulb,
    title: 'Startup & Investor Pitch Sessions',
    desc: 'Curated pitch arenas connecting founders, innovators, and scalable ventures with angel and institutional investors.',
  },
  {
    icon: Award,
    title: 'Women Leadership & Empowerment Forum',
    desc: 'Celebrating women founders, corporate executives, and entrepreneurs driving inclusive international business growth.',
  },
  {
    icon: Globe2,
    title: 'Global Trade, Export & JV Seminar',
    desc: 'Focused workshops on import–export corridors, Country & City Joint Ventures, franchising, and B2B matchmaking.',
  },
  {
    icon: Users,
    title: 'Youth Entrepreneurship & Networking',
    desc: 'Mentorship clinics, student innovation showcases, and structured networking sessions for emerging global leaders.',
  },
];

export const LEADERSHIP_PARTICIPATION_OPTIONS = [
  {
    id: 'nominee',
    title: 'Award Nomination',
    audience: 'CEOs, Founders, Women Leaders & Companies',
    desc: 'Submit your nomination across any of the 10 international leadership recognition categories.',
    cta: 'Nominate on Portal',
  },
  {
    id: 'delegate',
    title: 'Conference & Seminar Delegate',
    audience: 'Executives, Professionals & Business Owners',
    desc: 'Attend keynote sessions, executive seminars, networking lounges, and panel forums.',
    cta: 'Book Delegate Pass',
  },
  {
    id: 'speaker',
    title: 'Speaker / Panelist Application',
    audience: 'Industry Leaders, Advisors & Academics',
    desc: 'Apply to address global audiences as a keynote speaker, moderator, or seminar panelist.',
    cta: 'Apply as Speaker',
  },
  {
    id: 'sponsor',
    title: 'Corporate Table & Sponsorship',
    audience: 'Corporations, Chambers & Institutions',
    desc: 'Reserve VIP tables, stage branding, and corporate hospitality packages via the portal.',
    cta: 'Sponsor on Portal',
  },
];

export const EXPO_SECTORS = [
  {
    icon: HeartPulse,
    title: 'Health',
    desc: 'Hospitals, pharmaceuticals, surgical instruments, diagnostics & medical technology.',
  },
  {
    icon: Utensils,
    title: 'Food',
    desc: 'Processed foods, agri-exports, rice, beverages, halal products & hospitality supply.',
  },
  {
    icon: Sparkles,
    title: 'Beauty',
    desc: 'Cosmetics, skincare, perfumes, personal care, salon brands & wellness products.',
  },
  {
    icon: Shirt,
    title: 'Cloth & Textile',
    desc: 'Garments, fabrics, home textiles, designer apparel, fashion & leather goods.',
  },
  {
    icon: Wrench,
    title: 'Machinery',
    desc: 'Industrial machinery, heavy equipment, packaging lines, power & agricultural systems.',
  },
  {
    icon: Cpu,
    title: 'Robotics',
    desc: 'Automation, AI robotics, smart manufacturing, industrial sensors & future tech.',
  },
];

export interface HostRegionGroup {
  region: GlobalRegion;
  countries: { code: string; name: string; cities: string[] }[];
}

export const HOST_REGIONS: HostRegionGroup[] = GLOBAL_REGIONS.filter(
  (r): r is GlobalRegion => r !== 'All',
).map((region) => ({
  region,
  countries: GLOBAL_COUNTRIES.filter((c) => c.region === region).map((c) => ({
    code: c.code,
    name: c.name,
    cities: c.cities,
  })),
}));
