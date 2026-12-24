import {
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  ALLOWED_FILE_EXTENSIONS,
  BOOTSTRAPPED_ADMIN_EMAILS,
  FILE_CHUNK_CHARS,
  MAX_CHAT_FILE_BYTES,
  type AccountStatus,
  type AdminRegistryRecord,
  type AvailabilityStatus,
  type ChatFileRecord,
  type ChatMessageRecord,
  type ChatNotificationRecord,
  type ChatPlatformStats,
  type ChatReadStateRecord,
  type ChatReportRecord,
  type ChatUserPrivate,
  type ChatUserPublic,
  type ConversationRecord,
  type NotificationType,
  type ReportStatus,
  type ReportTargetType,
} from './chatTypes';

function sanitizeId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
}

function makeDocId(prefix: string): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 14)
      : Math.random().toString(36).slice(2, 12);
  return sanitizeId(`${prefix}_${Date.now().toString(36)}_${rand}`);
}

export function getDirectConversationId(uidA: string, uidB: string): string {
  const sorted = [uidA, uidB].sort();
  return sanitizeId(`dm_${sorted[0]}_${sorted[1]}`);
}

export function isBootstrappedAdminEmail(email: string | null | undefined, verified?: boolean): boolean {
  if (!verified || !email) return false;
  return BOOTSTRAPPED_ADMIN_EMAILS.includes(email.toLowerCase());
}

export async function signInWithGoogleForChat(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutFromChat(): Promise<void> {
  const current = auth.currentUser;
  if (current) {
    try {
      await updateDoc(doc(db, 'chatUsers', current.uid), {
        availability: 'offline',
        lastSeenAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Ignore offline/missing profile update on logout
    }
  }
  await signOut(auth);
}

export async function checkIsChatAdmin(user: User): Promise<boolean> {
  if (isBootstrappedAdminEmail(user.email, user.emailVerified)) {
    return true;
  }
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function ensureUserChatProfile(user: User): Promise<{
  publicProfile: ChatUserPublic;
  privateProfile: ChatUserPrivate;
}> {
  const pubRef = doc(db, 'chatUsers', user.uid);
  const privRef = doc(db, 'chatUsers', user.uid, 'private', 'account');

  let publicProfile: ChatUserPublic;
  try {
    const pubSnap = await getDoc(pubRef);
    if (!pubSnap.exists()) {
      const payload = {
        uid: user.uid,
        displayName: (user.displayName || user.email?.split('@')[0] || 'WBC Member').slice(0, 120),
        photoUrl: user.photoURL && /^https?:\/\//i.test(user.photoURL) ? user.photoURL.slice(0, 1000) : '',
        country: 'Pakistan',
        companyName: '',
        designation: 'WBC Member',
        about: 'Available on WBC International Chat.',
        availability: 'online' as AvailabilityStatus,
        lastSeenAt: serverTimestamp(),
        status: 'active' as AccountStatus,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      await setDoc(pubRef, payload);
      const fresh = await getDoc(pubRef);
      publicProfile = fresh.data() as ChatUserPublic;
    } else {
      publicProfile = pubSnap.data() as ChatUserPublic;
      // Set online on session entry without disturbing suspended status
      if (publicProfile.status === 'active') {
        await updateDoc(pubRef, {
          availability: publicProfile.availability === 'offline' ? 'online' : publicProfile.availability,
          lastSeenAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `chatUsers/${user.uid}`);
  }

  let privateProfile: ChatUserPrivate;
  try {
    const privSnap = await getDoc(privRef);
    if (!privSnap.exists()) {
      const privPayload = {
        email: (user.email || 'member@wbcintl.com').slice(0, 140),
        notifyInApp: true,
        notifySound: true,
        notifyPreview: true,
        showReadReceipts: true,
        showOnlineStatus: true,
        updatedAt: serverTimestamp(),
      };
      await setDoc(privRef, privPayload);
      const freshPriv = await getDoc(privRef);
      privateProfile = freshPriv.data() as ChatUserPrivate;
    } else {
      privateProfile = privSnap.data() as ChatUserPrivate;
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `chatUsers/${user.uid}/private/account`);
  }

  return { publicProfile, privateProfile };
}

export async function updateMyPublicProfile(
  uid: string,
  updates: Partial<Pick<ChatUserPublic, 'displayName' | 'photoUrl' | 'country' | 'companyName' | 'designation' | 'about' | 'availability'>>
): Promise<void> {
  try {
    const cleanUpdates: Record<string, unknown> = {
      ...updates,
      lastSeenAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (typeof cleanUpdates.photoUrl === 'string') {
      const trimmed = cleanUpdates.photoUrl.trim();
      cleanUpdates.photoUrl = /^https?:\/\//i.test(trimmed) ? trimmed.slice(0, 1000) : '';
    }
    if (typeof cleanUpdates.displayName === 'string') {
      cleanUpdates.displayName = cleanUpdates.displayName.trim().slice(0, 120) || 'WBC Member';
    }
    await updateDoc(doc(db, 'chatUsers', uid), cleanUpdates);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `chatUsers/${uid}`);
  }
}

export async function updateMyPresence(uid: string, availability: AvailabilityStatus): Promise<void> {
  try {
    await updateDoc(doc(db, 'chatUsers', uid), {
      availability,
      lastSeenAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Presence update skipped:', err);
  }
}

export async function updateMyPrivateAccount(
  uid: string,
  updates: Pick<ChatUserPrivate, 'email' | 'notifyInApp' | 'notifySound' | 'notifyPreview' | 'showReadReceipts' | 'showOnlineStatus'>
): Promise<void> {
  try {
    await setDoc(doc(db, 'chatUsers', uid, 'private', 'account'), {
      email: updates.email.trim().slice(0, 140),
      notifyInApp: Boolean(updates.notifyInApp),
      notifySound: Boolean(updates.notifySound),
      notifyPreview: Boolean(updates.notifyPreview),
      showReadReceipts: Boolean(updates.showReadReceipts),
      showOnlineStatus: Boolean(updates.showOnlineStatus),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `chatUsers/${uid}/private/account`);
  }
}

// --- Real-time Subscriptions ---

export function subscribeDirectoryUsers(
  onData: (users: ChatUserPublic[]) => void,
  onError: (msg: string) => void
): Unsubscribe {
  const q = query(collection(db, 'chatUsers'), orderBy('displayName', 'asc'), limit(100));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => d.data() as ChatUserPublic));
    },
    (err) => {
      console.error('Directory listener error:', err);
      onError('Unable to load member directory right now.');
    }
  );
}

export function subscribeMyConversations(
  uid: string,
  onData: (convs: ConversationRecord[]) => void,
  onError: (msg: string) => void
): Unsubscribe {
  const q = query(
    collection(db, 'conversations'),
    where('memberUids', 'array-contains', uid),
    limit(60)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => d.data() as ConversationRecord);
      items.sort((a, b) => {
        const at = a.lastMessageAt?.toMillis() ?? 0;
        const bt = b.lastMessageAt?.toMillis() ?? 0;
        return bt - at;
      });
      onData(items);
    },
    (err) => {
      console.error('Conversations listener error:', err);
      onError('Unable to load conversations.');
    }
  );
}

export function subscribeConversationMessages(
  convId: string,
  onData: (msgs: ChatMessageRecord[]) => void,
  onError: (msg: string) => void
): Unsubscribe {
  const q = query(
    collection(db, 'conversations', convId, 'messages'),
    orderBy('createdAt', 'asc'),
    limit(200)
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ ...(d.data() as Omit<ChatMessageRecord, 'id'>), id: d.id })));
    },
    (err) => {
      console.error('Messages listener error:', err);
      onError('Unable to load messages for this conversation.');
    }
  );
}

export function subscribeReadStates(
  convId: string,
  onData: (states: Record<string, ChatReadStateRecord>) => void
): Unsubscribe {
  const q = query(collection(db, 'conversations', convId, 'readState'), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, ChatReadStateRecord> = {};
      snap.docs.forEach((d) => {
        map[d.id] = d.data() as ChatReadStateRecord;
      });
      onData(map);
    },
    () => {
      // Non-blocking readState failure
    }
  );
}

export function subscribeMyFiles(
  uid: string,
  onData: (files: ChatFileRecord[]) => void,
  onError: (msg: string) => void
): Unsubscribe {
  const q = query(
    collection(db, 'chatFiles'),
    where('allowedUids', 'array-contains', uid),
    limit(100)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => d.data() as ChatFileRecord)
        .filter((f) => !f.isDeleted);
      items.sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0));
      onData(items);
    },
    (err) => {
      console.error('Files listener error:', err);
      onError('Unable to load shared files.');
    }
  );
}

export function subscribeMyNotifications(
  uid: string,
  onData: (items: ChatNotificationRecord[]) => void,
  onError: (msg: string) => void
): Unsubscribe {
  const q = query(
    collection(db, 'chatNotifications'),
    where('recipientUid', '==', uid),
    limit(60)
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => ({
        ...(d.data() as Omit<ChatNotificationRecord, 'id'>),
        id: d.id,
      }));
      items.sort((a, b) => (b.createdAt?.toMillis() ?? 0) - (a.createdAt?.toMillis() ?? 0));
      onData(items);
    },
    (err) => {
      console.error('Notifications listener error:', err);
      onError('Unable to load notifications.');
    }
  );
}

// --- Conversation & Group Operations ---

export async function startOrOpenDirectChat(
  myUid: string,
  otherUid: string
): Promise<string> {
  const convId = getDirectConversationId(myUid, otherUid);
  const convRef = doc(db, 'conversations', convId);
  try {
    const snap = await getDoc(convRef);
    if (!snap.exists()) {
      await setDoc(convRef, {
        id: convId,
        type: 'direct',
        name: '',
        description: '',
        createdByUid: myUid,
        memberUids: [myUid, otherUid],
        adminUids: [myUid, otherUid],
        lastMessageText: 'Conversation started',
        lastMessageAt: serverTimestamp(),
        lastMessageSenderUid: myUid,
        lastMessageType: 'text',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return convId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `conversations/${convId}`);
  }
}

export async function createGroupConversation(
  creator: ChatUserPublic,
  name: string,
  description: string,
  participantUids: string[]
): Promise<string> {
  const convId = makeDocId('grp');
  const uniqueMembers = Array.from(new Set([creator.uid, ...participantUids])).slice(0, 50);
  if (uniqueMembers.length < 2) {
    throw new Error('Select at least one other member to create a group.');
  }
  const cleanName = name.trim().slice(0, 120);
  if (cleanName.length < 2) {
    throw new Error('Group name must be at least 2 characters.');
  }
  try {
    await setDoc(doc(db, 'conversations', convId), {
      id: convId,
      type: 'group',
      name: cleanName,
      description: description.trim().slice(0, 300),
      createdByUid: creator.uid,
      memberUids: uniqueMembers,
      adminUids: [creator.uid],
      lastMessageText: `${creator.displayName} created the group`,
      lastMessageAt: serverTimestamp(),
      lastMessageSenderUid: creator.uid,
      lastMessageType: 'text',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    // Notify invited members
    for (const memberUid of uniqueMembers) {
      if (memberUid === creator.uid) continue;
      await createNotification(
        memberUid,
        creator.uid,
        creator.displayName,
        convId,
        'group_add',
        `Added to ${cleanName}`,
        `${creator.displayName} added you to a WBC International Chat group.`
      );
    }
    return convId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `conversations/${convId}`);
  }
}

export async function addParticipantsToGroup(
  conv: ConversationRecord,
  actor: ChatUserPublic,
  newUids: string[]
): Promise<void> {
  if (conv.type !== 'group') return;
  const merged = Array.from(new Set([...conv.memberUids, ...newUids])).slice(0, 50);
  const actuallyAdded = newUids.filter((u) => !conv.memberUids.includes(u));
  if (actuallyAdded.length === 0) return;

  try {
    await updateDoc(doc(db, 'conversations', conv.id), {
      memberUids: merged,
      lastMessageText: `${actor.displayName} added ${actuallyAdded.length} member(s)`,
      lastMessageAt: serverTimestamp(),
      lastMessageSenderUid: actor.uid,
      lastMessageType: 'text',
      updatedAt: serverTimestamp(),
    });
    for (const targetUid of actuallyAdded) {
      await createNotification(
        targetUid,
        actor.uid,
        actor.displayName,
        conv.id,
        'group_add',
        `Added to ${conv.name}`,
        `${actor.displayName} added you to the group "${conv.name}".`
      );
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conv.id}`);
  }
}

// --- Messaging ---

export async function sendTextMessage(
  conv: ConversationRecord,
  sender: ChatUserPublic,
  rawText: string
): Promise<void> {
  const text = rawText.trim().slice(0, 4000);
  if (!text) return;
  const msgId = makeDocId('msg');
  try {
    await setDoc(doc(db, 'conversations', conv.id, 'messages', msgId), {
      senderUid: sender.uid,
      senderName: sender.displayName.slice(0, 120),
      type: 'text',
      text,
      fileId: '',
      fileName: '',
      fileMime: '',
      fileSize: 0,
      status: 'sent',
      readByUids: [sender.uid],
      isDeleted: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await updateDoc(doc(db, 'conversations', conv.id), {
      lastMessageText: text.slice(0, 200),
      lastMessageAt: serverTimestamp(),
      lastMessageSenderUid: sender.uid,
      lastMessageType: 'text',
      updatedAt: serverTimestamp(),
    });
    // Best-effort notifications to other members
    const title = conv.type === 'group' ? `${sender.displayName} · ${conv.name}` : sender.displayName;
    for (const uid of conv.memberUids) {
      if (uid === sender.uid) continue;
      void createNotification(uid, sender.uid, sender.displayName, conv.id, 'message', title, text.slice(0, 180));
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `conversations/${conv.id}/messages/${msgId}`);
  }
}

export async function markConversationRead(
  convId: string,
  uid: string,
  messages: ChatMessageRecord[],
  sendReadReceipt: boolean
): Promise<void> {
  try {
    await setDoc(doc(db, 'conversations', convId, 'readState', uid), {
      uid,
      lastReadAt: serverTimestamp(),
    });
    if (!sendReadReceipt) return;
    const unread = messages
      .filter((m) => m.senderUid !== uid && !m.readByUids.includes(uid) && !m.isDeleted)
      .slice(-15);
    for (const msg of unread) {
      await updateDoc(doc(db, 'conversations', convId, 'messages', msg.id), {
        status: 'read',
        readByUids: arrayUnion(uid),
        updatedAt: serverTimestamp(),
      });
    }
  } catch {
    // Non-blocking read receipt sync
  }
}

export async function softDeleteMessage(convId: string, msgId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'conversations', convId, 'messages', msgId), {
      isDeleted: true,
      text: '',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${convId}/messages/${msgId}`);
  }
}

// --- Free-Tier Access-Controlled File Sharing ---

export function validateChatFile(file: File): { ext: string; mimeType: string } {
  const parts = file.name.toLowerCase().split('.');
  const ext = parts.length > 1 ? parts[parts.length - 1] : '';
  const canonicalMime = ALLOWED_FILE_EXTENSIONS[ext];
  if (!canonicalMime) {
    throw new Error(
      'Unsupported file type. Allowed: PDF, Word (DOC/DOCX), Excel (XLS/XLSX), PowerPoint (PPT/PPTX), JPG, PNG, WebP, GIF.'
    );
  }
  if (file.size <= 0) {
    throw new Error('Selected file is empty.');
  }
  if (file.size > MAX_CHAT_FILE_BYTES) {
    throw new Error(
      'Free-tier in-app upload limit is 700 KB per file (no paid Firebase Storage upgrade required). Please compress the file or share a smaller version.'
    );
  }
  return { ext, mimeType: canonicalMime };
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export async function uploadAndSendChatFile(
  conv: ConversationRecord,
  sender: ChatUserPublic,
  file: File,
  caption: string,
  onProgress?: (pct: number) => void
): Promise<ChatFileRecord> {
  const { ext, mimeType } = validateChatFile(file);
  const fileId = makeDocId('file');
  const msgId = makeDocId('msg');
  const buffer = await file.arrayBuffer();
  const base64 = arrayBufferToBase64(buffer);
  const chunks: string[] = [];
  for (let i = 0; i < base64.length; i += FILE_CHUNK_CHARS) {
    chunks.push(base64.slice(i, i + FILE_CHUNK_CHARS));
  }
  const safeName = file.name.trim().slice(0, 200);
  const allowedUids = Array.from(new Set([...conv.memberUids, sender.uid])).slice(0, 50);

  try {
    onProgress?.(10);
    await setDoc(doc(db, 'chatFiles', fileId), {
      id: fileId,
      conversationId: conv.id,
      uploaderUid: sender.uid,
      uploaderName: sender.displayName.slice(0, 120),
      allowedUids,
      fileName: safeName,
      mimeType,
      ext,
      sizeBytes: file.size,
      chunkCount: chunks.length,
      isDeleted: false,
      createdAt: serverTimestamp(),
    });

    for (let i = 0; i < chunks.length; i += 1) {
      await setDoc(doc(db, 'chatFiles', fileId, 'chunks', `chunk_${i}`), {
        index: i,
        data: chunks[i],
        uploaderUid: sender.uid,
        createdAt: serverTimestamp(),
      });
      onProgress?.(Math.min(85, Math.round(15 + ((i + 1) / chunks.length) * 70)));
    }

    const cleanCaption = caption.trim().slice(0, 4000);
    await setDoc(doc(db, 'conversations', conv.id, 'messages', msgId), {
      senderUid: sender.uid,
      senderName: sender.displayName.slice(0, 120),
      type: 'file',
      text: cleanCaption,
      fileId,
      fileName: safeName,
      fileMime: mimeType,
      fileSize: file.size,
      status: 'sent',
      readByUids: [sender.uid],
      isDeleted: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await updateDoc(doc(db, 'conversations', conv.id), {
      lastMessageText: `File: ${safeName}`.slice(0, 200),
      lastMessageAt: serverTimestamp(),
      lastMessageSenderUid: sender.uid,
      lastMessageType: 'file',
      updatedAt: serverTimestamp(),
    });

    const title = conv.type === 'group' ? `${sender.displayName} · ${conv.name}` : sender.displayName;
    for (const uid of conv.memberUids) {
      if (uid === sender.uid) continue;
      void createNotification(uid, sender.uid, sender.displayName, conv.id, 'file', title, `Shared file: ${safeName}`);
    }

    onProgress?.(100);
    const snap = await getDoc(doc(db, 'chatFiles', fileId));
    return snap.data() as ChatFileRecord;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `chatFiles/${fileId}`);
  }
}

export async function fetchChatFileBlob(fileRecord: {
  id: string;
  mimeType: string;
}): Promise<Blob> {
  try {
    const q = query(
      collection(db, 'chatFiles', fileRecord.id, 'chunks'),
      orderBy('index', 'asc'),
      limit(10)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      throw new Error('File content is unavailable or was removed.');
    }
    const base64 = snap.docs.map((d) => String(d.data().data || '')).join('');
    return base64ToBlob(base64, fileRecord.mimeType);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `chatFiles/${fileRecord.id}/chunks`);
  }
}

export async function triggerChatFileDownload(fileRecord: {
  id: string;
  fileName: string;
  mimeType: string;
}): Promise<void> {
  const blob = await fetchChatFileBlob(fileRecord);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileRecord.fileName || 'wbc-file';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export async function softDeleteChatFile(fileId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'chatFiles', fileId), {
      isDeleted: true,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `chatFiles/${fileId}`);
  }
}

// --- Notifications ---

async function createNotification(
  recipientUid: string,
  senderUid: string,
  senderName: string,
  conversationId: string,
  type: NotificationType,
  title: string,
  body: string
): Promise<void> {
  try {
    const notifId = makeDocId('ntf');
    await setDoc(doc(db, 'chatNotifications', notifId), {
      recipientUid,
      senderUid,
      senderName: senderName.slice(0, 120),
      conversationId: conversationId.slice(0, 128),
      type,
      title: title.slice(0, 140),
      body: body.slice(0, 300),
      isRead: false,
      createdAt: serverTimestamp(),
    });
  } catch {
    // Notifications are best-effort so messaging never stalls
  }
}

export async function markNotificationRead(notifId: string): Promise<void> {
  try {
    await updateDoc(doc(db, 'chatNotifications', notifId), { isRead: true });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `chatNotifications/${notifId}`);
  }
}

export async function markAllNotificationsRead(items: ChatNotificationRecord[]): Promise<void> {
  const unread = items.filter((n) => !n.isRead).slice(0, 30);
  await Promise.all(unread.map((n) => markNotificationRead(n.id)));
}

export async function deleteNotification(notifId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'chatNotifications', notifId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `chatNotifications/${notifId}`);
  }
}

// --- Reporting ---

export async function submitChatReport(
  reporter: ChatUserPublic,
  targetType: ReportTargetType,
  targetId: string,
  conversationId: string,
  reason: string,
  details: string
): Promise<void> {
  const reportId = makeDocId('rpt');
  try {
    await setDoc(doc(db, 'chatReports', reportId), {
      reporterUid: reporter.uid,
      reporterName: reporter.displayName.slice(0, 120),
      targetType,
      targetId: sanitizeId(targetId),
      conversationId: conversationId ? sanitizeId(conversationId) : '',
      reason: reason.trim().slice(0, 120) || 'Policy violation',
      details: details.trim().slice(0, 1000),
      status: 'open',
      adminNote: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `chatReports/${reportId}`);
  }
}

// --- Admin Operations ---

export async function fetchChatPlatformStats(): Promise<ChatPlatformStats> {
  try {
    const [usersSnap, activeSnap, suspendedSnap, convSnap, fileSnap, openRptSnap] = await Promise.all([
      getCountFromServer(collection(db, 'chatUsers')),
      getCountFromServer(query(collection(db, 'chatUsers'), where('status', '==', 'active'))),
      getCountFromServer(query(collection(db, 'chatUsers'), where('status', '==', 'suspended'))),
      getCountFromServer(collection(db, 'conversations')),
      getCountFromServer(query(collection(db, 'chatFiles'), where('isDeleted', '==', false))),
      getCountFromServer(query(collection(db, 'chatReports'), where('status', '==', 'open'))),
    ]);
    return {
      totalUsers: usersSnap.data().count,
      activeUsers: activeSnap.data().count,
      suspendedUsers: suspendedSnap.data().count,
      totalConversations: convSnap.data().count,
      totalFiles: fileSnap.data().count,
      openReports: openRptSnap.data().count,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'chatStats');
  }
}

export async function adminListAllChatUsers(): Promise<ChatUserPublic[]> {
  try {
    const q = query(collection(db, 'chatUsers'), orderBy('displayName', 'asc'), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ChatUserPublic);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'chatUsers');
  }
}

export async function adminSetUserStatus(targetUid: string, status: AccountStatus): Promise<void> {
  try {
    await updateDoc(doc(db, 'chatUsers', targetUid), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `chatUsers/${targetUid}`);
  }
}

export async function adminListReports(): Promise<ChatReportRecord[]> {
  try {
    const q = query(collection(db, 'chatReports'), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      ...(d.data() as Omit<ChatReportRecord, 'id'>),
      id: d.id,
    }));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'chatReports');
  }
}

export async function adminUpdateReportStatus(
  reportId: string,
  status: ReportStatus,
  adminNote: string
): Promise<void> {
  try {
    await updateDoc(doc(db, 'chatReports', reportId), {
      status,
      adminNote: adminNote.trim().slice(0, 500),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `chatReports/${reportId}`);
  }
}

export async function adminListAuthorizedAdmins(): Promise<AdminRegistryRecord[]> {
  try {
    const q = query(collection(db, 'admins'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as AdminRegistryRecord);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'admins');
  }
}

export async function adminGrantAdminAccess(
  targetUid: string,
  displayName: string,
  grantedByUid: string
): Promise<void> {
  const cleanUid = sanitizeId(targetUid.trim());
  try {
    await setDoc(doc(db, 'admins', cleanUid), {
      uid: cleanUid,
      displayName: displayName.trim().slice(0, 120) || 'WBC Admin',
      role: 'admin',
      grantedByUid,
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `admins/${cleanUid}`);
  }
}

export async function adminRevokeAdminAccess(targetUid: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'admins', targetUid));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `admins/${targetUid}`);
  }
}
