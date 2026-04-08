import RevealOnScroll from "./RevealOnScroll";
import FeatureIcon from "./FeatureIcon";

export default function FinalCTA() {
  return (
    <section className="py-24 md:py-32 px-6 relative overflow-hidden">
      {/* Radial green glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(26,122,74,0.12) 0%, transparent 70%)" }}
      />

      <div className="max-w-3xl mx-auto text-center relative">
        <RevealOnScroll>
          <h2 className="font-serif font-light text-4xl md:text-5xl lg:text-6xl mb-6 leading-[1.05] tracking-tight">
            Ready to take control of your ball flight?
          </h2>
          <p className="text-[#94A3B8] text-lg mb-10 max-w-xl mx-auto font-body">
            Your swing&apos;s roadmap, right at your feet. Free personal
            consultation with PGA pro Ned Martin included with every board.
          </p>

          {/* Consultation card */}
          <div
            className="card rounded-2xl p-6 max-w-md mx-auto mb-10 text-left"
            style={{ borderLeft: "3px solid var(--gold)" }}
          >
            <div className="flex items-start gap-4">
              <FeatureIcon ringColor="var(--gold)">
                <svg className="w-5 h-5 text-sp-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </FeatureIcon>
              <div>
                <span className="text-sp-gold font-body font-bold text-xs uppercase tracking-widest">
                  Free with every board
                </span>
                <p className="text-white/80 font-body font-semibold text-lg mt-1">
                  Personal consultation with Ned Martin, PGA
                </p>
                <p className="text-white/40 text-sm mt-1 font-body">
                  A one-on-one phone session to walk you through setup and
                  answer any questions about your swing.
                </p>
              </div>
            </div>
          </div>

          <a
            href="#"
            className="btn-primary inline-flex items-center gap-2 px-10 py-5 rounded-full text-lg font-semibold tracking-wide font-body"
          >
            Get Your Board &mdash;{" "}
            <s className="text-white/50 font-normal">$69.99</s> $49.99
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>

          {/* Guarantee badge */}
          <div className="flex items-center justify-center gap-2 mt-6 text-white/40 text-sm font-body">
            <svg className="w-5 h-5 text-sp-green/60" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            <span>
              Satisfaction Guaranteed &bull; Free Shipping &bull; PGA Pro Support
            </span>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
