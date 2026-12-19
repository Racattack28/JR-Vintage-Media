"use client";

import { useEffect, useRef } from "react";

function formatCounter(totalSeconds: number) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// VCR-style on-screen display for the hero: "PLAY" on the left and a tape
// counter on the right that runs like a real deck's. The counter only
// advances while the hero is on screen and the tab is visible, and writes
// straight to the DOM once a second rather than re-rendering.
export default function HeroOsd() {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const counterEl = counterRef.current;
    if (!root || !counterEl) return;
    const counter: HTMLSpanElement = counterEl;

    let seconds = 0;
    let inView = true;
    let timer: ReturnType<typeof setInterval> | null = null;

    function sync() {
      const shouldRun = inView && document.visibilityState === "visible";
      if (shouldRun && !timer) {
        timer = setInterval(() => {
          seconds += 1;
          counter.textContent = formatCounter(seconds);
        }, 1000);
      } else if (!shouldRun && timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="absolute inset-x-0 top-0 z-10 pointer-events-none"
    >
      <div className="max-w-[1240px] mx-auto px-6 md:px-12 pt-5 md:pt-7 flex items-center justify-between">
        <div className="jr-osd flex items-center gap-2">
          <svg
            viewBox="0 0 10 12"
            className="w-[10px] h-[12px]"
            fill="currentColor"
          >
            <path d="M0 0 L10 6 L0 12 Z" />
          </svg>
          PLAY
        </div>
        <div className="jr-osd">
          SP{" "}
          <span ref={counterRef} className="inline-block min-w-[4.6em] text-right">
            {formatCounter(0)}
          </span>
        </div>
      </div>
    </div>
  );
}
