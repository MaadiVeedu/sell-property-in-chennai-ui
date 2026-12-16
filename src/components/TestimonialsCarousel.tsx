import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { OwnerTestimonial } from '../data/propertyData';

interface TestimonialsCarouselProps {
  items: OwnerTestimonial[];
  headingLine1?: string;
  headingLine2Prefix?: string;
  headingHighlight?: string;
  subDescription?: string;
  ariaLabel?: string;
}

const AUTO_ADVANCE_MS = 2000;
const GOOGLE_REVIEWS_URL = 'https://share.google/GfqK197dBZq5S0D5E';

function GoogleGIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.44a5.51 5.51 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.65Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.14-4.06 1.14-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.28A12 12 0 0 0 0 12c0 1.94.46 3.77 1.28 5.38l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.62l4 3.1c.95-2.84 3.6-4.95 6.72-4.95Z"
      />
    </svg>
  );
}

function SolidStarIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 20 20"
      fill="#F59E0B"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 0 0-.364 1.118l1.286 3.958c.3.921-.755 1.688-1.539 1.118l-3.367-2.447a1 1 0 0 0-1.175 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.286-3.958a1 1 0 0 0-.364-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.958Z" />
    </svg>
  );
}

function BrandQuoteIcon() {
  return (
    <svg
      width="30"
      height="22"
      viewBox="0 0 30 22"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M12.2 0.8H6.4C2.9 0.8 0.5 3.4 0.5 7.4V20.5H11.8V10.1H6.6V7.8C6.6 6.2 7.5 5.4 9.2 5.4H12.2V0.8ZM29.5 0.8H23.7C20.2 0.8 17.8 3.4 17.8 7.4V20.5H29.1V10.1H23.9V7.8C23.9 6.2 24.8 5.4 26.5 5.4H29.5V0.8Z"
        fill="#2B9B1F"
        fillOpacity="0.25"
      />
    </svg>
  );
}

export function TestimonialsCarousel({
  items,
  headingLine1 = 'What Our Property',
  headingLine2Prefix = 'Owners & Buyers',
  headingHighlight = 'Say',
  subDescription = 'Real Google reviews from users who searched, listed, and connected directly with property owners and buyers on MaadiVeedu.com.',
  ariaLabel = 'What Our Property Owners & Buyers Say',
}: TestimonialsCarouselProps) {
  const count = items.length;
  const slides = useMemo(
    () => [
      ...items.map((item, idx) => ({ item, logicalIndex: idx, copyKey: `prev-${idx}` })),
      ...items.map((item, idx) => ({ item, logicalIndex: idx, copyKey: `main-${idx}` })),
      ...items.map((item, idx) => ({ item, logicalIndex: idx, copyKey: `next-${idx}` })),
    ],
    [items],
  );

  const [trackIndex, setTrackIndex] = useState<number>(count);
  const [isInstant, setIsInstant] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [timerResetKey, setTimerResetKey] = useState<number>(0);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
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

  // Re-enable smooth transition right after instant seamless loop reset paints.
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

  // Safety fallback in case transitionend doesn't fire (e.g., reduced motion).
  useEffect(() => {
    if (isInstant) return;
    if (trackIndex < count || trackIndex >= count * 2) {
      clearResetTimer();
      resetTimeoutRef.current = window.setTimeout(() => {
        snapToMiddleCopy(trackIndex);
      }, 540);
    }
    return clearResetTimer;
  }, [trackIndex, count, isInstant, clearResetTimer, snapToMiddleCopy]);

  const moveBy = useCallback(
    (delta: number, isManual = false) => {
      clearResetTimer();
      setIsInstant(false);
      setTrackIndex((prev) => {
        const next = prev + delta;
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

  // Seamless 2-second infinite auto-advance; pauses on card/button hover and resets on manual click.
  useEffect(() => {
    if (isPaused) return;
    const intervalId = window.setInterval(() => {
      moveBy(1, false);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(intervalId);
  }, [isPaused, timerResetKey, moveBy]);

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
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    setIsPaused(false);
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

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const deltaX = e.clientX - start.x;
    const deltaY = e.clientY - start.y;

    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY)) {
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
      className="reviews-section-bg py-14 sm:py-16 lg:py-20 border-y border-[#2B9B1F]/15"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div
        className="w-full max-w-[1140px] mx-auto px-6 outline-none"
        onKeyDown={handleKeyDown}
      >
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          Showing review {activeLogicalIndex + 1} of {count}: {activeItem.name},{' '}
          {activeItem.subtitle}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] gap-10 lg:gap-10 items-start">
          {/* ============================================================= */}
          {/* LEFT COLUMN: GOOGLE RATING SUMMARY & CONTROLS (~35%)          */}
          {/* ============================================================= */}
          <div className="flex flex-col items-start">
            {/* Top Tinted Pill Badge */}
            <span className="inline-flex items-center rounded-full bg-[#E9F7E8] border border-[#2B9B1F]/30 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#2B9B1F] whitespace-nowrap">
              5.0&#9733; ON GOOGLE &middot; 13 REVIEWS
            </span>

            {/* Two-Line Bold Heading */}
            <h2 className="mt-5 h-[75.9px] text-[28px] sm:text-[32px] lg:text-[31px] font-extrabold tracking-tight leading-[40.96px] text-[#111827]">
              {headingLine1}
              <br />
              {headingLine2Prefix}{' '}
              <span className="reviews-flame-text bg-clip-text text-transparent">
                {headingHighlight}
              </span>
            </h2>

            {/* Sub-description */}
            <p className="mt-4 text-[15px] text-[#4B5563] leading-[1.6] max-w-[360px]">
              {subDescription}
            </p>

            {/* White Rating Summary Card */}
            <div className="mt-7 w-full max-w-[350px] bg-white rounded-[16px] border border-[#2B9B1F]/25 shadow-[0_10px_25px_-5px_rgba(43,155,31,0.08)] px-6 py-5">
              <div className="flex items-center gap-4">
                <span className="text-[44px] font-extrabold leading-none tracking-tight text-[#111827] tabular-nums">
                  5.0
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-0.5" aria-label="5.0 out of 5 stars">
                    <SolidStarIcon />
                    <SolidStarIcon />
                    <SolidStarIcon />
                    <SolidStarIcon />
                    <SolidStarIcon />
                  </div>
                  <p className="mt-1.5 border-[#525661] text-[12.5px] text-[#6B7280] leading-snug">
                    Based on 13 Google reviews
                  </p>
                </div>
              </div>

              <a
                href={GOOGLE_REVIEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#2B9B1F] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B9B1F]"
              >
                Read all reviews on Google
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>

            {/* Carousel Navigation Controls */}
            <div
              className="mt-6 flex items-center gap-3"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <button
                type="button"
                onClick={goToPrevManual}
                aria-label="Previous review"
                className="w-10 h-10 rounded-full bg-white border border-[#2B9B1F]/30 text-[#2B9B1F] shadow-[0_2px_8px_rgba(43,155,31,0.08)] hover:bg-[#2B9B1F] hover:text-white hover:border-[#2B9B1F] active:scale-[0.97] flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B9B1F]"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goToNextManual}
                aria-label="Next review"
                className="w-10 h-10 rounded-full bg-white border border-[#2B9B1F]/30 text-[#2B9B1F] shadow-[0_2px_8px_rgba(43,155,31,0.08)] hover:bg-[#2B9B1F] hover:text-white hover:border-[#2B9B1F] active:scale-[0.97] flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B9B1F]"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>

              <span className="ml-1 text-[13.5px] font-medium text-[#6B7280] tabular-nums">
                13 Google reviews
              </span>
            </div>
          </div>

          {/* ============================================================= */}
          {/* RIGHT COLUMN: 2-CARD HORIZONTAL REVIEW SLIDER (~65%)          */}
          {/* ============================================================= */}
          <div
            className="min-w-0 w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Horizontal Viewport with breathing room for card elevation shadow & hover lift */}
            <div
              className="testimonial-carousel-viewport -mx-3 py-3 -my-3 select-none"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
            >
              <div
                data-slide={trackIndex}
                data-instant={isInstant ? 'true' : 'false'}
                onTransitionEnd={handleTrackTransitionEnd}
                className="testimonial-carousel-track items-stretch"
              >
                {slides.map(({ item, copyKey }, slideIdx) => {
                  const isVisible =
                    slideIdx === trackIndex || slideIdx === trackIndex + 1;

                  return (
                    <div
                      key={copyKey}
                      aria-hidden={!isVisible ? true : undefined}
                      className="testimonial-carousel-slide px-3 flex"
                    >
                      <article className="w-full h-full min-h-[340px] sm:min-h-[360px] rounded-[20px] bg-white border border-[#E5E7EB] hover:border-[#2B9B1F]/40 shadow-[0_10px_28px_rgba(43,155,31,0.06)] p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(43,155,31,0.1)] motion-reduce:transform-none">
                        {/* Top Quote Mark + Review Body (Top-Right Kept Completely Clean) */}
                        <div>
                          <div className="mb-5">
                            <BrandQuoteIcon />
                          </div>

                          <blockquote className="text-[15px] text-[#374151] leading-[1.65]">
                            &ldquo;{item.quote}&rdquo;
                          </blockquote>
                        </div>

                        {/* Card Footer Separated by Subtle Divider */}
                        <div className="mt-8 pt-5 border-t border-[#F3F4F6] flex items-center justify-between gap-2.5">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              aria-hidden="true"
                              className="reviews-flame-avatar w-11 h-11 rounded-full text-white text-sm font-bold flex items-center justify-center shrink-0 tracking-tight"
                            >
                              {item.initials}
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-[14px] font-bold text-[#111827] leading-snug truncate">
                                {item.name}
                              </h3>
                              <p className="text-[12px] text-[#6B7280] mt-0.5 truncate">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>

                          <a
                            href={GOOGLE_REVIEWS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            onPointerDown={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] px-2.5 py-1 text-[11px] font-semibold text-[#374151] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B9B1F]"
                          >
                            <GoogleGIcon />
                            <span>Review</span>
                          </a>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Horizontal Progress Indicator Track */}
            <div className="mt-6 flex items-center">
              <div
                aria-hidden="true"
                className="w-full max-w-[280px] sm:max-w-[320px] h-[4px] bg-[#E5E7EB] rounded-full overflow-hidden"
              >
                <div
                  data-progress={activeLogicalIndex}
                  className="review-progress-indicator h-full rounded-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
