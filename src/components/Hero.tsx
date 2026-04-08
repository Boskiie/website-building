import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

export default function Hero() {
  return (
    <section id="board" className="relative pt-24 pb-0 lg:pt-28 px-6 max-w-7xl mx-auto">
      {/* Gold "As Seen On" badge */}
      <RevealOnScroll className="text-center mb-6">
        <span className="inline-flex items-center gap-2 bg-sp-gold/10 border border-sp-gold/25 text-sp-gold px-4 py-1.5 rounded-full font-body font-semibold uppercase tracking-[0.2em] text-[0.65rem]">
          As Seen On
          <Image
            src="/assets/brand/golf-channel-logo.png"
            alt="Golf Channel"
            width={48}
            height={16}
            className="h-4 inline-block"
            style={{ width: "auto" }}
          />
        </span>
      </RevealOnScroll>

      {/* Headline + subhead + CTAs */}
      <RevealOnScroll delay={0.12} className="text-center max-w-5xl mx-auto mb-8">
        <h1 className="font-serif font-light text-5xl md:text-7xl lg:text-[6.5rem] leading-[0.95] mb-6 text-sp-white">
          See the path.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sp-white via-sp-white to-sp-green">
            Shape the shot.
          </span>
        </h1>

        <p className="text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed text-[#94A3B8]">
          Master draw, fade, and straight shots with the only training board
          built on Trackman&apos;s nine ball flight laws &mdash; designed by PGA
          Teaching Professional Ned Martin. Three paths. Nine flights. One
          board.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="btn-primary w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold tracking-wide inline-flex items-center justify-center gap-2"
          >
            Shop The Board &mdash;{" "}
            <s className="text-white/50 font-normal">$69.99</s> $49.99
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#how-it-works"
            className="btn-ghost w-full sm:w-auto px-6 py-4 text-base font-medium flex items-center justify-center gap-2 group"
          >
            How It Works
            <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </RevealOnScroll>

      {/* Hero product image — bleeds into next section */}
      <RevealOnScroll delay={0.24} className="max-w-5xl mx-auto relative z-30" style={{ marginBottom: "-80px" }}>
        <div className="relative">
          {/* Radial light burst */}
          <div className="absolute inset-0 bg-gradient-to-b from-sp-green/10 via-sp-green/5 to-transparent rounded-3xl blur-[100px] scale-125" />
          <div className="relative border border-sp-gold/15 rounded-2xl overflow-hidden">
            <Image
              src="/assets/product-photos/enhanced/shot-print-enhanced.png"
              alt="The Perfect Swing Path Board — Full-swing training board with three color-coded swing path arcs"
              width={1200}
              height={800}
              className="w-full h-auto object-contain bg-white"
              priority
            />
          </div>
          {/* Price badge */}
          <div className="absolute -bottom-4 right-4 md:right-8 bg-sp-gold text-sp-navy font-body font-bold text-lg px-5 py-3 rounded-full shadow-lg shadow-sp-gold/20 flex flex-col items-center leading-tight">
            <span className="line-through text-sp-navy/50 font-normal text-sm">$69.99</span>
            <span>$49.99</span>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
