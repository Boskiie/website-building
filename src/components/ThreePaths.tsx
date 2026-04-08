import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";

const paths = [
  {
    cardClass: "card-blue stagger-1",
    borderColor: "#2F6EBA",
    iconBg: "bg-sp-blue/10",
    iconShadow: "shadow-[0_0_20px_rgba(47,110,186,0.15)]",
    tagColor: "text-sp-blue border-sp-blue/30",
    icon: (
      <svg className="w-6 h-6 text-sp-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    heading: "Draw Path",
    body: "The inside-out swing path. Follow the blue arc to shape a powerful draw or diagnose a hook. Three flights: pull, draw, push-draw.",
    tags: ["Pull", "Draw", "Push-Draw"],
  },
  {
    cardClass: "card-green stagger-2",
    borderColor: "#1A7A4A",
    iconBg: "bg-sp-green/10",
    iconShadow: "shadow-[0_0_20px_rgba(26,122,74,0.15)]",
    tagColor: "text-sp-green border-sp-green/30",
    icon: (
      <svg className="w-6 h-6 text-sp-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path d="M5 10l7-7m0 0l7 7m-7-7v18" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    heading: "Straight Path",
    body: "The neutral swing path. Follow the green arc to groove a straight flight and pure contact. Three flights: pull-straight, straight, push-straight.",
    tags: ["Pull", "Straight", "Push"],
  },
  {
    cardClass: "card-red stagger-3",
    borderColor: "#E63946",
    iconBg: "bg-sp-red/10",
    iconShadow: "shadow-[0_0_20px_rgba(230,57,70,0.15)]",
    tagColor: "text-sp-red border-sp-red/30",
    icon: (
      <svg className="w-6 h-6 text-sp-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    heading: "Fade Path",
    body: "The outside-in swing path. Follow the red arc to hit a controlled fade or fix a slice. Three flights: pull-fade, fade, push-fade.",
    tags: ["Pull-Fade", "Fade", "Push"],
  },
];

export default function ThreePaths() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <RevealOnScroll className="text-center max-w-3xl mx-auto mb-20">
        <SectionLabel color="var(--gold)" className="mx-auto mb-4">
          Three Paths. Nine Flights.
        </SectionLabel>
        <h2 className="text-4xl md:text-6xl font-serif font-light mt-4 mb-6 text-sp-white">
          Master every ball flight
        </h2>
        <p className="text-lg text-[#94A3B8]">
          The Perfect Swing Path Board maps the three fundamental swing paths
          &mdash; each producing three distinct ball flights. Step on, align,
          and see exactly where your club should travel.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {paths.map(({ cardClass, borderColor, iconBg, iconShadow, icon, heading, body, tags, tagColor }, i) => (
          <RevealOnScroll key={heading} delay={i * 0.12}>
            <div
              className={`card ${cardClass} p-8 rounded-2xl h-full`}
              style={{ borderTop: `4px solid ${borderColor}` }}
            >
              <div className={`w-12 h-12 rounded-full ${iconBg} flex items-center justify-center mb-6 ${iconShadow}`}>
                {icon}
              </div>
              <h3 className="text-2xl font-serif font-semibold mb-3 text-sp-white">
                {heading}
              </h3>
              <p className="text-sm mb-4 text-[#94A3B8]">{body}</p>
              <div className="flex gap-2 mt-6 flex-wrap">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-[11px] font-semibold ${tagColor} border px-2.5 py-1 rounded-full`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
