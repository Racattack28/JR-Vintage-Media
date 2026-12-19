import Reveal from "@/components/Reveal";
import CareVideo from "@/components/CareVideo";

export default function Care() {
  return (
    <Reveal className="block bg-[#ece1cb] py-[76px] px-6 md:px-12">
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-14 items-center">
        <div className="text-center lg:text-left">
          <h2 className="font-[family-name:var(--font-bitter)] font-normal text-[34px] m-0 mb-5 max-w-[520px] mx-auto lg:mx-0">
            Your tapes are handled with real care while they&apos;re with me.
          </h2>
          <p className="text-[16px] leading-[1.75] text-[rgba(43,32,22,0.75)] m-0 max-w-[520px] mx-auto lg:mx-0">
            From the moment your order arrives to the day it&apos;s posted
            back, you&apos;ll get updates so you always know where things are
            at. This isn&apos;t a job I rush through, it&apos;s work I
            genuinely care about.
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-[14px] border-[1.5px] border-dashed border-[rgba(43,32,22,0.25)] rounded-[24px] pointer-events-none" />
          <CareVideo />
        </div>
      </div>
    </Reveal>
  );
}
