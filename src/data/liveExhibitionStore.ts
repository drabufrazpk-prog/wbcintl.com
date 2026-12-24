import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, handleFirestoreError, OperationType, storage } from '../firebase';

export type ExhibitorStatus = 'pending' | 'approved' | 'rejected' | 'suspended';
export type EnquiryStatus = 'new' | 'reviewed' | 'closed';
export type MeetingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface ExhibitorRecord {
  id: string;
  companyName: string;
  slug: string;
  regNumber: string;
  ownerName: string;
  representative: string;
  country: string;
  countryCode: string;
  city: string;
  address: string;
  category: string;
  hallId: string;
  email: string;
  whatsapp: string;
  website: string;
  description: string;
  productsSummary: string;
  logoUrl: string;
  bannerUrl: string;
  productImages: string[];
  videoUrl: string;
  catalogueUrl: string;
  socialLinks: string;
  status: ExhibitorStatus;
  isFeatured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ExhibitorInput {
  companyName: string;
  regNumber: string;
  ownerName: string;
  representative: string;
  country: string;
  countryCode: string;
  city: string;
  address: string;
  category: string;
  hallId: string;
  email: string;
  whatsapp: string;
  website: string;
  description: string;
  productsSummary: string;
  logoUrl: string;
  bannerUrl: string;
  productImages: string[];
  videoUrl: string;
  catalogueUrl: string;
  socialLinks: string;
}

export interface ExhibitionEnquiryRecord {
  id: string;
  exhibitorId: string;
  exhibitorName: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string;
  companyName: string;
  subject: string;
  message: string;
  enquiryType: 'enquiry' | 'quotation';
  status: EnquiryStatus;
  createdAt?: unknown;
}

export interface ExhibitionMeetingRecord {
  id: string;
  exhibitorId: string;
  exhibitorName: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string;
  companyName: string;
  preferredDate: string;
  topic: string;
  status: MeetingStatus;
  createdAt?: unknown;
}

const EXHIBITORS_COL = 'exhibitors';
const ENQUIRIES_COL = 'exhibitionEnquiries';
const MEETINGS_COL = 'exhibitionMeetings';

function clamp(str: string, max: number): string {
  return (str || '').trim().slice(0, max);
}

function sanitizeHttpUrl(url: string, max: number): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\/.+/i.test(trimmed)) return trimmed.slice(0, max);
  return '';
}

export function slugifyCompanyName(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 90);
  return base.length >= 2 ? base : 'exhibitor-company';
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now()}-${rand}`;
}

export const UPLOAD_LIMITS = {
  imageBytes: 5 * 1024 * 1024, // 5 MB
  pdfBytes: 15 * 1024 * 1024, // 15 MB
  videoBytes: 50 * 1024 * 1024, // 50 MB
} as const;

export async function uploadExhibitionAsset(
  file: File,
  folder: 'logos' | 'products' | 'videos' | 'catalogues',
): Promise<string> {
  if (folder === 'catalogues') {
    if (file.type !== 'application/pdf') {
      throw new Error('Only PDF files are allowed for catalogues.');
    }
    if (file.size > UPLOAD_LIMITS.pdfBytes) {
      throw new Error('PDF catalogue must be 15 MB or smaller.');
    }
  } else if (folder === 'videos') {
    if (!file.type.startsWith('video/')) {
      throw new Error('Only video files (MP4/WebM) are allowed.');
    }
    if (file.size > UPLOAD_LIMITS.videoBytes) {
      throw new Error('Video file must be 50 MB or smaller.');
    }
  } else {
    if (!file.type.startsWith('image/')) {
      throw new Error('Only image files (JPG, PNG, WebP) are allowed.');
    }
    if (file.size > UPLOAD_LIMITS.imageBytes) {
      throw new Error('Image file must be 5 MB or smaller.');
    }
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 60);
  const storageRef = ref(storage, `exhibition/${folder}/${Date.now()}_${safeName}`);
  await uploadBytes(storageRef, file, { contentType: file.type });
  return getDownloadURL(storageRef);
}

export async function listApprovedExhibitors(): Promise<ExhibitorRecord[]> {
  try {
    const q = query(
      collection(db, EXHIBITORS_COL),
      where('status', '==', 'approved'),
      limit(100),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ExhibitorRecord, 'id'>),
    }));
  } catch (err) {
    console.warn('Could not load approved exhibitors:', err);
    return [];
  }
}

export async function listAllExhibitorsForAdmin(): Promise<ExhibitorRecord[]> {
  try {
    const q = query(collection(db, EXHIBITORS_COL), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ExhibitorRecord, 'id'>),
    }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, EXHIBITORS_COL);
  }
}

export async function submitExhibitorRegistration(
  input: ExhibitorInput,
): Promise<{ id: string; slug: string }> {
  const companyName = clamp(input.companyName, 140);
  const ownerName = clamp(input.ownerName, 120);
  const country = clamp(input.country, 80);
  const city = clamp(input.city, 80);
  const email = clamp(input.email, 140);
  const description = clamp(input.description, 2000);

  if (companyName.length < 2) throw new Error('Company name is required.');
  if (ownerName.length < 2) throw new Error('Owner name is required.');
  if (country.length < 2 || city.length < 2) throw new Error('Country and city are required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Enter a valid company email.');
  if (description.length < 10) throw new Error('Company description must be at least 10 characters.');

  const id = makeDocId('ex');
  const slug = `${slugifyCompanyName(companyName)}-${id.slice(-4)}`.slice(0, 120);
  const cleanImages = (input.productImages || [])
    .map((u) => sanitizeHttpUrl(u, 1000))
    .filter(Boolean)
    .slice(0, 6);

  const payload = {
    companyName,
    slug,
    regNumber: clamp(input.regNumber, 80),
    ownerName,
    representative: clamp(input.representative, 120),
    country,
    countryCode: clamp(input.countryCode || 'UN', 6).toUpperCase(),
    city,
    address: clamp(input.address, 300),
    category: clamp(input.category || 'HEALTH EXPO', 100),
    hallId: clamp(input.hallId || 'hall-01-health-expo', 60),
    email,
    whatsapp: clamp(input.whatsapp, 40),
    website: sanitizeHttpUrl(input.website, 300),
    description,
    productsSummary: clamp(input.productsSummary, 1500),
    logoUrl: sanitizeHttpUrl(input.logoUrl, 1000),
    bannerUrl: sanitizeHttpUrl(input.bannerUrl, 1000),
    productImages: cleanImages,
    videoUrl: sanitizeHttpUrl(input.videoUrl, 500),
    catalogueUrl: sanitizeHttpUrl(input.catalogueUrl, 1000),
    socialLinks: clamp(input.socialLinks, 500),
    status: 'pending' as ExhibitorStatus,
    isFeatured: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, EXHIBITORS_COL, id), payload);
    return { id, slug };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `${EXHIBITORS_COL}/${id}`);
  }
}

export async function updateExhibitorAdmin(
  id: string,
  patch: Partial<Omit<ExhibitorRecord, 'id' | 'createdAt' | 'updatedAt'>>,
): Promise<void> {
  try {
    await updateDoc(doc(db, EXHIBITORS_COL, id), {
      ...patch,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${EXHIBITORS_COL}/${id}`);
  }
}

export async function deleteExhibitorAdmin(id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, EXHIBITORS_COL, id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `${EXHIBITORS_COL}/${id}`);
  }
}

export async function submitVisitorEnquiry(input: {
  exhibitorId: string;
  exhibitorName: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string;
  companyName: string;
  subject: string;
  message: string;
  enquiryType: 'enquiry' | 'quotation';
}): Promise<string> {
  const visitorName = clamp(input.visitorName, 120);
  const visitorEmail = clamp(input.visitorEmail, 140);
  const message = clamp(input.message, 2000);
  if (visitorName.length < 2) throw new Error('Your name is required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitorEmail)) throw new Error('Valid email is required.');
  if (message.length < 5) throw new Error('Message must be at least 5 characters.');

  const id = makeDocId('enq');
  try {
    await setDoc(doc(db, ENQUIRIES_COL, id), {
      exhibitorId: clamp(input.exhibitorId, 128),
      exhibitorName: clamp(input.exhibitorName, 140),
      visitorName,
      visitorEmail,
      visitorPhone: clamp(input.visitorPhone, 40),
      companyName: clamp(input.companyName, 140),
      subject: clamp(input.subject || 'Business Enquiry', 160),
      message,
      enquiryType: input.enquiryType,
      status: 'new',
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `${ENQUIRIES_COL}/${id}`);
  }
}

export async function listEnquiriesForAdmin(): Promise<ExhibitionEnquiryRecord[]> {
  try {
    const q = query(collection(db, ENQUIRIES_COL), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ExhibitionEnquiryRecord, 'id'>),
    }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, ENQUIRIES_COL);
  }
}

export async function updateEnquiryStatusAdmin(
  id: string,
  status: EnquiryStatus,
): Promise<void> {
  try {
    await updateDoc(doc(db, ENQUIRIES_COL, id), { status });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${ENQUIRIES_COL}/${id}`);
  }
}

export async function submitMeetingRequest(input: {
  exhibitorId: string;
  exhibitorName: string;
  visitorName: string;
  visitorEmail: string;
  visitorPhone: string;
  companyName: string;
  preferredDate: string;
  topic: string;
}): Promise<string> {
  const visitorName = clamp(input.visitorName, 120);
  const visitorEmail = clamp(input.visitorEmail, 140);
  const topic = clamp(input.topic, 300);
  if (visitorName.length < 2) throw new Error('Your name is required.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitorEmail)) throw new Error('Valid email is required.');
  if (topic.length < 3) throw new Error('Please describe the meeting topic.');

  const id = makeDocId('mtg');
  try {
    await setDoc(doc(db, MEETINGS_COL, id), {
      exhibitorId: clamp(input.exhibitorId, 128),
      exhibitorName: clamp(input.exhibitorName, 140),
      visitorName,
      visitorEmail,
      visitorPhone: clamp(input.visitorPhone, 40),
      companyName: clamp(input.companyName, 140),
      preferredDate: clamp(input.preferredDate || 'Flexible / To be scheduled', 60),
      topic,
      status: 'pending',
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `${MEETINGS_COL}/${id}`);
  }
}

export async function listMeetingsForAdmin(): Promise<ExhibitionMeetingRecord[]> {
  try {
    const q = query(collection(db, MEETINGS_COL), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ExhibitionMeetingRecord, 'id'>),
    }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, MEETINGS_COL);
  }
}

export async function updateMeetingStatusAdmin(
  id: string,
  status: MeetingStatus,
): Promise<void> {
  try {
    await updateDoc(doc(db, MEETINGS_COL, id), { status });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `${MEETINGS_COL}/${id}`);
  }
}
