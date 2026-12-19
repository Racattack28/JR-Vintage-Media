import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

function Check() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="w-[18px] h-[18px] shrink-0 mt-[3px] text-[#bf4e2a]"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.5 10.5l3.5 3.5 7.5-8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path
        d="M12 21s-6.5-5.8-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.2-6.5 11-6.5 11z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function ParcelIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
      <path
        d="M3.5 7.5L12 3.2l8.5 4.3v9L12 20.8l-8.5-4.3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 7.5L12 11.8l8.5-4.3M12 11.8v9M7.8 5.3l8.4 4.4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Route({
  icon,
  title,
  body,
  points,
}: {
  icon: ReactNode;
  title: string;
  body: string;
  points: string[];
}) {
  return (
    <div className="h-full bg-[#fffaf0] border border-[rgba(43,32,22,0.14)] rounded-[22px] p-8 md:p-10 transition-[border-color,box-shadow] duration-300 hover:border-[rgba(191,78,42,0.5)] hover:shadow-[0_24px_44px_-28px_rgba(43,32,22,0.4)]">
      <div className="w-[52px] h-[52px] rounded-full bg-[#fbeee6] text-[#bf4e2a] flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="font-[family-name:var(--font-bitter)] font-normal text-[28px] m-0 mb-3">
        {title}
      </h3>
      <p className="text-[15px] leading-[1.7] text-[rgba(43,32,22,0.72)] m-0 mb-6">
        {body}
      </p>
      <ul className="list-none m-0 p-0 flex flex-col gap-3 border-t border-[rgba(43,32,22,0.1)] pt-6">
        {points.map((point) => (
          <li
            key={point}
            className="flex gap-3 text-[15px] leading-[1.5] text-[rgba(43,32,22,0.8)]"
          >
            <Check />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ServiceArea() {
  return (
    <Reveal
      id="service"
      className="block px-6 md:px-12 py-[80px] lg:py-[96px] scroll-mt-[60px]"
    >
      {/* Same content width as About below (1240px inside the padding), so
          the cards' edges line up with the photo and text under them. */}
      <div className="max-w-[1240px] mx-auto">
      {/* Centred over the two cards, on the same axis as the "or" badge,
          so the heading reads as the question both cards answer. */}
      <div className="max-w-[760px] mx-auto md:text-center mb-12 md:mb-14">
        <h2 className="font-[family-name:var(--font-bitter)] font-normal text-[34px] lg:text-[42px] leading-[1.18] m-0 mb-5 text-balance">
          Drop them off in Mooloolaba, or post them from anywhere in
          Australia.
        </h2>
        <p className="max-w-[560px] md:mx-auto text-[17px] leading-[1.7] text-[rgba(43,32,22,0.72)] m-0 text-pretty">
          On the Sunshine Coast? Bring your tapes to me in person. Everywhere
          else, pop them in the post and I&apos;ll let you know as soon as they
          arrive.
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 jr-stagger">
        <div className="jr-stagger-item h-full">
          <Route
            icon={<PinIcon />}
            title="Local drop-off"
            body="Drop tapes off in person in Mooloolaba and skip the packing. I'll text you a heads up when your transfer is ready."
            points={[
              "Servicing Mooloolaba and the wider Sunshine Coast",
              "No shipping cost or risk",
              "Flexible drop-off scheduling",
            ]}
          />
        </div>
        <div
          aria-hidden="true"
          className="flex md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-10 justify-center"
        >
          <span className="w-12 h-12 rounded-full bg-[#2b2016] text-[#f5efe2] font-[family-name:var(--font-bitter)] italic text-[17px] flex items-center justify-center ring-[6px] ring-[#f5efe2]">
            or
          </span>
        </div>
        <div className="jr-stagger-item h-full">
          <Route
            icon={<ParcelIcon />}
            title="Mail-in"
            body="Pack your tapes into any sturdy box and send them in. I'll confirm receipt and treat them like my own."
            points={[
              "Works from anywhere in the country",
              "Arrival confirmation by email",
              "Tracked return postage, added to your final invoice",
            ]}
          />
        </div>
      </div>
      </div>
    </Reveal>
  );
}
