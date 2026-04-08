import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";
import FeatureIcon from "./FeatureIcon";

const features = [
  {
    ringColor: undefined,
    icon: (
      <svg className="w-5 h-5 text-sp-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    heading: "9 Ball Flights Mapped",
    body: "Three swing paths × three face angles = nine possible ball flights. The board shows them all.",
  },
  {
    ringColor: "var(--blue)",
    icon: (
      <svg className="w-5 h-5 text-sp-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
      </svg>
    ),
    heading: "Stance & Ball Placement",
    body: "Built-in foot position guides and ball placement markers for every club in your bag.",
  },
  {
    ringColor: "var(--red)",
    icon: (
      <svg className="w-5 h-5 text-sp-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    heading: "Instant Visual Feedback",
    body: "Color-coded arcs give you immediate visual confirmation of your swing path — no tech required.",
  },
  {
    ringColor: "rgba(255,255,255,0.3)",
    icon: (
      <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
      </svg>
    ),
    heading: "For Every Skill Level",
    body: "From beginners learning their first draw to pros fine-tuning shot shape — one board serves all.",
  },
];

export default function ProductFeatures() {
  return (
    <section id="science" className="py-24 md:py-32 px-6 max-w-7xl mx-auto dot-grid relative">
      <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
        {/* Product image */}
        <RevealOnScroll className="flex-1 w-full max-w-xl">
          <div className="relative border border-sp-gold/15 rounded-2xl overflow-hidden">
            <Image
              src="/assets/product-photos/enhanced/shot-print-enhanced.png"
              alt="The Perfect Swing Path Board detail showing swing path arcs and stance positions"
              width={800}
              height={600}
              className="w-full h-auto object-contain bg-white"
            />
          </div>
        </RevealOnScroll>

        {/* Feature list */}
        <div className="flex-1 max-w-xl">
          <RevealOnScroll>
            <SectionLabel color="var(--gold)" className="mb-4">
              Built on Science
            </SectionLabel>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="text-3xl md:text-4xl font-serif font-light mt-4 mb-6 text-sp-white">
              The only board built on Trackman ball flight laws &mdash; face
              angle is 4&times; more important than path
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <p className="mb-10 text-[#94A3B8]">
              Every arc, every alignment marker, and every stance position on
              The Perfect Swing Path Board is derived from the nine ball flight
              laws used by the world&apos;s top instructors and
              Trackman-certified coaches.
            </p>
          </RevealOnScroll>

          <div className="space-y-6">
            {features.map(({ ringColor, icon, heading, body }, i) => (
              <RevealOnScroll key={heading} delay={0.2 + i * 0.08}>
                <div className="flex gap-4 items-start">
                  <FeatureIcon ringColor={ringColor} className="mt-1">
                    {icon}
                  </FeatureIcon>
                  <div>
                    <h4 className="font-body font-semibold text-lg mb-1 text-sp-white">
                      {heading}
                    </h4>
                    <p className="text-sm text-[#94A3B8]">{body}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          {/* 4× stat callout */}
          <RevealOnScroll delay={0.4}>
            <div
              className="mt-12 flex items-center gap-6 py-8"
              style={{ borderTop: "1px solid rgba(201,168,76,0.15)", borderBottom: "1px solid rgba(201,168,76,0.15)" }}
            >
              <span className="font-serif font-light text-7xl text-sp-gold leading-none">
                4&times;
              </span>
              <div>
                <p className="font-body font-semibold text-lg text-sp-white">
                  Face angle matters more than path
                </p>
                <p className="text-sm mt-1 text-[#94A3B8]">
                  Trackman data proves face angle is four times more influential
                  on ball direction than swing path &mdash; that&apos;s why the
                  board marks both.
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
