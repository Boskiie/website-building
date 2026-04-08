import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";

const rows = [
  "9 ball flights mapped",
  "3 swing path arcs",
  "Face angle reference",
  "Ball position guides",
  "Putting track",
  "Based on Trackman data",
  "Free PGA pro consultation",
];

const alignmentSticks = ["✗", "✗", "✗", "Partial", "✗", "✗", "✗"];

export default function ComparisonTable() {
  return (
    <section className="py-24 md:py-32 px-6 max-w-4xl mx-auto">
      <RevealOnScroll className="text-center mb-16">
        <SectionLabel color="var(--green)" className="mx-auto mb-4">
          Why The Perfect Swing Path Board?
        </SectionLabel>
        <h2 className="text-4xl md:text-5xl font-serif font-semibold tracking-tight">
          Not all training aids are created equal
        </h2>
      </RevealOnScroll>

      <RevealOnScroll>
        <div className="card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-5 font-body font-semibold text-white/60 text-xs uppercase tracking-wider">
                    Feature
                  </th>
                  <th className="p-5 font-body font-bold text-sp-green text-center relative">
                    <span className="absolute top-0 left-4 right-4 h-[3px] bg-sp-gold rounded-full" />
                    Perfect Swing Path Board
                  </th>
                  <th className="p-5 font-body font-semibold text-white/40 text-center">
                    Alignment Sticks
                  </th>
                  <th className="p-5 font-body font-semibold text-white/40 text-center">
                    No Training Aid
                  </th>
                </tr>
              </thead>
              <tbody className="text-white/60">
                {rows.map((row, i) => (
                  <tr key={row} className="border-b border-white/5 even:bg-white/[0.02] last:border-b-0">
                    <td className="p-5">{row}</td>
                    <td className="p-5 text-center text-sp-gold font-bold">✓</td>
                    <td className={`p-5 text-center ${alignmentSticks[i] === "Partial" ? "text-white/30" : "text-sp-red/50"}`}>
                      {alignmentSticks[i]}
                    </td>
                    <td className="p-5 text-center text-sp-red/50">✗</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
