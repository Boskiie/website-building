import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

export default function AsSeenOn() {
  return (
    <section className="pt-28 pb-10 px-6 relative z-20">
      <RevealOnScroll className="max-w-4xl mx-auto text-center">
        <p className="font-body font-semibold uppercase tracking-[0.2em] text-[0.6875rem] text-[#475569] mb-6">
          As Seen On
        </p>
        <div className="flex items-center justify-center">
          <Image
            src="/assets/brand/golf-channel-logo.png"
            alt="Golf Channel"
            width={180}
            height={64}
            className="h-12 md:h-16 opacity-60 hover:opacity-90 transition-opacity brightness-0 invert"
            style={{ width: "auto" }}
          />
        </div>
      </RevealOnScroll>
    </section>
  );
}
