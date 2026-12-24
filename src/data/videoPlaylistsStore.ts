import { ASSETS, PEXELS_FLAGS_VIDEO_MP4 } from './wbcData';

export const MAX_VIDEOS_PER_SLOT = 100;
export const ROTATION_SECONDS = 10;

export interface PlaylistVideoItem {
  id: string;
  title: string;
  kind: 'mp4' | 'youtube';
  /** Direct MP4/WebM URL, object blob URL, or 11-char YouTube video ID */
  src: string;
  watchUrl?: string;
  isDefault?: boolean;
  isSessionOnly?: boolean;
}

const STORAGE_PREFIX = 'wbc_video_playlist_v1_';

export const DEFAULT_PLAYLISTS: Record<string, PlaylistVideoItem[]> = {
  'executive-ad': [
    {
      id: 'exec-wbc-official',
      title: 'WBC International — Official Executive Advertisement',
      kind: 'mp4',
      src: ASSETS.video,
      isDefault: true,
    },
    {
      id: 'exec-flags-reel',
      title: 'WBC International — Global Flags Showcase',
      kind: 'mp4',
      src: PEXELS_FLAGS_VIDEO_MP4,
      isDefault: true,
    },
  ],
  'slot-01': [
    {
      id: 'slot1-yt-1',
      title: 'WBC International — Business Class Video 1',
      kind: 'youtube',
      src: 'nQSYqC52LZU',
      watchUrl: 'https://youtu.be/nQSYqC52LZU?si=tYXSbcWhzflOUalq',
      isDefault: true,
    },
  ],
  'slot-02': [
    {
      id: 'slot2-yt-1',
      title: 'WBC International — Business Class Video 2',
      kind: 'youtube',
      src: 'FXqQAdZuQX0',
      watchUrl: 'https://youtu.be/FXqQAdZuQX0?si=z1ETmt8KA_B7zFtv',
      isDefault: true,
    },
  ],
  'slot-03': [
    {
      id: 'slot3-mp4-1',
      title: 'WBC International — Business Class Video 3',
      kind: 'mp4',
      src: ASSETS.video,
      isDefault: true,
    },
  ],
  'slot-04': [
    {
      id: 'slot4-mp4-1',
      title: 'WBC International — Business Class Video 4',
      kind: 'mp4',
      src: PEXELS_FLAGS_VIDEO_MP4,
      isDefault: true,
    },
  ],
};

export function loadSlotPlaylist(
  slotKey: string,
  fallback: PlaylistVideoItem[]
): PlaylistVideoItem[] {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${slotKey}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return fallback;
    return parsed
      .filter(
        (item): item is PlaylistVideoItem =>
          item &&
          typeof item.id === 'string' &&
          typeof item.title === 'string' &&
          (item.kind === 'mp4' || item.kind === 'youtube') &&
          typeof item.src === 'string' &&
          !item.src.startsWith('blob:')
      )
      .slice(0, MAX_VIDEOS_PER_SLOT);
  } catch {
    return fallback;
  }
}

export function saveSlotPlaylist(slotKey: string, items: PlaylistVideoItem[]): void {
  if (typeof window === 'undefined') return;
  try {
    const persistable = items
      .filter((item) => !item.isSessionOnly && !item.src.startsWith('blob:'))
      .slice(0, MAX_VIDEOS_PER_SLOT);
    if (persistable.length === 0) {
      window.localStorage.removeItem(`${STORAGE_PREFIX}${slotKey}`);
      return;
    }
    window.localStorage.setItem(`${STORAGE_PREFIX}${slotKey}`, JSON.stringify(persistable));
  } catch {
    // Ignore storage quota limitations
  }
}

export function clearSlotPlaylist(slotKey: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(`${STORAGE_PREFIX}${slotKey}`);
  } catch {
    // Ignore storage errors
  }
}

export function parseVideoInputUrl(rawUrl: string): {
  kind: 'mp4' | 'youtube';
  src: string;
  watchUrl?: string;
} | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const ytMatch = trimmed.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      kind: 'youtube',
      src: ytMatch[1],
      watchUrl: `https://youtu.be/${ytMatch[1]}`,
    };
  }

  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('/')) {
    return {
      kind: 'mp4',
      src: trimmed,
    };
  }

  return null;
}
