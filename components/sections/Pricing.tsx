"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import Reveal from "@/components/Reveal";
import { deliveryCatalog } from "@/lib/data";
import { pricePerTape, DVD_PRICE } from "@/lib/pricing";

const usbFrom = deliveryCatalog.find((d) => d.id === "usb")?.startingPrice;

const tiers = [
  { range: "1–5", price: 35 },
  { range: "6–10", price: 32 },
  { range: "11+", price: 30 },
];

const MIN_TAPES = 1;
const MAX_TAPES = 30;
// One notch past the last priced count stands for "more than 30", where
// the visitor is asked to get in touch for a tailored quote instead.
const SLIDER_MAX = MAX_TAPES + 1;

const PHONE_DISPLAY = "0481 198 213";
const PHONE_HREF = "tel:+61481198213";
const EMAIL = "jackrac@jrvintagemedia.com";

// Each extra is a name, what it's for, and its prices. A price can carry a
// muted label before it ("2–4 hrs +$15") or after it ("$15 per DVD").
const extras: {
  title: string;
  body: string;
  rows: { label?: string; price: string; after?: string }[];
}[] = [
  {
    title: "Long recordings",
    body: "For tapes running past the standard 2-hour play time.",
    rows: [
      { label: "2–4 hrs", price: "+$15" },
      { label: "4–6 hrs", price: "+$30" },
    ],
  },
  {
    title: "DVDs",
    body: "Home-recorded discs, converted to digital files and sent in the same order as your tapes.",
    rows: [{ price: `$${DVD_PRICE}`, after: "per DVD" }],
  },
  {
    title: "Delivery",
    body: "USB, hard drive, private YouTube link, or Google Drive. Picked once your tapes are digitised.\nUSB stick is recommended.",
    rows: [{ label: "USB from", price: `$${usbFrom}` }],
  },
];

// Each line is already promised elsewhere on the site (How it works, Care).
const included = [
  "Cleaned, and repaired free of charge if needed",
  "Captured in real time on calibrated decks",
  "Updates from arrival until it's posted back",
  "Your original tapes returned to you",
];

const BASE_PRICE = tiers[0].price;

// Turns the tier maths into a nudge: how far to the next price drop, or
// how much the visitor is already saving.
function savingsNudge(count: number): { text: string; best: boolean } {
  const perTape = pricePerTape(count);
  const saving = BASE_PRICE - perTape;
  if (count >= 11) {
    return {
      text: `Best rate. You're saving $${saving} on every tape.`,
      best: true,
    };
  }
  const nextAt = count >= 6 ? 11 : 6;
  const more = nextAt - count;
  const nextPrice = pricePerTape(nextAt);
  const lead =
    saving > 0 ? `You're saving $${saving} a tape. ` : "";
  return {
    text: `${lead}Add ${more} more and every tape drops to $${nextPrice}.`,
    best: false,
  };
}

export default function Pricing() {
  const [count, setCount] = useState(5);
  const bulk = count > MAX_TAPES;
  const perTape = pricePerTape(count);
  const total = perTape * count;
  const fill = ((count - MIN_TAPES) / (SLIDER_MAX - MIN_TAPES)) * 100;
  const nudge = savingsNudge(count);

  return (
    <Reveal
      id="pricing"
      className="block bg-[#2b2016] text-[#f5efe2] py-[80px] lg:py-[104px] px-6 md:px-12 scroll-mt-[60px]"
    >
      <div className="max-w-[1000px] mx-auto">
        <h2 className="font-[family-name:var(--font-bitter)] font-normal text-[34px] lg:text-[44px] leading-[1.15] m-0 mb-10 md:mb-12 max-w-[760px] md:mx-auto md:text-center text-balance text-[#f5efe2]">
          Simple, per-tape pricing. The more you send, the less each one
          costs.
        </h2>

        <div className="bg-[#3a2c1c] rounded-[24px] shadow-[0_30px_60px_-34px_rgba(0,0,0,0.7)] grid grid-cols-1 lg:grid-cols-[1.35fr_1fr]">
          <div className="p-7 md:p-10">
          <label
            htmlFor="tape-count"
            className="block text-[17px] font-semibold mb-7"
          >
            How many tapes do you want digitised?
          </label>

          {/* Count and price share one baseline so they read as a single
              statement: "5 tapes ... $35 per tape". */}
          <div className="flex items-baseline justify-between gap-3 mb-6 font-[family-name:var(--font-bitter)] leading-none tabular-nums">
            <div className="whitespace-nowrap">
              <span className="text-[40px] sm:text-[48px] md:text-[60px]">
                {bulk ? `${MAX_TAPES}+` : count}
              </span>
              <span className="text-[15px] md:text-[18px] text-[rgba(245,239,226,0.6)] ml-[6px] md:ml-2">
                {count === 1 ? "tape" : "tapes"}
              </span>
            </div>
            {bulk ? (
              <div className="whitespace-nowrap text-[#d9a15a] text-[22px] sm:text-[32px] md:text-[40px]">
                Custom quote
              </div>
            ) : (
              <div className="whitespace-nowrap text-[#d9a15a]">
                <span className="text-[40px] sm:text-[48px] md:text-[60px]">${perTape}</span>
                <span className="text-[15px] md:text-[18px] text-[rgba(245,239,226,0.6)] ml-[6px] md:ml-2">
                  per tape
                </span>
              </div>
            )}
          </div>

          <input
            id="tape-count"
            type="range"
            min={MIN_TAPES}
            max={SLIDER_MAX}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            aria-valuetext={
              bulk
                ? `More than ${MAX_TAPES} tapes, get in touch for a quote`
                : `${count} tapes, $${perTape} per tape, $${total} total`
            }
            className="jr-range w-full"
            style={{ "--fill": `${fill}%` } as CSSProperties}
          />

          {/* The three price tiers as a quiet scale under the slider; the
              one the slider is in brightens. */}
          <ol className="list-none m-0 p-0 mt-3 flex justify-between text-[13px] tabular-nums">
            {tiers.map((tier) => {
              const current = !bulk && tier.price === perTape;
              return (
                <li
                  key={tier.range}
                  aria-current={current ? "true" : undefined}
                  className="whitespace-nowrap transition-colors duration-300"
                  style={{
                    color: current ? "#d9a15a" : "rgba(245,239,226,0.4)",
                  }}
                >
                  {tier.range}
                  {/* "tapes" is dropped on phones to keep the scale on one line */}
                  <span className="hidden sm:inline"> tapes</span>
                  <span className="sr-only sm:hidden"> tapes</span> · $
                  {tier.price}
                </li>
              );
            })}
          </ol>

          <p
            aria-live="polite"
            className="text-[14px] leading-[1.6] text-[rgba(245,239,226,0.75)] mt-6 mb-0 pt-5 border-t border-[rgba(245,239,226,0.1)]"
          >
            {bulk ? (
              <>
                <span className="text-[#f5efe2] font-semibold">
                  Sending more than {MAX_TAPES} tapes?
                </span>{" "}
                Get in touch for a more accurate quote and pricing on a larger
                collection.
                <span className="flex flex-wrap gap-x-6 gap-y-2 mt-3">
                  <a
                    href={PHONE_HREF}
                    className="text-[#d9a15a] font-semibold underline underline-offset-4 decoration-[rgba(217,161,90,0.4)] hover:text-[#f5efe2] whitespace-nowrap"
                  >
                    Call or text {PHONE_DISPLAY}
                  </a>
                  <a
                    href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Quote for more than ${MAX_TAPES} tapes`)}`}
                    className="text-[#d9a15a] font-semibold underline underline-offset-4 decoration-[rgba(217,161,90,0.4)] hover:text-[#f5efe2] whitespace-nowrap"
                  >
                    Email me
                  </a>
                </span>
              </>
            ) : (
              <>
                <span className="text-[#f5efe2] font-semibold tabular-nums">
                  ${total} total.
                </span>{" "}
                {nudge.text}
              </>
            )}
          </p>
          </div>

          {/* What the per-tape price pays for, beside the price itself. */}
          <div className="p-7 md:p-10 border-t lg:border-t-0 lg:border-l border-[rgba(245,239,226,0.12)] flex flex-col">
            <h3 className="text-[15px] font-semibold m-0 mb-4">
              Every tape includes
            </h3>
            <ul className="list-none m-0 p-0 flex flex-col gap-[10px] mb-8">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex gap-[10px] text-[14px] leading-[1.5] text-[rgba(245,239,226,0.72)]"
                >
                  <svg
                    viewBox="0 0 20 20"
                    className="w-4 h-4 shrink-0 mt-[2px] text-[#d9a15a]"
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
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-auto">
              <Link
                href="/quote"
                className="jr-btn block text-center font-[family-name:var(--font-lato)] font-semibold text-[15px] bg-[#bf4e2a] hover:bg-[#9c3d1f] text-[#fffaf0] py-[14px] px-8 rounded-[30px]"
              >
                Get a free quote
              </Link>
              <p className="text-[12.5px] leading-[1.6] text-[rgba(245,239,226,0.5)] m-0 mt-3 text-center">
                Per tape, standard play up to 2 hrs. Extras below are added to
                your quote.
              </p>
            </div>
          </div>
        </div>

        {/* Extras: a plain price list, one line per extra — name, what it
            covers, price — so it reads like the back of a receipt. */}
        <ul className="list-none m-0 p-0 mt-12 border-t border-[rgba(245,239,226,0.12)]">
          {extras.map((extra) => (
            <li
              key={extra.title}
              className="grid grid-cols-[1fr_auto] md:grid-cols-[180px_1fr_auto] gap-x-6 md:gap-x-10 gap-y-1 py-5 border-b border-[rgba(245,239,226,0.12)] items-baseline"
            >
              <div className="text-[15px] font-semibold">{extra.title}</div>
              <p className="col-span-2 md:col-span-1 row-start-2 md:row-start-auto text-[14px] leading-[1.6] text-[rgba(245,239,226,0.55)] m-0 whitespace-pre-line">
                {extra.body}
              </p>
              <div className="col-start-2 row-start-1 md:col-start-auto md:row-start-auto text-right text-[15px] text-[#d9a15a] tabular-nums whitespace-nowrap">
                {extra.rows.map((row, i) => (
                  <span key={row.price}>
                    {i > 0 && (
                      <span className="text-[rgba(245,239,226,0.3)]"> · </span>
                    )}
                    {row.label && (
                      <span className="text-[rgba(245,239,226,0.6)]">
                        {row.label}{" "}
                      </span>
                    )}
                    {row.price}
                    {row.after && (
                      <span className="text-[rgba(245,239,226,0.6)]">
                        {" "}
                        {row.after}
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
