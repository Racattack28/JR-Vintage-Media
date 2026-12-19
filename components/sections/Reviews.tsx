"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import { reviewData, googleBusinessUrl, type ReviewEntry } from "@/lib/data";

const SLIDE_MS = 4000;
const SWIPE_MIN_PX = 40;

function GoogleBadge() {
  const badge = (
    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[rgba(43,32,22,0.55)]">
      <svg viewBox="0 0 18 18" className="w-[14px] h-[14px]" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.87 2.7-6.62z"
        />
        <path
          fill="#34A853"
          d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.95v2.33A9 9 0 0 0 9 18z"
        />
        <path
          fill="#FBBC05"
          d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.95A9 9 0 0 0 0 9c0 1.45.35 2.83.95 4.03l3-2.33z"
        />
        <path
          fill="#EA4335"
          d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .95 4.97l3 2.33C4.66 5.17 6.65 3.58 9 3.58z"
        />
      </svg>
      Google review
    </span>
  );

  if (!googleBusinessUrl) return badge;

  return (
    <a
      href={googleBusinessUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="hover:opacity-80"
    >
      {badge}
    </a>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className="flex gap-[3px] mb-[14px]"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="w-[15px] h-[15px]"
          aria-hidden="true"
        >
          <path
            d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L10 14.9l-5.25 2.75 1-5.85L1.5 7.7l5.9-.9z"
            fill={i < rating ? "#bf4e2a" : "rgba(43,32,22,0.18)"}
          />
        </svg>
      ))}
    </div>
  );
}

function Arrow({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`w-4 h-4 ${dir === "prev" ? "jr-arrow-prev" : "jr-arrow-next"}`}
    >
      <path
        d={
          dir === "prev"
            ? "M13 8H3m0 0l4.5-4.5M3 8l4.5 4.5"
            : "M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5"
        }
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ReviewCard({
  review,
  onExpandChange,
}: {
  review: ReviewEntry;
  onExpandChange: (open: boolean) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    // Once expanded, stop remeasuring - line-clamp is off so scrollHeight
    // and clientHeight always match, which would otherwise flip the
    // button off. Collapsing re-triggers this to measure again.
    if (expanded) return;
    const el = textRef.current;
    if (!el) return;

    const check = () => setOverflowing(el.scrollHeight > el.clientHeight + 1);
    check();

    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [expanded]);

  function toggle() {
    const next = !expanded;
    setExpanded(next);
    onExpandChange(next);
  }

  return (
    <div className="border border-[rgba(43,32,22,0.16)] rounded-2xl p-7 bg-[#fffaf0] h-full flex flex-col">
      <Stars rating={review.rating} />
      <p
        ref={textRef}
        className={`text-[15px] leading-[1.7] text-[rgba(43,32,22,0.75)] m-0 mb-2 ${
          expanded ? "" : "line-clamp-3"
        }`}
      >
        {review.text}
      </p>
      {overflowing && (
        <button
          onClick={toggle}
          aria-expanded={expanded}
          className="self-start bg-transparent border-0 p-0 mb-5 text-[13px] font-semibold text-[#bf4e2a] hover:text-[#9c3d1f] cursor-pointer"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
      <div className="mt-auto flex items-center justify-between gap-3">
        <div className="text-[14px] font-semibold">{review.name}</div>
        {review.source === "google" && <GoogleBadge />}
      </div>
    </div>
  );
}

// The track holds three copies of the reviews so the centred card always
// has neighbours on both sides. It lives in the middle copy; stepping past
// either end glides into a neighbouring copy, then snaps back to the same
// card in the middle copy with transitions off, so the loop never shows.
const COPIES = 3;
const slides = Array.from({ length: COPIES }, () => reviewData).flat();

// Dot size by distance from the active review: a few main dots around
// the current one, shrinking towards the edges, the rest hidden.
const DOT_SIZES = [10, 7, 5, 3];

export default function Reviews() {
  const count = reviewData.length;
  const [pos, setPos] = useState(count);
  const [animate, setAnimate] = useState(true);
  // Share of the track each card takes: wider than a third on desktop so
  // the centred card is the hero and the side ones peek in at the edges.
  const [basis, setBasis] = useState(36);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [expandedCount, setExpandedCount] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const active = ((pos % count) + count) % count;
  const offset = 50 - (pos + 0.5) * basis;
  const paused =
    hovered || focused || !inView || !pageVisible || expandedCount > 0;
  const transition = animate
    ? "transform 450ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 450ms ease"
    : "none";

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setBasis(mq.matches ? 82 : 36);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setInView(entry.isIntersecting)
    );
    observer.observe(el);

    const onVisibility = () =>
      setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      setAnimate(true);
      setPos((p) => p + 1);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [pos, paused]);

  // After an invisible snap, turn transitions back on once the snapped
  // position has painted.
  useEffect(() => {
    if (animate) return;
    let inner = 0;
    const outer = requestAnimationFrame(() => {
      inner = requestAnimationFrame(() => setAnimate(true));
    });
    return () => {
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
    };
  }, [animate]);

  function step(delta: number) {
    setAnimate(true);
    setPos((p) => p + delta);
  }

  function goTo(slideIndex: number) {
    setAnimate(true);
    setPos(slideIndex);
  }

  function snapIntoMiddleCopy() {
    if (pos >= count * 2) {
      setAnimate(false);
      setPos(pos - count);
    } else if (pos < count) {
      setAnimate(false);
      setPos(pos + count);
    }
  }

  return (
    <Reveal
      id="reviews"
      className="block max-w-[1240px] mx-auto px-6 md:px-12 pt-[84px] pb-8"
    >
      <h2 className="font-[family-name:var(--font-bitter)] font-normal text-[42px] m-0 mb-10 max-w-[600px]">
        What families are saying.
      </h2>
      <div
        ref={carouselRef}
        className="relative"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocused(false);
          }
        }}
      >
        <div
          className="overflow-hidden -mx-6 md:mx-0"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const start = touchStartX.current;
            touchStartX.current = null;
            if (start === null) return;
            const dx = e.changedTouches[0].clientX - start;
            if (Math.abs(dx) < SWIPE_MIN_PX) return;
            step(dx < 0 ? 1 : -1);
          }}
        >
          <div
            className="jr-review-track flex items-stretch pt-5 pb-12"
            style={{ transform: `translateX(${offset}%)`, transition }}
            onTransitionEnd={(e) => {
              if (e.target === e.currentTarget && e.propertyName === "transform") {
                snapIntoMiddleCopy();
              }
            }}
          >
            {slides.map((review, i) => {
              const isActive = i === pos;
              const isClone = Math.floor(i / count) !== 1;
              return (
                <div
                  key={i}
                  className={`flex shrink-0 grow-0 px-2 md:px-3 box-border ${
                    isActive ? "" : "cursor-pointer"
                  }`}
                  style={{ flexBasis: `${basis}%` }}
                  aria-hidden={isClone || undefined}
                  inert={isClone || undefined}
                  onClick={isActive ? undefined : () => goTo(i)}
                >
                  <div
                    className="jr-review-slide rounded-2xl w-full"
                    style={{
                      transform: isActive ? "scale(1)" : "scale(0.86)",
                      boxShadow: isActive
                        ? "0 22px 44px -24px rgba(43,32,22,0.35)"
                        : "0 0 0 0 rgba(43,32,22,0)",
                      transition,
                    }}
                  >
                    <ReviewCard
                      review={review}
                      onExpandChange={(open) =>
                        setExpandedCount((c) =>
                          Math.max(0, c + (open ? 1 : -1))
                        )
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex items-center justify-center gap-5 -mt-5">
          <button
            onClick={() => step(-1)}
            aria-label="Previous review"
            className="jr-btn jr-arrow-btn shrink-0 flex items-center justify-center w-[38px] h-[38px] rounded-full border-[1.5px] border-[#2b2016] bg-transparent text-[#2b2016] cursor-pointer"
          >
            <Arrow dir="prev" />
          </button>
          <div className="flex items-center min-w-[96px] justify-center">
            {reviewData.map((_, i) => {
              const distance = Math.abs(i - active);
              const size = DOT_SIZES[distance] ?? 0;
              const shown = size > 0;
              return (
                <button
                  key={i}
                  onClick={() => goTo(count + i)}
                  aria-label={`Go to review ${i + 1}`}
                  aria-current={distance === 0 ? "true" : undefined}
                  aria-hidden={shown ? undefined : true}
                  tabIndex={shown ? undefined : -1}
                  className="jr-review-dot shrink-0 rounded-full cursor-pointer p-0 border-0"
                  style={{
                    width: size,
                    height: size,
                    margin: shown ? "0 4px" : 0,
                    background:
                      distance === 0 ? "#bf4e2a" : "rgba(43,32,22,0.28)",
                  }}
                />
              );
            })}
          </div>
          <button
            onClick={() => step(1)}
            aria-label="Next review"
            className="jr-btn jr-arrow-btn shrink-0 flex items-center justify-center w-[38px] h-[38px] rounded-full border-[1.5px] border-[#2b2016] bg-transparent text-[#2b2016] cursor-pointer"
          >
            <Arrow dir="next" />
          </button>
        </div>
      </div>
    </Reveal>
  );
}
