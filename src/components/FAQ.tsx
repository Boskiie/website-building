"use client";

import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What skill level is the board for?",
    a: "Every level. Beginners use the stance guides and ball position markers to build fundamentals. Intermediate players learn to shape draws and fades. Tour pros like Sandy Lyle and Smylie Kaufman use it daily to stay sharp. One board grows with your game.",
  },
  {
    q: "How is this different from alignment sticks?",
    a: "Alignment sticks show you one line. The Perfect Swing Path Board maps all three swing paths, nine ball flights, correct stance width, ball position for every club, face angle references, and a full putting track — all on one board backed by Trackman ball flight laws.",
  },
  {
    q: "Can I use it for putting too?",
    a: "Yes — the board includes a dedicated putting track with putter face alignment, a red arc for stroke path, and inch markings for backstroke and follow-through length. PGA Tour member Smylie Kaufman uses it specifically for putting practice.",
  },
  {
    q: 'What does "based on Trackman ball flight laws" mean?',
    a: "Trackman's launch monitors proved that ball flight is determined by two factors: club path and face angle. Three paths times three face angles equals nine possible ball flights. Every arc and angle on The Perfect Swing Path Board is mapped directly to these laws — the same science used by the world's top coaches.",
  },
  {
    q: "What's in the box?",
    a: "You receive The Perfect Swing Path Board plus a free personal phone consultation with creator Ned Martin (PGA Teaching Professional) to walk you through setup and answer any questions about your swing.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes — international shipping is available. Select the international shipping option at checkout.",
  },
];

export default function FAQ() {
  return (
    <section className="py-24 md:py-32 px-6 max-w-3xl mx-auto">
      <RevealOnScroll className="text-center mb-16">
        <SectionLabel color="var(--green)" className="mx-auto mb-4">
          Questions?
        </SectionLabel>
        <h2 className="text-4xl md:text-5xl font-serif font-semibold tracking-tight">
          Frequently asked
        </h2>
      </RevealOnScroll>

      <Accordion defaultValue={[]} className="space-y-4">
        {faqs.map(({ q, a }, i) => (
          <RevealOnScroll key={q} delay={i * 0.06}>
            <AccordionItem
              value={`faq-${i}`}
              className="card rounded-2xl overflow-hidden data-open:border-l-sp-gold px-0"
              style={{ borderLeft: "3px solid transparent" }}
            >
              <AccordionTrigger className="flex items-center justify-between cursor-pointer px-6 py-6 font-body font-semibold text-lg text-white hover:no-underline">
                {q}
              </AccordionTrigger>
              <AccordionContent className="px-6 pb-6 text-[#94A3B8] text-sm leading-relaxed font-body">
                {a}
              </AccordionContent>
            </AccordionItem>
          </RevealOnScroll>
        ))}
      </Accordion>
    </section>
  );
}
