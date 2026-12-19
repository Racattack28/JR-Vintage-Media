"use client";

import { useEffect, useRef } from "react";

interface CareVideoProps {
  // Sizing and corner classes for the frame.
  className?: string;
  // Whether to overlay the "recently converted" pill on the video.
  showCaption?: boolean;
}

// The looping sample of a converted tape. It plays only while on screen.
// With reduced motion it doesn't autoplay; native controls let the
// visitor start it themselves.
export default function CareVideo({
  className = "w-full h-[500px] rounded-[18px]",
  showCaption = true,
}: CareVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`relative overflow-hidden shadow-[0_18px_40px_rgba(43,32,22,0.18)] ${className}`}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        src="/videos/care-sample.mp4"
        loop
        muted
        playsInline
        preload="auto"
      />
      {showCaption && (
        <div className="absolute left-4 bottom-4 font-[family-name:var(--font-barlow)] text-[11px] tracking-[1px] uppercase text-[#f5efe2] bg-[rgba(43,32,22,0.65)] backdrop-blur-sm px-3 py-[7px] rounded-full pointer-events-none">
          A tape I have recently converted
        </div>
      )}
    </div>
  );
}
