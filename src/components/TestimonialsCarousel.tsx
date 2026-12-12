import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { OwnerTestimonial } from '../data/propertyData';

interface TestimonialsCarouselProps {
  items: OwnerTestimonial[];
}

const AUTO_ADVANCE_MS = 2000;

export function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const count = items.length;
  // Triple the items so the middle copy (indices count .. 2*count - 1) always has symmetric left/right neighbors for infinite looping.
  const slides = useMemo(
    () => [
      ...items.map((item, idx) => ({ item, logicalIndex: idx, copyKey: `prev-${idx}` })),
      ...items.map((item, idx) => ({ item, logicalIndex: idx, copyKey: `main-${idx}` })),
      ...items.map((item, idx) => ({ item, logicalIndex: idx, copyKey: `next-${idx}` })),
    ],
    [items],
  );

  // Start with Card 1 (index 0 in the middle copy -> slide index `count`) centered by default.
  const [trackIndex, setTrackIndex] = useState<number>(count);
  const [isInstant, setIsInstant] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [timerResetKey, setTimerResetKey] = useState<number>(0);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const resetTimeoutRef = useRef<number | null>(null);

  const activeLogicalIndex = ((trackIndex % count) + count) % count;

  const clearResetTimer = useCallback(() => {
    if (resetTimeoutRef.current !== null) {
      window.clearTimeout(resetTimeoutRef.current);
      resetTimeoutRef.current = null;
    }
  }, []);

  const snapToMiddleCopy = useCallback(
    (currentIdx: number) => {
      if (currentIdx < count || currentIdx >= count * 2) {
        const normalized = count + (((currentIdx % count) + count) % count);
        clearResetTimer();
        setIsInstant(true);
        setTrackIndex(normalized);
      }
    },
    [count, clearResetTimer],
  );

  // Re-enable smooth CSS transitions after an instant seamless loop reset paints.
  useEffect(() => {
    if (!isInstant) return;
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsInstant(false);
      });
    });
    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [isInstant]);

  // Safety fallback timer in case transitionend doesn't fire (e.g., prefers-reduced-motion).
  useEffect(() => {
    if (isInstant) return;
    if (trackIndex < count || trackIndex >= count * 2) {
      clearResetTimer();
      resetTimeoutRef.current = window.setTimeout(() => {
        snapToMiddleCopy(trackIndex);
      }, 480);
    }
    return clearResetTimer;
  }, [trackIndex, count, isInstant, clearResetTimer, snapToMiddleCopy]);

  const moveBy = useCallback(
    (delta: number, isManual = false) => {
      clearResetTimer();
      setIsInstant(false);
      setTrackIndex((prev) => {
        const next = prev + delta;
        // Guard extreme rapid clicking past outer buffer by normalizing immediately.
        if (next < 2 || next > count * 3 - 3) {
          const normalized = count + (((prev % count) + count) % count);
          return normalized + delta;
        }
        return next;
      });
      if (isManual) {
        setTimerResetKey((prev) => prev + 1);
      }
    },
    [count, clearResetTimer],
  );

  const goToPrevManual = useCallback(() => moveBy(-1, true), [moveBy]);
  const goToNextManual = useCallback(() => moveBy(1, true), [moveBy]);

  // Automatic 3-second infinite advance; pauses while hovering cards/arrows and resets on manual navigation.
  useEffect(() => {
    if (isPaused) return;
    const intervalId = window.setInterval(() => {
      moveBy(1, false);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(intervalId);
  }, [isPaused, timerResetKey, moveBy]);

  const handleCardClick = (slideIdx: number) => {
    if (slideIdx === trackIndex) return;
    const delta = slideIdx - trackIndex;
    moveBy(delta, true);
  };

  const handleTrackTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget || e.propertyName !== 'transform') return;
    snapToMiddleCopy(trackIndex);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrevManual();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNextManual();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goToNextManual();
      } else {
        goToPrevManual();
      }
    }
  };

  const activeItem = items[activeLogicalIndex];

  return (
    <section
      className="py-9 sm:py-12 bg-white border-b border-[#d5eee0]"
      aria-roledescription="carousel"
      aria-label="What Chennai Property Owners Say"
    >
      <div
        className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 outline-none"
        onKeyDown={handleKeyDown}
      >
        <div className="max-w-2xl mx-auto text-center mb-6 sm:mb-7">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#212832] tracking-tight">
            What{' '}
            <span className="relative inline-block text-[#309255]">
              Chennai
              <svg
                aria-hidden="true"
                viewBox="0 0 120 10"
                fill="none"
                className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#309255]"
              >
                <path
                  d="M2 7.5C32 2 88 1.5 118 7"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            Property Owners Say
          </h2>
          <p className="text-sm sm:text-base text-[#52565b] mt-3 leading-relaxed">
            Experiences from homeowners listing flats, houses, and plots across Chennai.
          </p>
        </div>

        {/* Live region for screen readers announcing active testimonial */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Showing testimonial {activeLogicalIndex + 1} of {count}: {activeItem.name},{' '}
          {activeItem.subtitle}
        </p>

        {/* Interactive Carousel Region (Pauses Auto-Advance on Hover Over Cards or Arrow Controls) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Horizontal Center-Focused Carousel Viewport */}
          <div
            className="testimonial-carousel-viewport relative py-6 -my-2"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Left & Right Subtle Edge Gradient Fade Masks (Prevents Mid-Word Clipping on Peek Cards) */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-y-0 left-0 z-20 w-20 lg:w-28 bg-gradient-to-r from-white via-white/85 to-transparent"
            />
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute inset-y-0 right-0 z-20 w-20 lg:w-28 bg-gradient-to-l from-white via-white/85 to-transparent"
            />

            <div
              data-slide={trackIndex}
              data-instant={isInstant ? 'true' : 'false'}
              onTransitionEnd={handleTrackTransitionEnd}
              className="testimonial-carousel-track items-stretch"
            >
              {slides.map(({ item, copyKey }, slideIdx) => {
                const isActive = slideIdx === trackIndex;
                const isImmediateNeighbor = Math.abs(slideIdx - trackIndex) === 1;
                const isInteractiveNeighbor = isImmediateNeighbor && !isActive;

                return (
                  <div
                    key={copyKey}
                    aria-hidden={!isActive && !isInteractiveNeighbor ? true : undefined}
                    className="testimonial-carousel-slide px-3 sm:px-3.5"
                  >
                    <article
                      role={!isActive ? 'button' : undefined}
                      tabIndex={isActive || isInteractiveNeighbor ? 0 : -1}
                      aria-label={
                        isActive
                          ? `${item.name}, ${item.subtitle}`
                          : `View testimonial from ${item.name}, ${item.subtitle}`
                      }
                      onClick={() => handleCardClick(slideIdx)}
                      onKeyDown={(e) => {
                        if (!isActive && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          handleCardClick(slideIdx);
                        }
                      }}
                      className={`testimonial-carousel-card h-full overflow-hidden rounded-2xl p-6 sm:p-7 flex flex-col gap-4 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#309255] ${
                        isActive
                          ? 'bg-[#e7f8ee] border-[1.5px] border-[#96d8b0] shadow-[0_12px_28px_rgba(48,146,85,0.12)] scale-[1.03] opacity-100 relative z-10'
                          : 'bg-white border border-[#d5eee0] shadow-[0_8px_24px_rgba(48,146,85,0.06)] scale-[0.95] opacity-75 cursor-pointer hover:opacity-95 hover:border-[#96d8b0]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          aria-hidden="true"
                          className={`w-11 h-11 rounded-full text-sm font-bold flex items-center justify-center shrink-0 tracking-tight transition-colors duration-300 ${
                            isActive
                              ? 'bg-[#309255] text-white'
                              : 'bg-[#e7f8ee] text-[#309255]'
                          }`}
                        >
                          {item.initials}
                        </div>
                        <div className="min-w-0">
                          <h3
                            className={`text-base font-bold leading-snug truncate transition-colors duration-300 ${
                              isActive ? 'text-[#309255]' : 'text-[#212832]'
                            }`}
                          >
                            {item.name}
                          </h3>
                          <p className="text-xs sm:text-[13px] text-[#7c8187] mt-0.5 truncate">
                            {item.subtitle}
                          </p>
                        </div>
                      </div>

                      <blockquote className="text-sm sm:text-[15px] text-[#52565b] leading-relaxed">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Centered Previous / Next Arrow Controls (No Pagination Dots) */}
          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goToPrevManual}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-full bg-white border-[1.5px] border-[#309255] text-[#309255] hover:bg-[#e7f8ee] active:scale-[0.97] flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#309255]"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goToNextManual}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-full bg-[#309255] hover:bg-[#267a46] text-white active:scale-[0.97] flex items-center justify-center shadow-xs transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#309255]"
            >
              <ArrowRight className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
