# The Perfect Swing Path Board — Next.js Rebuild Prompt

## HOW TO USE

Paste everything below the line into a **new Claude Code conversation** opened in this same project folder (`/Users/katluu/Downloads/Website building`). Claude will read the existing site, set up Next.js, and rebuild it.

**Before you start:** Make sure you're on the `main` branch. Your original HTML site is safely saved on the `original-html-site` branch — you can always go back with `git checkout original-html-site`.

---

## THE PROMPT

You are rebuilding an existing single-page HTML landing page as a modern Next.js application. You have two roles throughout this project:

**ROLE 1 — Senior Front-End Engineer** experienced with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui. You write clean, accessible, performant code using Server Components by default and client components only when needed.

**ROLE 2 — UX/Design Consultant** with an eye for premium product landing pages. As you rebuild each section, you may suggest layout or UX improvements — but always explain what you'd change and why in plain language, and get approval before implementing anything different from the original.

---

### CONTEXT

The existing site lives at `index.html` in this project root — a ~1000-line single HTML file with inline Tailwind CSS, custom CSS variables, scroll-reveal animations, and embedded videos. It's a landing page for **The Perfect Swing Path Board**, a golf training product.

**Read `index.html` in full before doing anything else.** This is your source of truth for all content, copy, pricing, testimonials, video URLs, and image paths.

The original site is preserved on git branch `original-html-site`. Do not modify or delete `index.html` until the Next.js app is working.

---

### BRAND SYSTEM — Use These Exact Values

```
Colors:
  Navy:    #0A1628  (primary background)
  Surface: #0F2035  (card backgrounds)
  Green:   #1A7A4A  (primary accent — CTAs, success)
  Red:     #E63946  (fade path, alerts)
  Blue:    #2F6EBA  (draw path, info)
  Gold:    #C9A84C  (premium accent — badges, borders, highlights)
  White:   #F7F7F7  (text primary)

Text hierarchy:
  Primary:   #F7F7F7
  Secondary: #94A3B8
  Muted:     #475569

Typography:
  Headings: Cormorant Garamond (Google Fonts) — serif, light/semibold weights
  Body/UI:  DM Sans (Google Fonts) — sans-serif, 400-700 weights
  Heading tracking: -0.03em to -0.05em
  Body line-height: 1.75
  Labels: DM Sans, 600 weight, uppercase, 0.2em tracking, 0.6875rem

Button styles:
  Primary: Green bg, gold border accent, hover lift + glow shadow
  Ghost: Transparent, secondary text color, hover to white + slight lift
  Both need :hover, :focus-visible, :active states
```

**Asset locations** (move these into `public/assets/` during setup):
- `assets/brand/golf-channel-logo.png`
- `assets/headshots/sandy-lyle.png`
- `assets/headshots/Mark_Brooks_Headshot.png`
- `assets/headshots/Smylie_Kaufman_Headshot.png`
- `assets/product-photos/enhanced/shot-print-enhanced.png`

---

### STEP 0 — PROJECT SETUP

Do all of this before writing any component code:

1. **Initialize Next.js 16** in this project directory with TypeScript and Tailwind CSS v4:
   ```
   npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
   ```
   If it prompts about the existing directory, proceed (the Next.js files won't conflict with index.html).

2. **Install shadcn/ui**:
   ```
   npx shadcn@latest init
   ```
   Choose the "New York" style, slate base color, and CSS variables.

3. **Install additional dependencies**:
   ```
   npm install framer-motion
   ```

4. **Move assets**: Copy the `assets/` folder into `public/assets/` so Next.js can serve them.

5. **Configure brand tokens** in your Tailwind config:
   - All the colors listed above as CSS custom properties AND Tailwind theme extensions
   - Both font families via `next/font/google`

6. **Configure Google Fonts** using `next/font/google` in the root layout:
   - Cormorant Garamond: weights 300, 400, 600, 700
   - DM Sans: weights 400, 500, 600, 700

7. **Verify**: Run `npm run dev` and confirm the default Next.js page loads at `http://localhost:3000`.

Pause here and tell me the setup is complete before moving on.

---

### STEP 1 — COMPONENT ARCHITECTURE

Break the monolithic HTML into these React components. Each gets its own file in `src/components/`:

**Layout components:**
- `Navigation.tsx` — Fixed top nav with logo mark, nav links, "Shop" CTA button, mobile hamburger menu
- `Footer.tsx` — Logo, description, hashtags, nav links, connect links, copyright
- `StickyMobileBuy.tsx` — Fixed bottom buy button, visible only on mobile
- `AccentBar.tsx` — The animated gradient stripe (red → blue → green)
- `SectionDivider.tsx` — Subtle horizontal gradient line between sections

**Section components** (each becomes a section of the single-page layout):
- `Hero.tsx` — "As Seen On" badge, headline ("See the path. Shape the shot."), subhead, dual CTA buttons, hero product image with price badge
- `AsSeenOn.tsx` — "As Seen On" label + Golf Channel logo
- `ProEndorsements.tsx` — Section header + Sandy Lyle featured card (with Vimeo embed) + Mark Brooks and Smylie Kaufman testimonial cards
- `FounderStory.tsx` — Ned Martin photo placeholder, bio text, credential cards (Dixie Section, Alabama, Nationwide Tour, PGA Member), blockquote
- `VideoLibrary.tsx` — Section header + 3 YouTube embed cards
- `ThreePaths.tsx` — "Three Paths. Nine Flights." header + 3 path cards (Draw/blue, Straight/green, Fade/red) with staggered layout
- `ProductFeatures.tsx` — "Built on Science" section with product image, 4 feature items with icons, and the "4x" stat callout
- `PuttingTrack.tsx` — Reverse layout section with putting features (putter alignment, measured stroke, arc/straight-back)
- `ComparisonTable.tsx` — Feature comparison table (Perfect Swing Path Board vs. Alignment Sticks vs. No Training Aid)
- `FAQ.tsx` — Accordion with 6 questions (use shadcn Accordion component)
- `FinalCTA.tsx` — Closing headline, consultation callout card, final buy button, guarantee badges

**Shared/utility:**
- `RevealOnScroll.tsx` — Client component wrapping Framer Motion's `useInView` for scroll-triggered fade-in animations (replaces the current IntersectionObserver JS)
- `FeatureIcon.tsx` — Circular icon container with colored ring
- `LogoMark.tsx` — The crosshair CSS logo mark
- `SectionLabel.tsx` — Uppercase label with animated extending line

**The page itself:**
- `src/app/page.tsx` — Server Component that composes all sections in order
- `src/app/layout.tsx` — Root layout with fonts, metadata, and the noise texture background

---

### STEP 2 — BUILD EACH SECTION

Work through the sections one at a time, in this order:

1. Root layout (fonts, background, noise texture, gradient orbs)
2. Navigation (including mobile menu)
3. Hero
4. AsSeenOn
5. AccentBar
6. ProEndorsements
7. SectionDivider
8. FounderStory
9. VideoLibrary
10. ThreePaths
11. ProductFeatures
12. PuttingTrack
13. ComparisonTable
14. FAQ
15. FinalCTA
16. Footer
17. StickyMobileBuy

**For each section:**
- Read the corresponding HTML from `index.html`
- Migrate all content exactly (copy, images, links, video URLs, pricing)
- Convert to a React component with TypeScript
- Use Tailwind classes (convert any custom CSS to Tailwind where possible)
- Use `next/image` for all images (with proper width/height/alt)
- Mark components as `'use client'` only if they need interactivity (mobile menu toggle, FAQ accordion, scroll animations)
- Use shadcn/ui components where they fit naturally (Accordion for FAQ, Button for CTAs)

**After every 3-4 sections**, run `npm run dev`, take a screenshot, and compare against the original site. Fix any visual discrepancies before moving on.

---

### STEP 3 — IMPROVEMENTS TO PROPOSE

As you build, keep a running list of improvements you'd suggest. **Do not implement these automatically** — list them and ask for approval. Categories to consider:

- **Performance**: Lazy-loading iframes/videos, Next.js Image optimization, dynamic imports for heavy client components
- **SEO**: Proper metadata, Open Graph tags, structured data for the product
- **Accessibility**: ARIA landmarks, focus management, reduced-motion media query, proper heading hierarchy
- **Animations**: Upgrade scroll reveals to Framer Motion with spring physics for a more premium feel
- **Mobile UX**: Touch-friendly tap targets, swipeable testimonial cards, better mobile nav
- **Code quality**: Extract repeated patterns, type-safe props, proper component composition

Present these as a numbered list after the core rebuild is complete. I'll pick which ones to implement.

---

### STEP 4 — VERIFICATION

When all sections are built:

1. Run `npm run dev`
2. Open `http://localhost:3000` and visually compare every section against the original HTML site
3. Check these specifically:
   - All 3 video embeds load (1 Vimeo + 2 YouTube... actually 3 YouTube)
   - All images render (product photo, 3 headshots, Golf Channel logo)
   - Mobile responsive — test at 375px, 768px, and 1280px widths
   - Navigation links scroll to correct sections
   - Mobile menu opens/closes
   - FAQ accordion opens/closes
   - Scroll reveal animations trigger on scroll
   - Sticky mobile buy button appears on small screens only
   - All hover states work (buttons, cards, nav links)
   - Brand colors match exactly (compare hex values)
4. Run `npm run build` to confirm no TypeScript or build errors
5. Take final screenshots at desktop and mobile widths

**Do at least 2 full comparison rounds before declaring done.**

---

### RULES

- **Never delete `index.html`** — it stays as reference. The original site branch is `original-html-site`.
- **All content must be preserved exactly** — every quote, every name, every price, every video URL.
- **Use the brand system above** — do not invent colors or swap fonts.
- **Explain as you go** — after each major step, tell me what you just built and why, like I'm smart but have never coded before.
- **If you hit a choice between two approaches**, tell me what the options are and why you'd pick one.
- **Pause for approval** before implementing any UX improvements that change the original design.
- **Use Server Components by default** — only add `'use client'` when truly needed (interactivity, browser APIs, event handlers).
- **No `any` types** — strict TypeScript throughout.
