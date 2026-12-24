import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { CloudMediaItem } from '../data/adminMediaStore';

export const FLYER_ROTATION_SECONDS = 10;

interface RotatingFlyerCarouselProps {
  items: CloudMediaItem[];
  fallbackTitle: string;
  fallbackSubtitle: string;
  aspectClass?: string;
  large?: boolean;
}

export function RotatingFlyerCarousel({
  items,
  fallbackTitle,
  fallbackSubtitle,
  aspectClass = 'aspect-[16/9]',
  large = false,
}: RotatingFlyerCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [imgFailedMap, setImgFailedMap] = useState<Record<string, boolean>>({});

  const count = items.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const activeItem = count > 0 ? items[safeIndex] : undefined;

  // Keep index bounded if items list changes
  useEffect(() => {
    if (activeIndex >= count && count > 0) {
      setActiveIndex(0);
      setElapsedSec(0);
    }
  }, [activeIndex, count]);

  // Smooth 10-second rotation supporting 50+ uploaded flyers
  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const tick = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 0.25 >= FLYER_ROTATION_SECONDS) {
          setActiveIndex((idx) => (idx + 1) % count);
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(tick);
  }, [count, isPaused]);

  const goPrev = () => {
    if (count <= 1) return;
    setElapsedSec(0);
    setActiveIndex((idx) => (idx - 1 + count) % count);
  };

  const goNext = () => {
    if (count <= 1) return;
    setElapsedSec(0);
    setActiveIndex((idx) => (idx + 1) % count);
  };

  if (!activeItem) {
    return (
      <div
        className={`${
          large ? 'py-12 sm:py-16 px-6' : 'py-6 px-4'
        } rounded-md border border-dashed border-[#c59b38]/65 bg-[#0a1b34]/80 text-center`}
      >
        <div
          className={`font-display font-bold tracking-tight text-[#ebd189] ${
            large ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-4xl'
          }`}
        >
          TO LET
        </div>
        <div
          className={`font-bold text-white ${
            large ? 'mt-2.5 text-lg sm:text-2xl' : 'mt-1.5 text-sm'
          }`}
        >
          {fallbackTitle}
        </div>
        <p
          className={`text-slate-300 mx-auto leading-relaxed ${
            large ? 'mt-2 text-xs sm:text-sm max-w-2xl' : 'mt-1 text-xs max-w-sm'
          }`}
        >
          {fallbackSubtitle}
        </p>
      </div>
    );
  }

  const progressPct = Math.min(100, (elapsedSec / FLYER_ROTATION_SECONDS) * 100);
  const secondsLeft = Math.max(1, Math.ceil(FLYER_ROTATION_SECONDS - elapsedSec));
  const hasImgFailed = Boolean(imgFailedMap[activeItem.id]);

  const mediaFrame = (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative rounded-md overflow-hidden border border-[#c59b38]/60 bg-[#0a1b34] ${aspectClass} group`}
    >
      {hasImgFailed ? (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#071529] to-[#11294b]">
          <div className="font-display text-xl sm:text-2xl font-bold text-[#ebd189]">
            {activeItem.title}
          </div>
          {activeItem.subtitle && (
            <p className="mt-1 text-xs text-slate-300 max-w-md">{activeItem.subtitle}</p>
          )}
        </div>
      ) : (
        <img
          key={activeItem.id}
          src={activeItem.mediaUrl}
          alt={activeItem.title}
          referrerPolicy="no-referrer"
          onError={() =>
            setImgFailedMap((prev) => ({
              ...prev,
              [activeItem.id]: true,
            }))
          }
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      )}

      {/* Subtle top scrim for legible controls when multiple flyers rotate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#050f1e]/70 to-transparent"
      />

      {/* Top-left slide counter (supports 50+ flyers cleanly) */}
      {count > 1 && (
        <div className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#050f1e]/80 border border-white/20 text-[11px] font-mono text-white tabular-nums pointer-events-none">
          <span className="text-[#ebd189] font-semibold">
            {String(safeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="text-white/40">
            ·
          </span>
          <span>{isPaused ? 'Paused' : `${secondsLeft}s`}</span>
        </div>
      )}

      {/* Top-right compact navigation controls */}
      {count > 1 && (
        <div
          className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous flyer"
            className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#050f1e]/80 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume flyer rotation' : 'Pause flyer rotation'}
            className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#050f1e]/80 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next flyer"
            className="inline-flex items-center justify-center w-8 h-8 rounded bg-[#050f1e]/80 hover:bg-[#050f1e] border border-white/25 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Thin 10-second golden rotation progress bar */}
      {count > 1 && (
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-1 bg-white/20 z-10 pointer-events-none"
        >
          <div
            className="h-full bg-[#fde68a] transition-all duration-200 ease-linear"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      )}
    </div>
  );

  const captionBlock = (
    <div className="space-y-0.5 pt-2">
      <div
        className={`font-semibold text-white group-hover:text-[#ebd189] transition-colors ${
          large ? 'text-lg sm:text-xl font-bold' : 'text-sm'
        }`}
      >
        {activeItem.title}
      </div>
      {activeItem.subtitle && (
        <p className={`text-slate-300 ${large ? 'text-xs sm:text-sm' : 'text-xs'}`}>
          {activeItem.subtitle}
        </p>
      )}
    </div>
  );

  return activeItem.targetUrl ? (
    <a
      href={activeItem.targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block group"
    >
      {mediaFrame}
      {captionBlock}
    </a>
  ) : (
    <div>
      {mediaFrame}
      {captionBlock}
    </div>
  );
}
