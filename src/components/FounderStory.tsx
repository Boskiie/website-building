import SectionLabel from "./SectionLabel";
import RevealOnScroll from "./RevealOnScroll";

export default function FounderStory() {
  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
        {/* Ned Martin photo placeholder */}
        <RevealOnScroll className="flex-1 w-full max-w-md lg:-ml-8">
          <div className="relative p-2 rounded-2xl bg-white/5 border border-white/[0.08]">
            <div className="w-full aspect-[3/4] bg-white/5 rounded-xl flex items-center justify-center">
              <span className="text-white/20 font-body text-sm">Ned Martin Photo</span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Bio & credentials */}
        <div className="flex-1 max-w-xl lg:pl-8">
          <RevealOnScroll>
            <SectionLabel color="var(--green)" className="mb-4">
              Meet the Creator
            </SectionLabel>
          </RevealOnScroll>
          <RevealOnScroll delay={0.1}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold mb-6 tracking-tight">
              Built by a PGA pro, not a factory
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <p className="text-[#94A3B8] mb-8 leading-relaxed font-body">
              Samuel Ned Martin isn&apos;t a product designer &mdash; he&apos;s
              a PGA Teaching Professional who spent decades on the lesson tee
              watching golfers struggle with the same problems. The Perfect Swing
              Path Board was born from that experience: a tool that lets every
              golfer see what he sees.
            </p>
          </RevealOnScroll>

          {/* Credential cards */}
          <RevealOnScroll delay={0.2}>
            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { title: "Dixie Section", sub: "Player of the Year", color: "text-sp-green" },
                { title: "2× Alabama", sub: "Player of the Year", color: "text-sp-blue" },
                { title: "Nationwide Tour", sub: "Conditional Card Holder", color: "text-sp-red" },
                { title: "PGA Member", sub: "Teaching Professional", color: "text-white" },
              ].map(({ title, sub, color }) => (
                <div
                  key={title}
                  className="card rounded-xl p-4 pl-5 flex-1 min-w-[140px]"
                  style={{ borderLeft: "3px solid var(--gold)" }}
                >
                  <p className={`${color} font-serif font-semibold text-lg`}>{title}</p>
                  <p className="text-white/40 text-xs mt-1 font-body">{sub}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* Blockquote */}
          <RevealOnScroll delay={0.25}>
            <blockquote className="border-l-2 border-sp-green/40 pl-6 relative">
              <span className="absolute -top-4 -left-2 text-sp-gold/30 font-serif text-6xl leading-none select-none">
                &ldquo;
              </span>
              <p className="font-serif italic text-xl text-white/80 leading-relaxed">
                It is about loving your students. It is about helping others
                love the game and teaching.
              </p>
              <span className="text-sp-gold/30 font-serif text-6xl leading-none select-none mt-2 block text-right">
                &rdquo;
              </span>
              <cite className="text-[#475569] text-sm mt-3 block not-italic font-body">
                &mdash; Ned Martin, PGA
              </cite>
            </blockquote>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
