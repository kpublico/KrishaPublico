import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, User } from 'lucide-react';

const DEFAULT_INTERVAL_MS = 4500;

function deduplicateImages(list) {
  const seen = new Set();
  const result = [];
  for (const item of list || []) {
    if (!item?.src || seen.has(item.src)) continue;
    seen.add(item.src);
    result.push(item);
  }
  return result;
}

export function ProfileSlideshow({ fallbackImage, onCaptionChange }) {
  const [images, setImages] = useState(() =>
    fallbackImage
      ? [{ id: 'fallback', src: fallbackImage, alt: 'Krisha Arellano Publico — Portrait' }]
      : []
  );
  const [intervalMs, setIntervalMs] = useState(DEFAULT_INTERVAL_MS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState(() => new Set());
  const [timerKey, setTimerKey] = useState(0);

  // Dynamically load gallery images from manifest (no hardcoded filenames)
  useEffect(() => {
    let active = true;
    fetch('./data/profile-gallery.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.images?.length) return;
        const unique = deduplicateImages(data.images);
        if (unique.length > 0) {
          setImages(unique);
          if (typeof data.intervalMs === 'number' && data.intervalMs >= 2000) {
            setIntervalMs(data.intervalMs);
          }
          setCurrentIndex(0);
        }
      })
      .catch(() => {
        // Keep fallback image if manifest cannot be loaded
      });
    return () => {
      active = false;
    };
  }, []);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsPaused(true);
    }
  }, []);

  const validImages = images.filter((img) => !failedSrcs.has(img.src));
  const total = validImages.length;
  const safeIndex = total > 0 ? currentIndex % total : 0;
  const activeCaption = validImages[safeIndex]?.caption || '';

  useEffect(() => {
    if (onCaptionChange && activeCaption) {
      onCaptionChange(activeCaption);
    }
  }, [activeCaption, onCaptionChange]);

  const goTo = useCallback(
    (index) => {
      if (total <= 1) return;
      const next = ((index % total) + total) % total;
      setCurrentIndex(next);
      setTimerKey((k) => k + 1); // reset auto-play timer on manual switch
    },
    [total]
  );

  const goPrev = useCallback(() => goTo(safeIndex - 1), [goTo, safeIndex]);
  const goNext = useCallback(() => goTo(safeIndex + 1), [goTo, safeIndex]);

  // Automatic image rotation every 4–5 seconds
  useEffect(() => {
    if (isPaused || total <= 1) return undefined;
    const id = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isPaused, total, intervalMs, timerKey]);

  const handleImageError = (src) => {
    setFailedSrcs((prev) => {
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  };

  if (total === 0) {
    return (
      <div className="relative w-full h-full flex flex-col items-center justify-center p-8 text-center">
        <div className="w-24 h-24 rounded-2xl bg-[#1C3048] border border-[#8FA8C3]/55 flex items-center justify-center shadow-md mb-4">
          <User className="w-10 h-10 text-[#8FA8C3]" />
        </div>
        <p className="text-sm font-semibold text-[#F4F6F8]">Krisha Arellano Publico</p>
      </div>
    );
  }

  return (
    <div
      className="group/slideshow relative w-full h-full overflow-hidden bg-[#101C2C]"
      aria-roledescription="carousel"
      aria-label="Portrait photo slideshow"
    >
      {/* Cross-fading slide stack */}
      {validImages.map((img, idx) => {
        const isActive = idx === safeIndex;
        return (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt || `Portrait ${idx + 1}`}
            loading={idx === 0 ? 'eager' : 'lazy'}
            onError={() => handleImageError(img.src)}
            aria-hidden={!isActive}
            className={`absolute inset-0 w-full h-full object-cover object-top transition-all duration-700 ease-out will-change-transform ${
              isActive
                ? 'opacity-100 scale-100 z-10'
                : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
            }`}
          />
        );
      })}

      {/* Subtle bottom gradient for control legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#101C2C]/65 to-transparent z-20"
        aria-hidden="true"
      />

      {/* Previous & Next Controls */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            title="Previous photo"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#101C2C]/70 text-[#F4F6F8] border border-[#C7D0DA]/25 hover:bg-[#8FA8C3] hover:text-[#101C2C] hover:border-[#8FA8C3] flex items-center justify-center transition-all opacity-90 sm:opacity-0 sm:group-hover/slideshow:opacity-100 focus:opacity-100 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            title="Next photo"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#101C2C]/70 text-[#F4F6F8] border border-[#C7D0DA]/25 hover:bg-[#8FA8C3] hover:text-[#101C2C] hover:border-[#8FA8C3] flex items-center justify-center transition-all opacity-90 sm:opacity-0 sm:group-hover/slideshow:opacity-100 focus:opacity-100 cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Bottom Bar: Indicators + Pause/Resume */}
          <div className="absolute bottom-3 inset-x-3 z-30 flex items-center justify-between gap-2">
            <div
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#101C2C]/65 border border-[#C7D0DA]/20"
              role="tablist"
              aria-label="Select slide"
            >
              {validImages.map((img, idx) => {
                const active = idx === safeIndex;
                return (
                  <button
                    key={img.src}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show photo ${idx + 1} of ${total}`}
                    onClick={() => goTo(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? 'w-5 bg-[#8FA8C3]'
                        : 'w-1.5 bg-[#F4F6F8]/55 hover:bg-[#F4F6F8]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#101C2C]/65 text-[#F4F6F8] border border-[#C7D0DA]/20 hover:bg-[#8FA8C3] hover:text-[#101C2C] hover:border-[#8FA8C3] transition-all cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5 ml-0.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
