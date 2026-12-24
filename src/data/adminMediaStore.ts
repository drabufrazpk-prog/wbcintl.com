import type { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { OperationType, auth, db, handleFirestoreError, storage } from '../firebase';
import type { AdSlotId } from './adSlotsData';
import { extractYouTubeId } from './adSlotsData';
import type { PlaylistVideoItem } from './videoPlaylistsStore';

export const BOOTSTRAPPED_ADMIN_EMAIL = 'wbcisd@gmail.com';
export const MEDIA_COLLECTION = 'mediaItems';
export const ADMINS_COLLECTION = 'admins';

// Blueprint validation constants (synchronized verbatim with firebase-blueprint.json & firestore.rules)
export const MEDIA_CONSTRAINTS = {
  TITLE_MAX: 140,
  SUBTITLE_MAX: 280,
  MEDIA_URL_MIN: 8,
  MEDIA_URL_MAX: 1000,
  TARGET_URL_MAX: 500,
  ADVERTISER_MAX: 120,
  ORDER_MIN: 0,
  ORDER_MAX: 999,
  URL_PATTERN: /^https?:\/\/.+/,
  ID_PATTERN: /^[a-zA-Z0-9_-]+$/,
};

export interface CloudMediaItem {
  id: string;
  slotId: AdSlotId;
  mediaType: 'flyer' | 'video';
  title: string;
  subtitle: string;
  mediaUrl: string;
  targetUrl: string;
  advertiserName: string;
  isActive: boolean;
  displayOrder: number;
  uploadedByUid: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface MediaItemInput {
  slotId: AdSlotId;
  mediaType: 'flyer' | 'video';
  title: string;
  subtitle: string;
  mediaUrl: string;
  targetUrl: string;
  advertiserName: string;
  isActive: boolean;
  displayOrder: number;
}

export interface AdminUserDoc {
  uid: string;
  displayName: string;
  role: 'admin';
  grantedByUid: string;
  createdAt: Timestamp | null;
}

export interface SlotMediaMeta {
  id: AdSlotId;
  label: string;
  mediaType: 'flyer' | 'video';
  placement: string;
  rateLabel: string;
}

export const SLOT_MEDIA_OPTIONS: SlotMediaMeta[] = [
  {
    id: 'public-announcement',
    label: 'Public Announcement (Double Size)',
    mediaType: 'flyer',
    placement: 'Directly Below Executive Class Video (50+ Flyers · 10s)',
    rateLabel: '$200 / PKR 50k',
  },
  {
    id: 'flyer',
    label: 'Single Size Flyer 1 (Front Page)',
    mediaType: 'flyer',
    placement: 'Top Flyer Slots Left (50+ Flyers · 10s)',
    rateLabel: '$100 / PKR 25k',
  },
  {
    id: 'flyer-2',
    label: 'Single Size Flyer 2 (Front Page)',
    mediaType: 'flyer',
    placement: 'Top Flyer Slots Right (50+ Flyers · 10s)',
    rateLabel: '$100 / PKR 25k',
  },
  {
    id: 'flyer-3',
    label: 'Single Size Flyer 3 (Front Page)',
    mediaType: 'flyer',
    placement: 'Above Innovation Forum Left (50+ Flyers · 10s)',
    rateLabel: '$100 / PKR 25k',
  },
  {
    id: 'flyer-4',
    label: 'Single Size Flyer 4 (Front Page)',
    mediaType: 'flyer',
    placement: 'Above Innovation Forum Right (50+ Flyers · 10s)',
    rateLabel: '$100 / PKR 25k',
  },
  {
    id: 'flyer-double',
    label: 'Double Size Flyer Slot',
    mediaType: 'flyer',
    placement: 'Full-Width Banner Contact Section (50+ Flyers · 10s)',
    rateLabel: '$200 / PKR 50k',
  },
  {
    id: 'executive-10s',
    label: 'Executive Class Video',
    mediaType: 'video',
    placement: 'Top Executive Class Showcase Player',
    rateLabel: '$500 / PKR 100k',
  },
  {
    id: 'video-10s-1',
    label: 'Business Class Video 1',
    mediaType: 'video',
    placement: '10-Sec Business Video (Top Left)',
    rateLabel: '$200 / PKR 50k',
  },
  {
    id: 'video-10s-2',
    label: 'Business Class Video 2',
    mediaType: 'video',
    placement: '10-Sec Business Video (Top Right)',
    rateLabel: '$200 / PKR 50k',
  },
  {
    id: 'video-10s-3',
    label: 'Business Class Video 3',
    mediaType: 'video',
    placement: '10-Sec Business Video (Forum Left)',
    rateLabel: '$200 / PKR 50k',
  },
  {
    id: 'video-10s-4',
    label: 'Business Class Video 4',
    mediaType: 'video',
    placement: '10-Sec Business Video (Forum Right)',
    rateLabel: '$200 / PKR 50k',
  },
];

export function getSlotMediaType(slotId: AdSlotId): 'flyer' | 'video' {
  const found = SLOT_MEDIA_OPTIONS.find((s) => s.id === slotId);
  return found ? found.mediaType : 'flyer';
}

export function isBootstrappedAdminUser(user: User | null): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email &&
      user.email.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
  );
}

export async function checkUserIsAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (isBootstrappedAdminUser(user)) return true;
  const path = `${ADMINS_COLLECTION}/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, ADMINS_COLLECTION, user.uid));
    return snap.exists() && snap.data()?.role === 'admin';
  } catch (error) {
    console.warn('Admin status check denied:', path, error);
    return false;
  }
}

export function validateMediaInput(input: MediaItemInput): string | null {
  const expectedType = getSlotMediaType(input.slotId);
  if (input.mediaType !== expectedType) {
    return `Selected slot expects a ${expectedType}.`;
  }
  const title = input.title.trim();
  if (!title || title.length > MEDIA_CONSTRAINTS.TITLE_MAX) {
    return `Title is required (max ${MEDIA_CONSTRAINTS.TITLE_MAX} characters).`;
  }
  if (input.subtitle.trim().length > MEDIA_CONSTRAINTS.SUBTITLE_MAX) {
    return `Subtitle must be under ${MEDIA_CONSTRAINTS.SUBTITLE_MAX} characters.`;
  }
  const mediaUrl = input.mediaUrl.trim();
  if (
    mediaUrl.length < MEDIA_CONSTRAINTS.MEDIA_URL_MIN ||
    mediaUrl.length > MEDIA_CONSTRAINTS.MEDIA_URL_MAX ||
    !MEDIA_CONSTRAINTS.URL_PATTERN.test(mediaUrl)
  ) {
    return 'Please provide a valid public URL starting with https:// or http:// (or upload a file).';
  }
  const targetUrl = input.targetUrl.trim();
  if (targetUrl) {
    if (
      targetUrl.length > MEDIA_CONSTRAINTS.TARGET_URL_MAX ||
      !MEDIA_CONSTRAINTS.URL_PATTERN.test(targetUrl)
    ) {
      return 'Click-through target link must start with https:// or http://.';
    }
  }
  if (input.advertiserName.trim().length > MEDIA_CONSTRAINTS.ADVERTISER_MAX) {
    return `Advertiser name must be under ${MEDIA_CONSTRAINTS.ADVERTISER_MAX} characters.`;
  }
  const order = Number(input.displayOrder);
  if (!Number.isInteger(order) || order < MEDIA_CONSTRAINTS.ORDER_MIN || order > MEDIA_CONSTRAINTS.ORDER_MAX) {
    return `Display order must be a whole number between 0 and ${MEDIA_CONSTRAINTS.ORDER_MAX}.`;
  }
  return null;
}

function mapMediaDoc(id: string, data: Record<string, unknown>): CloudMediaItem {
  return {
    id,
    slotId: String(data.slotId || 'flyer') as AdSlotId,
    mediaType: data.mediaType === 'video' ? 'video' : 'flyer',
    title: String(data.title || ''),
    subtitle: String(data.subtitle || ''),
    mediaUrl: String(data.mediaUrl || ''),
    targetUrl: String(data.targetUrl || ''),
    advertiserName: String(data.advertiserName || ''),
    isActive: Boolean(data.isActive),
    displayOrder: typeof data.displayOrder === 'number' ? data.displayOrder : 0,
    uploadedByUid: String(data.uploadedByUid || ''),
    createdAt: (data.createdAt as Timestamp) || null,
    updatedAt: (data.updatedAt as Timestamp) || null,
  };
}

/** Public homepage loader: strictly queries active media items only. */
export async function listPublicActiveMedia(): Promise<CloudMediaItem[]> {
  try {
    const q = query(
      collection(db, MEDIA_COLLECTION),
      where('isActive', '==', true),
      limit(300)
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => mapMediaDoc(d.id, d.data()))
      .sort((a, b) => a.displayOrder - b.displayOrder);
  } catch (error) {
    // Do not crash public homepage if rules/network momentarily fail
    console.warn('Public media load skipped:', error);
    return [];
  }
}

/** Admin portal loader: lists all media items (active + hidden drafts). */
export async function listAllAdminMedia(): Promise<CloudMediaItem[]> {
  try {
    const q = query(
      collection(db, MEDIA_COLLECTION),
      orderBy('updatedAt', 'desc'),
      limit(300)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapMediaDoc(d.id, d.data()));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, MEDIA_COLLECTION);
  }
}

export async function createMediaItem(input: MediaItemInput): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('You must be signed in as an admin.');
  const validationError = validateMediaInput(input);
  if (validationError) throw new Error(validationError);

  try {
    const docRef = await addDoc(collection(db, MEDIA_COLLECTION), {
      slotId: input.slotId,
      mediaType: input.mediaType,
      title: input.title.trim(),
      subtitle: input.subtitle.trim(),
      mediaUrl: input.mediaUrl.trim(),
      targetUrl: input.targetUrl.trim(),
      advertiserName: input.advertiserName.trim(),
      isActive: Boolean(input.isActive),
      displayOrder: Math.round(Number(input.displayOrder)),
      uploadedByUid: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, MEDIA_COLLECTION);
  }
}

export async function updateMediaItem(id: string, input: MediaItemInput): Promise<void> {
  const validationError = validateMediaInput(input);
  if (validationError) throw new Error(validationError);
  const path = `${MEDIA_COLLECTION}/${id}`;
  try {
    await updateDoc(doc(db, MEDIA_COLLECTION, id), {
      slotId: input.slotId,
      mediaType: input.mediaType,
      title: input.title.trim(),
      subtitle: input.subtitle.trim(),
      mediaUrl: input.mediaUrl.trim(),
      targetUrl: input.targetUrl.trim(),
      advertiserName: input.advertiserName.trim(),
      isActive: Boolean(input.isActive),
      displayOrder: Math.round(Number(input.displayOrder)),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function toggleMediaActive(item: CloudMediaItem): Promise<void> {
  await updateMediaItem(item.id, {
    slotId: item.slotId,
    mediaType: item.mediaType,
    title: item.title,
    subtitle: item.subtitle,
    mediaUrl: item.mediaUrl,
    targetUrl: item.targetUrl,
    advertiserName: item.advertiserName,
    isActive: !item.isActive,
    displayOrder: item.displayOrder,
  });
}

export async function deleteMediaItem(id: string): Promise<void> {
  const path = `${MEDIA_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, MEDIA_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/** Upload flyer image or MP4 video file directly to Firebase Storage with progress callback. */
export function uploadMediaFileToStorage(
  file: File,
  slotId: AdSlotId,
  onProgress: (percent: number) => void
): Promise<string> {
  return new Promise((resolve, reject) => {
    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
    const objectPath = `wbc-media/${slotId}/${Date.now()}-${safeName}`;
    const storageRef = ref(storage, objectPath);
    const task = uploadBytesResumable(storageRef, file, {
      contentType: file.type || undefined,
    });

    task.on(
      'state_changed',
      (snapshot) => {
        const pct = Math.round((snapshot.bytesTransferred / Math.max(snapshot.totalBytes, 1)) * 100);
        onProgress(pct);
      },
      (err) => {
        reject(err);
      },
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve(url);
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}

/** Admin Registry helpers (only usable by verified bootstrapped admin wbcisd@gmail.com). */
export async function listAdminUsers(): Promise<AdminUserDoc[]> {
  try {
    const q = query(collection(db, ADMINS_COLLECTION), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: d.id,
        displayName: String(data.displayName || ''),
        role: 'admin',
        grantedByUid: String(data.grantedByUid || ''),
        createdAt: (data.createdAt as Timestamp) || null,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, ADMINS_COLLECTION);
  }
}

export async function addAdminUser(uid: string, displayName: string): Promise<void> {
  const actorUid = auth.currentUser?.uid;
  if (!actorUid) throw new Error('Sign in as the primary admin first.');
  const cleanUid = uid.trim();
  const cleanName = displayName.trim();
  if (!cleanUid || cleanUid.length > 128 || !MEDIA_CONSTRAINTS.ID_PATTERN.test(cleanUid)) {
    throw new Error('Please enter a valid Firebase User UID.');
  }
  if (!cleanName || cleanName.length > 120) {
    throw new Error('Please enter a display name (max 120 characters).');
  }
  const path = `${ADMINS_COLLECTION}/${cleanUid}`;
  try {
    await setDoc(doc(db, ADMINS_COLLECTION, cleanUid), {
      uid: cleanUid,
      displayName: cleanName,
      role: 'admin',
      grantedByUid: actorUid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAdminUser(uid: string): Promise<void> {
  const path = `${ADMINS_COLLECTION}/${uid}`;
  try {
    await deleteDoc(doc(db, ADMINS_COLLECTION, uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

/** Helper to turn active Firestore video items for a slot into MultiVideoSlotPlayer items. */
export function cloudVideosToPlaylistItems(
  allMedia: CloudMediaItem[],
  slotId: AdSlotId
): PlaylistVideoItem[] {
  return allMedia
    .filter((m) => m.isActive && m.mediaType === 'video' && m.slotId === slotId)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((m) => {
      const ytId = extractYouTubeId(m.mediaUrl);
      if (ytId) {
        return {
          id: `cloud-${m.id}`,
          title: m.title,
          kind: 'youtube' as const,
          src: ytId,
          watchUrl: m.mediaUrl,
        };
      }
      return {
        id: `cloud-${m.id}`,
        title: m.title,
        kind: 'mp4' as const,
        src: m.mediaUrl,
      };
    });
}

/** Helper to get ALL active Firestore flyers for a slot (supports 50+ rotating every 10s). */
export function getActiveCloudFlyers(
  allMedia: CloudMediaItem[],
  slotId: AdSlotId
): CloudMediaItem[] {
  return allMedia
    .filter((m) => m.isActive && m.mediaType === 'flyer' && m.slotId === slotId)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

/** Helper to get the primary active Firestore flyer for a slot. */
export function getActiveCloudFlyer(
  allMedia: CloudMediaItem[],
  slotId: AdSlotId
): CloudMediaItem | undefined {
  return getActiveCloudFlyers(allMedia, slotId)[0];
}
