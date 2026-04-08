import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";

export default function ProEndorsements() {
  return (
    <section
      id="pros"
      className="py-24 md:py-32 bg-white/[0.02] border-y border-white/5 relative overflow-hidden"
    >
      {/* Conic atmosphere */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] pointer-events-none opacity-40"
        style={{
          background:
            "conic-gradient(from 180deg, transparent, rgba(26,122,74,0.08), transparent, rgba(201,168,76,0.05), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-16">
          <SectionLabel color="var(--green)" className="mx-auto mb-4">
            Trusted by Champions
          </SectionLabel>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold mb-6 tracking-tight">
            The pros have spoken
          </h2>
          <p className="text-[#94A3B8] text-lg font-body">
            World-class golfers trust The Perfect Swing Path Board to refine
            their game. Here&apos;s what they have to say.
          </p>
        </RevealOnScroll>

        {/* Sandy Lyle — Featured */}
        <RevealOnScroll className="max-w-5xl mx-auto mb-8">
          <div className="card rounded-2xl overflow-hidden" style={{ borderTop: "3px solid var(--green)" }}>
            {/* Vimeo embed */}
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src="https://player.vimeo.com/video/312036122?h=&badge=0&autopause=0&player_id=0&app_id=58479"
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Sandy Lyle — The Perfect Swing Path Board on the Golf Channel"
              />
            </div>
            {/* Quote & photo */}
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <div className="w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden border-2 border-sp-green/20 flex-shrink-0">
                  <Image
                    src="/assets/headshots/sandy-lyle.png"
                    alt="Sandy Lyle wearing Perfect Swing Path Board polo"
                    width={288}
                    height={384}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="text-center md:text-left">
                  <span className="text-sp-gold/40 font-serif text-7xl leading-none select-none">
                    &ldquo;
                  </span>
                  <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl leading-snug mb-4 text-white/90 -mt-4">
                    One of the must-have tools of the trade.
                  </p>
                  <span className="text-sp-gold/40 font-serif text-7xl leading-none select-none block text-right">
                    &rdquo;
                  </span>
                  <h4 className="font-body font-bold text-xl">Sandy Lyle</h4>
                  <p className="text-sp-green text-sm font-medium font-body mb-1">
                    World Golf Hall of Famer
                  </p>
                  <p className="text-white/40 text-xs font-body">
                    Masters Champion &bull; Open Championship Winner
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Mark Brooks + Smylie Kaufman */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto relative -mt-2">
          {/* Mark Brooks */}
          <RevealOnScroll>
            <div className="card rounded-2xl overflow-hidden" style={{ borderTop: "3px solid var(--blue)" }}>
              <div className="p-8 md:p-10">
                <div className="w-36 h-44 mx-auto mb-6 rounded-xl overflow-hidden border-2 border-sp-blue/20">
                  <Image
                    src="/assets/headshots/Mark_Brooks_Headshot.png"
                    alt="Mark Brooks wearing Perfect Swing Path Board polo"
                    width={144}
                    height={176}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="text-sp-gold/30 font-serif text-5xl leading-none select-none">
                  &ldquo;
                </span>
                <p className="font-serif italic text-xl md:text-2xl leading-snug mb-2 text-white/85 -mt-2">
                  Paints a picture of a perfect swing path.
                </p>
                <span className="text-sp-gold/30 font-serif text-5xl leading-none select-none block text-right mb-4">
                  &rdquo;
                </span>
                <h4 className="font-body font-bold text-lg">Mark Brooks</h4>
                <p className="text-sp-blue text-sm font-medium font-body">
                  PGA Championship Winner
                </p>
                <p className="text-white/35 text-xs mt-0.5 font-body">
                  Has used the board daily for 2+ years as his go-to swing tool
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Smylie Kaufman */}
          <RevealOnScroll delay={0.12}>
            <div className="card rounded-2xl overflow-hidden" style={{ borderTop: "3px solid var(--red)" }}>
              <div className="p-8 md:p-10">
                <div className="w-36 h-44 mx-auto mb-6 rounded-xl overflow-hidden border-2 border-sp-red/20">
                  <Image
                    src="/assets/headshots/Smylie_Kaufman_Headshot.png"
                    alt="Smylie Kaufman wearing Perfect Swing Path Board polo"
                    width={144}
                    height={176}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <svg className="w-5 h-5 text-sp-red opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sp-red/70 font-body font-semibold text-xs uppercase tracking-widest">
                    PGA Tour Approved
                  </span>
                </div>
                <span className="text-sp-gold/30 font-serif text-5xl leading-none select-none">
                  &ldquo;
                </span>
                <p className="font-serif italic text-xl md:text-2xl leading-snug mb-2 text-white/85 -mt-2">
                  I bought one to improve my putting &mdash; the putting track
                  is the real deal.
                </p>
                <span className="text-sp-gold/30 font-serif text-5xl leading-none select-none block text-right mb-4">
                  &rdquo;
                </span>
                <h4 className="font-body font-bold text-lg">Smylie Kaufman</h4>
                <p className="text-sp-red text-sm font-medium font-body">
                  PGA Tour Member
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
