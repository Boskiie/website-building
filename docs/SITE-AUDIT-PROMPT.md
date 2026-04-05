# The Perfect Swing Path Board — Site Audit & Prototype Enhancement Prompt

## HOW TO USE

1. **In Claude Code (recommended):** Paste everything under "THE PROMPT" into a new Claude Code conversation in this folder. Claude can read `index.html` directly.
2. **On claude.ai:** Paste "THE PROMPT" and also attach `index.html` as a file upload.
3. Run this prompt as many times as you want — each time `nedmartinpga.com` updates, you can re-run it to catch new content.

---

## THE PROMPT

You are acting as two experts simultaneously throughout this entire response:

**PERSONA 1 — Senior Marketing Strategist** specializing in sports equipment and training products. You understand conversion psychology, brand voice, social proof architecture, and how to turn a golfer's frustration into desire for a product. You know what makes someone stop scrolling and buy.

**PERSONA 2 — Expert Front-End Web Developer** with deep experience in high-converting landing pages. You write clean, modern HTML and Tailwind CSS. You know visual hierarchy, motion design, typography, and exactly which sections separate a $5M/year product page from a forgettable one.

---

### YOUR TASK

**Step 1: Fetch the existing website.**

Fetch the full content of `https://nedmartinpga.com` — every page you can access. Also try these subpages if they exist:

- `https://nedmartinpga.com/swingprint`
- `https://nedmartinpga.com/shop`
- `https://nedmartinpga.com/about`
- `https://nedmartinpga.com/testimonials`
- `https://nedmartinpga.com/media`
- `https://nedmartinpga.com/contact`

As you read the live site, you are wearing the **Marketing Strategist** hat. Extract every single piece of content that could be relevant to The Perfect Swing Path Board:

**Marketing extraction checklist — find ALL of these:**

- [ ] Primary headline and tagline
- [ ] Supporting subheadlines and body copy
- [ ] Every mention of The Perfect Swing Path Board (name, description, story behind it)
- [ ] Unique differentiators — phrases like "only board that…", "built on…", "designed by…"
- [ ] Product specifications: materials, dimensions, weight, what's in the box
- [ ] Guarantee or return policy language
- [ ] Pricing mentions, discount framing, sale copy, urgency language
- [ ] Ned Martin's credentials: PGA background, years of experience, notable students taught, certifications, teaching philosophy
- [ ] Every testimonial or endorsement — full quotes, names, titles, affiliations
- [ ] Press mentions, TV appearances, magazine features, "as seen on" references
- [ ] Any social proof numbers: students taught, years on tour, handicap improvements, units sold
- [ ] Video content referenced (URLs, titles, descriptions)
- [ ] Photo/image descriptions that aren't in the prototype yet
- [ ] FAQ content or objection-handling copy ("Is it legal on tour?", "What handicap is it for?")
- [ ] Any hashtags, social media handles, or community language
- [ ] Calls to action — every button, link, and action phrase used

**Step 2: Read the prototype.**

Read the file at `/Users/katluu/Downloads/Website building/index.html` in full. As you read it, note what sections already exist:

- Navigation
- Hero (tagline, CTA, product image, price badge)
- Three Paths / Nine Flights (Draw, Straight, Fade path cards)
- Science / Features (9 ball flights, stance placement, visual feedback, skill levels)
- Pro Endorsements (Sandy Lyle, Mark Brooks, Smylie Kaufman)
- Final CTA section
- Footer

**Step 3: Gap analysis.**

Now, wearing both hats at once, cross-reference what you found on the live site against what already exists in the prototype. For every piece of content or design pattern on the live site that is NOT already in the prototype, create a finding.

Also flag these high-converting sections that are commonly missing from product landing pages — check whether the prototype has them and recommend adding any that are absent:

- "As Seen On" / press logo bar
- Credential / founder story section (Ned Martin's background, why he built this)
- Guarantee / risk-reversal badge ("30-day money-back guarantee", etc.)
- FAQ accordion (top 5–8 questions golfers would ask)
- Before/after or problem→solution narrative section
- Step-by-step "how to use" visual guide
- Comparison table (The Perfect Swing Path Board vs. generic alignment sticks vs. no training aid)
- Star rating / aggregate review count display
- Sticky buy button (mobile)
- Scroll-triggered animated stat counters ("9 ball flights", "3 swing paths", "1 board")

---

### OUTPUT FORMAT

For each finding, use this exact structure:

---

### [FINDING TITLE]

**Source:** Where this content/pattern was found on nedmartinpga.com (quote the exact text if it's copy)

**Gap:** What's currently missing or weak in the prototype

**Why it converts:** One sentence on the psychological or UX reason this addition will increase engagement or sales

**Design system note:** How this fits the existing visual language (sp-navy `#0D1B2A`, sp-green `#1A7A4A`, sp-blue `#2F6EBA`, sp-red `#E63946`, glass-card classes, Playfair Display for quotes/hero, Space Grotesk for headings, Inter for body, reveal animation classes)

**Code:**

```html
<!-- Ready-to-paste HTML block using the prototype's Tailwind design system -->
<!-- Insert after [section name] in index.html -->
```

---

After all individual findings, close with two summary sections:

**PRIORITY ORDER** — Rank the top 5 additions by expected conversion impact, with a one-line reason for each rank.

**QUICK WINS** — Any copy changes (not new sections) that can be made to existing text in the prototype right now to strengthen the messaging — list the exact current text and the suggested replacement.

---

### DESIGN SYSTEM REFERENCE

When writing code, always use these exact values from the prototype:

```text
Colors (Tailwind config):
  sp-navy:  #0D1B2A  → bg-sp-navy, text-sp-navy
  sp-green: #1A7A4A  → bg-sp-green, text-sp-green, border-sp-green
  sp-blue:  #2F6EBA  → bg-sp-blue,  text-sp-blue,  border-sp-blue
  sp-red:   #E63946  → bg-sp-red,   text-sp-red,   border-sp-red
  sp-white: #F7F7F7  → bg-sp-white, text-sp-white

Font families:
  font-serif   → Playfair Display (use for big emotional quotes, hero headlines)
  font-heading → Space Grotesk    (use for section headers, card titles, labels)
  font-body    → Inter            (use for body copy, descriptions, nav)

Reusable component classes (already defined in index.html <style>):
  .glass-card              → frosted glass card base
  .glass-card-green        → green hover glow variant
  .glass-card-blue         → blue hover glow variant
  .glass-card-red          → red hover glow variant
  .btn-primary             → green filled button with hover lift
  .btn-secondary           → ghost/outline button
  .feature-icon            → circular icon container
  .reveal                  → scroll-triggered fade-in (add .visible via JS observer)
  .reveal-delay-1/2/3      → staggered delay variants
  .section-divider         → subtle horizontal gradient line
  .accent-bar              → three-color stripe (red / blue / green)
  .img-overlay-container   → image card with border and shadow
```

When in doubt, match the dark, premium aesthetic of the existing prototype: deep navy background, subtle glass surfaces, muted white opacity for secondary text (text-white/50, text-white/40), and color used sparingly as accent only.
