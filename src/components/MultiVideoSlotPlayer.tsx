import { useCallback, useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ListVideo,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ASSETS } from '../data/wbcData';
import {
  MAX_VIDEOS_PER_SLOT,
  ROTATION_SECONDS,
  type PlaylistVideoItem,
  clearSlotPlaylist,
  loadSlotPlaylist,
  parseVideoInputUrl,
  saveSlotPlaylist,
} from '../data/videoPlaylistsStore';

interface MultiVideoSlotPlayerProps {
  slotKey: string;
  slotLabel: string;
  defaultItems: PlaylistVideoItem[];
  cloudItems?: PlaylistVideoItem[];
  objectFit?: 'cover' | 'contain';
  onActiveChange?: (item: PlaylistVideoItem, index: number, total: number) => void;
}

export function MultiVideoSlotPlayer({
  slotKey,
  slotLabel,
  defaultItems,
  cloudItems,
  objectFit = 'cover',
  onActiveChange,
}: MultiVideoSlotPlayerProps) {
  const [playlist, setPlaylist] = useState<PlaylistVideoItem[]>(() =>
    loadSlotPlaylist(slotKey, defaultItems)
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [managerOpen, setManagerOpen] = useState(false);

  // Merge live admin-uploaded cloud items ahead of local/default playlist
  const mergedPlaylist =
    cloudItems && cloudItems.length > 0
      ? [
          ...cloudItems,
          ...playlist.filter((local) => !cloudItems.some((c) => c.src === local.src)),
        ]
      : playlist;

  // Add video form state
  const [urlInput, setUrlInput] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [formError, setFormError] = useState('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const userPausedRef = useRef(false);

  const safeIndex = mergedPlaylist.length > 0 ? activeIndex % mergedPlaylist.length : 0;
  const activeItem = mergedPlaylist[safeIndex] || defaultItems[0];

  useEffect(() => {
    if (activeItem) {
      onActiveChange?.(activeItem, safeIndex, mergedPlaylist.length);
    }
  }, [activeItem, safeIndex, mergedPlaylist.length, onActiveChange]);

  // 10-second rotation timer (advances smoothly through up to 100 videos in the slot)
  useEffect(() => {
    if (!isPlaying || managerOpen) return;
    const tick = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 0.25 >= ROTATION_SECONDS) {
          if (mergedPlaylist.length > 1) {
            setActiveIndex((idx) => (idx + 1) % mergedPlaylist.length);
          }
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(tick);
  }, [isPlaying, managerOpen, mergedPlaylist.length]);

  const sendYouTubeCommand = useCallback((func: string) => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
  }, []);

  const attemptHtml5Play = useCallback((el: HTMLVideoElement | null) => {
    if (!el || userPausedRef.current) return;
    el.defaultMuted = true;
    const promise = el.play();
    if (promise !== undefined) {
      promise
        .then(() => setIsPlaying(true))
        .catch(() => {
          el.muted = true;
          setIsMuted(true);
          el.play().catch(() => undefined);
        });
    }
  }, []);

  const setVideoNode = useCallback(
    (node: HTMLVideoElement | null) => {
      videoRef.current = node;
      if (node) {
        node.defaultMuted = true;
        node.muted = isMuted;
        attemptHtml5Play(node);
      }
    },
    [attemptHtml5Play, isMuted]
  );

  // Ensure playback resumes when scrolling into view
  useEffect(() => {
    const el = videoRef.current;
    if (!el || activeItem.kind !== 'mp4') return;
    el.defaultMuted = true;
    el.muted = isMuted;
    attemptHtml5Play(el);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !userPausedRef.current) {
          attemptHtml5Play(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeItem.id, activeItem.kind, activeItem.src, attemptHtml5Play, isMuted]);

  const handleTogglePlay = () => {
    if (activeItem.kind === 'mp4') {
      const el = videoRef.current;
      if (!el) return;
      if (el.paused) {
        userPausedRef.current = false;
        el.play()
          .then(() => setIsPlaying(true))
          .catch(() => {
            el.muted = true;
            setIsMuted(true);
            el.play().then(() => setIsPlaying(true)).catch(() => undefined);
          });
      } else {
        userPausedRef.current = true;
        el.pause();
        setIsPlaying(false);
      }
    } else {
      if (isPlaying) {
        userPausedRef.current = true;
        sendYouTubeCommand('pauseVideo');
        setIsPlaying(false);
      } else {
        userPausedRef.current = false;
        sendYouTubeCommand('playVideo');
        setIsPlaying(true);
      }
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (activeItem.kind === 'mp4') {
      const el = videoRef.current;
      if (el) {
        el.muted = nextMuted;
        if (!nextMuted && el.paused) {
          userPausedRef.current = false;
          el.play().then(() => setIsPlaying(true)).catch(() => undefined);
        }
      }
    } else {
      sendYouTubeCommand(nextMuted ? 'mute' : 'unMute');
    }
  };

  const goPrev = () => {
    if (mergedPlaylist.length <= 1) return;
    setElapsedSec(0);
    setActiveIndex((idx) => (idx - 1 + mergedPlaylist.length) % mergedPlaylist.length);
  };

  const goNext = () => {
    if (mergedPlaylist.length <= 1) return;
    setElapsedSec(0);
    setActiveIndex((idx) => (idx + 1) % mergedPlaylist.length);
  };

  const handleAddUrl = (e: FormEvent) => {
    e.preventDefault();
    if (playlist.length >= MAX_VIDEOS_PER_SLOT) {
      setFormError(`Maximum limit of ${MAX_VIDEOS_PER_SLOT} videos reached for this slot.`);
      return;
    }
    const parsed = parseVideoInputUrl(urlInput);
    if (!parsed) {
      setFormError('Enter a valid YouTube link (youtu.be / youtube.com) or direct MP4/WebM URL.');
      return;
    }
    setFormError('');
    const newItem: PlaylistVideoItem = {
      id: `vid-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: titleInput.trim() || `${slotLabel} Video #${playlist.length + 1}`,
      kind: parsed.kind,
      src: parsed.src,
      watchUrl: parsed.watchUrl,
    };
    const next = [...playlist, newItem];
    setPlaylist(next);
    saveSlotPlaylist(slotKey, next);
    setUrlInput('');
    setTitleInput('');
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remaining = MAX_VIDEOS_PER_SLOT - playlist.length;
    if (remaining <= 0) {
      setFormError(`Maximum limit of ${MAX_VIDEOS_PER_SLOT} videos reached for this slot.`);
      return;
    }

    const validFiles = files.filter((f) => f.type.startsWith('video/')).slice(0, remaining);
    if (validFiles.length === 0) {
      setFormError('Please select valid video files (MP4, WebM, MOV).');
      return;
    }

    setFormError('');
    const additions: PlaylistVideoItem[] = validFiles.map((file, i) => ({
      id: `file-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      kind: 'mp4',
      src: URL.createObjectURL(file),
      isSessionOnly: true,
    }));

    const next = [...playlist, ...additions];
    setPlaylist(next);
    setActiveIndex(playlist.length);
    setElapsedSec(0);
    e.target.value = '';
  };

  const handleRemoveItem = (id: string) => {
    if (playlist.length <= 1) {
      setFormError('Keep at least 1 video in this slot, or add another video first.');
      return;
    }
    setFormError('');
    const next = playlist.filter((item) => item.id !== id);
    setPlaylist(next);
    saveSlotPlaylist(slotKey, next);
    setActiveIndex((prev) => (prev >= next.length ? 0 : prev));
    setElapsedSec(0);
  };

  const handleResetDefaults = () => {
    clearSlotPlaylist(slotKey);
    setPlaylist(defaultItems);
    setActiveIndex(0);
    setElapsedSec(0);
    setFormError('');
  };

  const progressPct = Math.min(100, (elapsedSec / ROTATION_SECONDS) * 100);
  const secondsLeft = Math.max(1, Math.ceil(ROTATION_SECONDS - elapsedSec));
  const youtubeEmbedSrc =
    activeItem.kind === 'youtube'
      ? `https://www.youtube-nocookie.com/embed/${activeItem.src}?autoplay=1&mute=1&loop=1&playlist=${activeItem.src}&controls=1&enablejsapi=1&rel=0&playsinline=1&modestbranding=1`
      : '';

  return (
    <div className="relative w-full h-full flex flex-col bg-[#050f1e]">
      {/* Video Display Frame */}
      <div className="relative w-full aspect-video bg-[#050f1e] overflow-hidden">
        {activeItem.kind === 'youtube' ? (
          <iframe
            key={activeItem.id}
            ref={iframeRef}
            src={youtubeEmbedSrc}
            title={activeItem.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full border-0"
          />
        ) : (
          <video
            key={`${activeItem.id}-${activeItem.src}`}
            ref={setVideoNode}
            src={activeItem.src}
            poster={ASSETS.worldMap}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            onClick={handleTogglePlay}
            onCanPlay={(e) => attemptHtml5Play(e.currentTarget)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className={`w-full h-full cursor-pointer ${
              objectFit === 'contain' ? 'object-contain bg-black' : 'object-cover'
            }`}
          />
        )}

        {/* Top-left compact playlist status readout */}
        <div className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#050f1e]/80 border border-white/20 text-[11px] font-mono text-white tabular-nums pointer-events-none">
          <span className="text-[#ebd189] font-semibold">
            {String(safeIndex + 1).padStart(2, '0')} / {String(mergedPlaylist.length).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-white/40">
            ·
          </span>
          <span>{secondsLeft}s</span>
        </div>

        {/* Center Play fallback if MP4 is paused */}
        {activeItem.kind === 'mp4' && !isPlaying && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={`Play ${activeItem.title}`}
            className="absolute inset-0 m-auto flex items-center justify-center w-14 h-14 rounded-full bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] shadow-lg transition-colors cursor-pointer z-10"
          >
            <Play className="w-6 h-6 ml-0.5" />
          </button>
        )}

        {/* Compact on-video controls bar */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1 z-10">
          {mergedPlaylist.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous video in playlist"
                className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#050f1e]/80 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next video in playlist"
                className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#050f1e]/80 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? `Pause ${slotLabel}` : `Play ${slotLabel}`}
            className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#050f1e]/80 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? `Unmute ${slotLabel}` : `Mute ${slotLabel}`}
            className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#050f1e]/80 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setManagerOpen(true)}
            aria-label={`Manage ${slotLabel} playlist`}
            title="Manage rotating videos (10s each)"
            className="inline-flex items-center gap-1 px-2 h-8 rounded bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <ListVideo className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono tabular-nums">{mergedPlaylist.length}</span>
          </button>
        </div>

        {/* 10-second rotation progress bar */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-1 bg-white/15 z-10 pointer-events-none"
        >
          <div
            className="h-full bg-[#c59b38] transition-all duration-200 ease-linear"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Playlist Manager Modal (Up to 100 Videos · 10s Rotation Each) */}
      {managerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Manage ${slotLabel} Video Playlist`}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-2xl bg-white text-slate-900 rounded-lg border border-slate-200 overflow-hidden shadow-2xl max-h-[88vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-5 py-4 bg-[#050f1e] text-white flex items-center justify-between gap-4 border-b border-white/10">
              <div>
                <h3 className="text-base sm:text-lg font-bold leading-snug">
                  {slotLabel} — 10-Second Video Playlist
                </h3>
                <p className="text-xs text-[#ebd189] font-mono tabular-nums mt-0.5">
                  {playlist.length} videos loaded · Plays 10 sec each in continuous loop
                </p>
              </div>
              <button
                type="button"
                onClick={() => setManagerOpen(false)}
                aria-label="Close playlist manager"
                className="w-9 h-9 rounded-md bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 overflow-y-auto space-y-5 flex-1">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md text-xs font-medium text-red-800">
                  {formError}
                </div>
              )}

              {/* Add YouTube / MP4 Link Form */}
              <form onSubmit={handleAddUrl} className="space-y-3 bg-slate-50 border border-slate-200 rounded-md p-4">
                <div className="text-xs font-bold text-[#0a1b34]">
                  Add Video Link (YouTube or Direct MP4/WebM)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder="Video title (optional)"
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                  />
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="https://youtu.be/... or https://.../video.mp4"
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-md focus:border-[#c59b38] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0a1b34] hover:bg-[#11294b] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#ebd189]" />
                    <span>Add Video URL</span>
                  </button>

                  <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#c59b38] hover:bg-[#d9b65c] text-[#050f1e] text-xs font-semibold rounded-md transition-colors cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Video Files</span>
                    <input
                      type="file"
                      accept="video/*"
                      multiple
                      onChange={handleFileUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  YouTube &amp; MP4 links are saved in this browser for continuous 10-second rotation. Local uploaded files preview immediately during your session (for permanent global publishing, submit videos via <strong>www.wbcportal.com</strong>).
                </p>
              </form>

              {/* Current Playlist Items */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#0a1b34]">
                    Active Playlist ({playlist.length})
                  </span>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-[#0a1b34] underline underline-offset-4 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset to default</span>
                  </button>
                </div>

                <ul className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden">
                  {playlist.map((item, idx) => {
                    const isActive = idx === safeIndex;
                    return (
                      <li
                        key={item.id}
                        className={`px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs ${
                          isActive ? 'bg-[#fffaf0]' : 'bg-white'
                        }`}
                      >
                        <div className="min-w-0 flex items-center gap-2.5">
                          <span className="font-mono font-semibold text-[#9f791e] tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="min-w-0">
                            <div className="font-semibold text-[#0a1b34] truncate">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {item.kind === 'youtube' ? 'YouTube Embed' : item.isSessionOnly ? 'Uploaded File (Session)' : 'Direct Video URL'}
                              {' · 10 sec'}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveIndex(idx);
                              setElapsedSec(0);
                              setIsPlaying(true);
                              setManagerOpen(false);
                            }}
                            className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                              isActive
                                ? 'bg-[#0a1b34] text-[#ebd189]'
                                : 'bg-slate-100 hover:bg-slate-200 text-[#0a1b34]'
                            }`}
                          >
                            {isActive ? 'Playing' : 'Play'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(item.id)}
                            aria-label={`Remove ${item.title}`}
                            className="p-1.5 text-slate-500 hover:text-red-700 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
