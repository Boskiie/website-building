import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";
import FeatureIcon from "./FeatureIcon";

const features = [
  {
    icon: (
      <svg className="w-5 h-5 text-sp-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    heading: "Putter Face Alignment",
    body: "Square your putter face at address using the built-in alignment guide — no guesswork.",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-sp-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    heading: "Measured Stroke Length",
    body: "Inch markings for backstroke and follow-through so you can build a repeatable, distance-controlled stroke.",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-sp-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9.563C9 9.252 9.252 9 9.563 9h4.874c.311 0 .563.252.563.563v4.874c0 .311-.252.563-.563.563H9.564A.562.562 0 019 14.437V9.564z" />
      </svg>
    ),
    heading: "Arc or Straight-Back",
    body: "The red arc supports both putting methods — find the stroke that matches your game.",
  },
];

export default function PuttingTrack() {
  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-20">
        {/* Putting track image placeholder */}
        <RevealOnScroll className="flex-1 w-full max-w-xl">
          <div className="relative p-2 rounded-2xl bg-white/5 border border-white/[0.08]">
            <div className="w-full aspect-video bg-white/5 rounded-xl flex items-center justify-center">
              <span className="text-white/20 font-body text-sm">Putting Track Photo</span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Putting copy */}
        <div className="flex-1 max-w-xl">
          <RevealOnScroll>
            <SectionLabel color="var(--red)" className="mb-4">
              Two Tools in One
            </SectionLabel>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold mb-6 tracking-tight">
              Dial in your putting &mdash; same board
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <p className="text-[#94A3B8] mb-8 leading-relaxed font-body">
              Flip The Perfect Swing Path Board over and you have a precision
              putting track. Line up the Putter Face Alignment, follow the red
              arc, and measure your backstroke and follow-through in inches. One
              board. Full swing and putting.
            </p>
          </RevealOnScroll>

          <div className="space-y-5">
            {features.map(({ icon, heading, body }, i) => (
              <RevealOnScroll key={heading} delay={0.2 + i * 0.1}>
                <div className="flex gap-4 items-start">
                  <FeatureIcon ringColor="var(--red)" className="mt-1">
                    {icon}
                  </FeatureIcon>
                  <div>
                    <h4 className="font-body font-semibold text-lg mb-1 text-white">
                      {heading}
                    </h4>
                    <p className="text-white/45 text-sm font-body">{body}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
