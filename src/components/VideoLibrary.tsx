import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";

const videos = [
  {
    src: "https://www.youtube.com/embed/s82KZqn85vw",
    title: "Introduction — Shape Your Shots",
    heading: "Introduction",
    description: "Shape your shots by following the path and club face angles.",
  },
  {
    src: "https://www.youtube.com/embed/_itqHeRqE_s",
    title: "Ball Position & Swing Path",
    heading: "Ball Position & Swing Path",
    description: "Proper stance techniques used by professional golfers.",
  },
  {
    src: "https://www.youtube.com/embed/G-Z0xpolOFc",
    title: "How to Use the Putting Track",
    heading: "Putting Track Guide",
    description: "Line up the putter face alignment and measure your stroke.",
  },
];

export default function VideoLibrary() {
  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <RevealOnScroll className="text-center max-w-3xl mx-auto mb-16">
        <SectionLabel color="var(--blue)" className="mx-auto mb-4">
          See It in Action
        </SectionLabel>
        <h2 className="text-4xl md:text-5xl font-serif font-semibold mb-6 tracking-tight">
          Learn from the creator
        </h2>
        <p className="text-[#94A3B8] text-lg font-body">
          Ned Martin walks you through every feature &mdash; from shot shaping
          to putting. Free video lessons included with your board.
        </p>
      </RevealOnScroll>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {videos.map(({ src, title, heading, description }, i) => (
          <RevealOnScroll key={src} delay={i * 0.12}>
            <div className="card rounded-2xl overflow-hidden h-full" style={{ borderTop: "3px solid var(--blue)" }}>
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  src={src}
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={title}
                />
              </div>
              <div className="p-5">
                <h4 className="font-body font-semibold text-sm text-white">{heading}</h4>
                <p className="text-white/40 text-xs mt-1 font-body">{description}</p>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
