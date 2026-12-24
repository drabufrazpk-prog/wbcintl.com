import type { Timestamp } from 'firebase/firestore';

export type ChatTab =
  | 'home'
  | 'chats'
  | 'contacts'
  | 'groups'
  | 'downloads'
  | 'notifications'
  | 'profile'
  | 'settings'
  | 'help'
  | 'admin';

export type AvailabilityStatus = 'online' | 'away' | 'busy' | 'offline';
export type AccountStatus = 'active' | 'suspended';
export type ConversationType = 'direct' | 'group';
export type MessageType = 'text' | 'file';
export type MessageDeliveryStatus = 'sent' | 'delivered' | 'read';
export type NotificationType = 'message' | 'group_add' | 'file' | 'system';
export type ReportTargetType = 'user' | 'message' | 'file' | 'group';
export type ReportStatus = 'open' | 'reviewed' | 'resolved' | 'dismissed';

export interface ChatUserPublic {
  uid: string;
  displayName: string;
  photoUrl: string;
  country: string;
  companyName: string;
  designation: string;
  about: string;
  availability: AvailabilityStatus;
  lastSeenAt: Timestamp | null;
  status: AccountStatus;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface ChatUserPrivate {
  email: string;
  notifyInApp: boolean;
  notifySound: boolean;
  notifyPreview: boolean;
  showReadReceipts: boolean;
  showOnlineStatus: boolean;
  updatedAt: Timestamp | null;
}

export interface ConversationRecord {
  id: string;
  type: ConversationType;
  name: string;
  description: string;
  createdByUid: string;
  memberUids: string[];
  adminUids: string[];
  lastMessageText: string;
  lastMessageAt: Timestamp | null;
  lastMessageSenderUid: string;
  lastMessageType: MessageType;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface ChatMessageRecord {
  id: string;
  senderUid: string;
  senderName: string;
  type: MessageType;
  text: string;
  fileId: string;
  fileName: string;
  fileMime: string;
  fileSize: number;
  status: MessageDeliveryStatus;
  readByUids: string[];
  isDeleted: boolean;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface ChatReadStateRecord {
  uid: string;
  lastReadAt: Timestamp | null;
}

export interface ChatFileRecord {
  id: string;
  conversationId: string;
  uploaderUid: string;
  uploaderName: string;
  allowedUids: string[];
  fileName: string;
  mimeType: string;
  ext: string;
  sizeBytes: number;
  chunkCount: number;
  isDeleted: boolean;
  createdAt: Timestamp | null;
}

export interface ChatNotificationRecord {
  id: string;
  recipientUid: string;
  senderUid: string;
  senderName: string;
  conversationId: string;
  type: NotificationType;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: Timestamp | null;
}

export interface ChatReportRecord {
  id: string;
  reporterUid: string;
  reporterName: string;
  targetType: ReportTargetType;
  targetId: string;
  conversationId: string;
  reason: string;
  details: string;
  status: ReportStatus;
  adminNote: string;
  createdAt: Timestamp | null;
  updatedAt: Timestamp | null;
}

export interface AdminRegistryRecord {
  uid: string;
  displayName: string;
  role: 'admin';
  grantedByUid: string;
  createdAt: Timestamp | null;
}

export interface ChatPlatformStats {
  totalUsers: number;
  activeUsers: number;
  suspendedUsers: number;
  totalConversations: number;
  totalFiles: number;
  openReports: number;
}

/** Max file size for free-tier Firestore chunked file transfer (700 KB). */
export const MAX_CHAT_FILE_BYTES = 716_800;
/** Max base64 characters per chunk doc (safe well below 1 MB Firestore limit). */
export const FILE_CHUNK_CHARS = 200_000;

export const ALLOWED_FILE_EXTENSIONS: Record<string, string> = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
};

export const FILE_INPUT_ACCEPT =
  '.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.jpg,.jpeg,.png,.webp,.gif';

export const BOOTSTRAPPED_ADMIN_EMAILS = [
  'wbcisd@gmail.com',
  'drabufrazpk@gmail.com',
];

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatRelativeTime(ts: Timestamp | null | undefined): string {
  if (!ts) return '';
  const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(Number(ts));
  const diffMs = Date.now() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  if (diffSec < 45) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
  if (diffSec < 86400 * 7) {
    return date.toLocaleDateString([], { weekday: 'short' });
  }
  return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
}

export function formatFullDateTime(ts: Timestamp | null | undefined): string {
  if (!ts) return '—';
  const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(Number(ts));
  return date.toLocaleString([], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function isPreviewableImage(mimeType: string): boolean {
  return ['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(mimeType);
}

export function isPreviewablePdf(mimeType: string): boolean {
  return mimeType === 'application/pdf';
}

export function getFileCategory(mimeType: string, ext: string): 'pdf' | 'image' | 'word' | 'excel' | 'ppt' | 'other' {
  if (mimeType === 'application/pdf' || ext === 'pdf') return 'pdf';
  if (isPreviewableImage(mimeType) || ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext)) return 'image';
  if (ext === 'doc' || ext === 'docx' || mimeType.includes('word')) return 'word';
  if (ext === 'xls' || ext === 'xlsx' || mimeType.includes('excel') || mimeType.includes('spreadsheet')) return 'excel';
  if (ext === 'ppt' || ext === 'pptx' || mimeType.includes('powerpoint') || mimeType.includes('presentation')) return 'ppt';
  return 'other';
}
