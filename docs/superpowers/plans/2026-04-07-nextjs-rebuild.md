# Next.js Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the existing single-page HTML landing page for The Perfect Swing Path Board as a modern Next.js 16 application with full TypeScript, Tailwind CSS v4, shadcn/ui, and Framer Motion scroll animations — preserving all content exactly.

**Architecture:** 25 React components broken out of a 1004-line monolithic `index.html`. Server Components by default; 4 Client Components for interactive elements (Navigation, FAQ, RevealOnScroll, StickyMobileBuy). Brand tokens defined as CSS custom properties in `globals.css` via Tailwind v4's `@theme` block.

**Tech Stack:** Next.js 16, TypeScript (strict), Tailwind CSS v4, shadcn/ui (New York style), Framer Motion, next/font/google

---

## File Map

```
src/
  app/
    layout.tsx            ← Root layout: fonts, metadata, noise + orb backgrounds
    page.tsx              ← Home page: composes all 17 section components
    globals.css           ← Tailwind v4 @theme block, brand tokens, global styles

  components/
    # Shared utilities
    LogoMark.tsx          ← Gold crosshair CSS logo (nav + footer)
    SectionLabel.tsx      ← Uppercase label + animated gold line (CLIENT: uses useInView)
    FeatureIcon.tsx       ← 52px circle with colored ring (features + putting + CTA)
    AccentBar.tsx         ← Animated red→blue→green stripe (used twice on page)
    SectionDivider.tsx    ← Subtle gold/green gradient horizontal rule
    RevealOnScroll.tsx    ← Framer Motion fade-in+rise wrapper (CLIENT)

    # Layout chrome
    Navigation.tsx        ← Fixed top nav + mobile hamburger menu (CLIENT)
    Footer.tsx            ← Logo, bio, hashtags, nav grid, copyright
    StickyMobileBuy.tsx   ← Fixed bottom CTA, mobile only (CLIENT)

    # Page sections (in render order)
    Hero.tsx              ← Gold badge, h1, subhead, dual CTAs, product image + price badge
    AsSeenOn.tsx          ← "As Seen On" + Golf Channel logo
    ProEndorsements.tsx   ← Sandy Lyle Vimeo + Mark Brooks + Smylie Kaufman cards
    FounderStory.tsx      ← Ned Martin placeholder, bio, 4 credential cards, blockquote
    VideoLibrary.tsx      ← 3 YouTube embed cards (Introduction, Ball Position, Putting)
    ThreePaths.tsx        ← Draw (blue) / Straight (green) / Fade (red) staggered cards
    ProductFeatures.tsx   ← Product image + 4 features + 4× stat callout
    PuttingTrack.tsx      ← Row-reverse layout + 3 putting features
    ComparisonTable.tsx   ← 3-column × 7-row feature comparison
    FAQ.tsx               ← shadcn Accordion, 6 questions (CLIENT)
    FinalCTA.tsx          ← Headline, consultation card, buy button, guarantee

public/
  assets/
    brand/golf-channel-logo.png
    headshots/sandy-lyle.png
    headshots/Mark_Brooks_Headshot.png
    headshots/Smylie_Kaufman_Headshot.png
    product-photos/enhanced/shot-print-enhanced.png
```

---

## Task 0: Project Setup

**Files:**
- Initialize: `package.json`, `tsconfig.json`, `next.config.ts`, `src/app/`, `tailwind.config.ts` (Tailwind v4 doesn't use this file; config lives in CSS)
- Copy: `assets/` → `public/assets/`

- [ ] **Step 1: Initialize Next.js 16**

Run in the project root (`/Users/katluu/Downloads/Website building`):
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```
When prompted about the existing directory, answer **Yes** to proceed. When asked about Tailwind CSS, confirm. When asked about `src/` directory, confirm. When asked about App Router, confirm.

Expected: `src/app/`, `src/components/` (if created), `next.config.ts`, `tsconfig.json`, `tailwind.config.ts` or updated `package.json`.

- [ ] **Step 2: Install shadcn/ui**

```bash
npx shadcn@latest init
```
Choose: **New York** style, **slate** base color, **yes** to CSS variables.

Expected: `components.json`, `src/components/ui/` directory created.

- [ ] **Step 3: Add the shadcn Accordion component**

```bash
npx shadcn@latest add accordion
```

Expected: `src/components/ui/accordion.tsx` created.

- [ ] **Step 4: Install Framer Motion**

```bash
npm install framer-motion
```

- [ ] **Step 5: Copy assets into public/**

```bash
cp -r assets public/
```

Verify:
```bash
ls public/assets/brand/
ls public/assets/headshots/
ls public/assets/product-photos/enhanced/
```
Expected: `golf-channel-logo.png`, 3 headshots, `shot-print-enhanced.png`.

- [ ] **Step 6: Add .superpowers/ to .gitignore**

Open `.gitignore` and add:
```
.superpowers/
```

- [ ] **Step 7: Verify dev server starts**

```bash
npm run dev
```
Open `http://localhost:3000`. Expected: Default Next.js welcome page loads without errors.

- [ ] **Step 8: Commit setup**

```bash
git add -A
git commit -m "chore: initialize Next.js 16 with TypeScript, Tailwind v4, shadcn/ui, Framer Motion"
```

---

## Task 1: Global Styles and Brand Tokens

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

The brand colors and fonts need to be defined once in `globals.css` using Tailwind v4's `@theme` block. This replaces the old `tailwind.config` object AND the `:root` CSS variables from `index.html`.

- [ ] **Step 1: Replace globals.css with brand tokens**

Open `src/app/globals.css` and replace all contents with:

```css
@import "tailwindcss";

@theme {
  /* Brand colors — available as Tailwind utilities: bg-sp-navy, text-sp-green, etc. */
  --color-sp-navy: #0A1628;
  --color-sp-surface: #0F2035;
  --color-sp-green: #1A7A4A;
  --color-sp-green-glow: #22C55E;
  --color-sp-red: #E63946;
  --color-sp-blue: #2F6EBA;
  --color-sp-white: #F7F7F7;
  --color-sp-gold: #C9A84C;

  /* Font families — available as font-serif and font-body */
  --font-serif: var(--font-cormorant), Georgia, serif;
  --font-body: var(--font-dm-sans), sans-serif;
}

/* CSS custom properties for use in inline styles and custom CSS */
:root {
  --navy: #0A1628;
  --surface: #0F2035;
  --green: #1A7A4A;
  --green-glow: #22C55E;
  --red: #E63946;
  --blue: #2F6EBA;
  --white: #F7F7F7;
  --gold: #C9A84C;
  --text-primary: #F7F7F7;
  --text-secondary: #94A3B8;
  --text-muted: #475569;
  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);
}

/* Base typography */
body {
  background-color: var(--navy);
  color: var(--text-primary);
}
h1 { letter-spacing: -0.05em; }
h2 { letter-spacing: -0.03em; }
p, li { line-height: 1.75; color: var(--text-secondary); }

/* Noise texture overlay */
.bg-noise::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
  opacity: 0.04;
  pointer-events: none;
  z-index: 50;
  mix-blend-mode: overlay;
}

/* Accent bar animation */
@keyframes accent-shift {
  0% { background-position: 0% 50%; }
  100% { background-position: 300% 50%; }
}

/* Gradient orbs */
.orb-1 {
  background: conic-gradient(from 180deg, #1A7A4A, transparent 60%);
  top: -10%; left: -5%; width: 50vw; height: 50vw;
}
.orb-2 {
  background: conic-gradient(from 90deg, #2F6EBA, transparent 50%);
  bottom: 20%; right: -10%; width: 55vw; height: 55vw; opacity: 0.1;
}
.orb-3 {
  background: conic-gradient(from 270deg, #E63946, transparent 40%);
  top: 45%; left: 20%; width: 35vw; height: 35vw; opacity: 0.07;
}

/* Card base — used across all sections */
.card {
  background: var(--surface);
  border: 1px solid rgba(255,255,255,0.06);
  border-top-color: rgba(255,255,255,0.08);
  box-shadow: 0 8px 32px rgba(0,0,0,0.3);
  transition: border-color 0.5s var(--ease-out-expo), transform 0.5s var(--ease-out-expo), box-shadow 0.5s ease;
}
.card:hover {
  border-color: rgba(255,255,255,0.12);
  transform: translateY(-4px);
  box-shadow: 0 16px 48px rgba(0,0,0,0.4);
}
.card-green:hover { border-color: rgba(26,122,74,0.35); box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 40px rgba(26,122,74,0.1); }
.card-blue:hover  { border-color: rgba(47,110,186,0.35); box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 40px rgba(47,110,186,0.1); }
.card-red:hover   { border-color: rgba(230,57,70,0.35);  box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 40px rgba(230,57,70,0.1); }

/* Buttons */
.btn-primary {
  background-color: var(--green);
  color: var(--white);
  border: 1px solid rgba(201,168,76,0.3);
  transition: transform 0.5s var(--ease-out-expo), box-shadow 0.4s ease;
  box-shadow: 0 4px 20px rgba(26,122,74,0.25);
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(26,122,74,0.4), inset 0 0 20px rgba(255,255,255,0.05); }
.btn-primary:focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; }
.btn-primary:active { transform: translateY(1px); }

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  transition: color 0.3s ease, transform 0.5s var(--ease-out-expo);
}
.btn-ghost:hover { color: var(--white); transform: translateY(-1px); }
.btn-ghost:focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; }

/* Nav link underline */
.nav-link { position: relative; }
.nav-link::after {
  content: '';
  position: absolute; bottom: -4px; left: 0; right: 0; height: 1px;
  background: var(--green); transform: scaleX(0); transform-origin: right;
  transition: transform 0.4s var(--ease-out-expo);
}
.nav-link:hover::after { transform: scaleX(1); transform-origin: left; }

/* Feature icon with colored ring */
.feature-icon {
  --ring-color: var(--gold);
  width: 52px; height: 52px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  border: 1px solid color-mix(in srgb, var(--ring-color) 25%, transparent);
  background: color-mix(in srgb, var(--ring-color) 4%, transparent);
}

/* Dot grid for ProductFeatures */
.dot-grid {
  background-image: radial-gradient(rgba(201,168,76,0.08) 1px, transparent 1px);
  background-size: 24px 24px;
}

/* Staggered Three Paths cards */
@media (min-width: 768px) {
  .stagger-1 { margin-top: 0; }
  .stagger-2 { margin-top: 40px; }
  .stagger-3 { margin-top: 80px; }
}

/* Mobile footer padding for sticky CTA */
@media (max-width: 767px) {
  footer { padding-bottom: 5rem; }
}
```

- [ ] **Step 2: Update layout.tsx with fonts and background**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Perfect Swing Path Board | See the Path. Shape the Shot.",
  description:
    "Master draw, fade, and straight shots with the only training board built on Trackman's nine ball flight laws — designed by PGA Teaching Professional Ned Martin.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${dmSans.variable} bg-sp-navy font-body text-sp-white antialiased overflow-x-hidden min-h-screen bg-noise relative`}
      >
        {/* Gradient orbs — painterly atmospheric background */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          <div className="gradient-orb orb-1 absolute rounded-full blur-[140px] opacity-15" />
          <div className="gradient-orb orb-2 absolute rounded-full blur-[140px]" />
          <div className="gradient-orb orb-3 absolute rounded-full blur-[140px]" />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify in browser**

```bash
npm run dev
```
Open `http://localhost:3000`. Expected: Dark navy background, DM Sans font, gradient orbs visible (subtle green/blue/red glows). Noise texture overlay visible at low opacity.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: configure brand tokens, fonts, and global styles"
```

---

## Task 2: Shared Utility Components

**Files:**
- Create: `src/components/LogoMark.tsx`
- Create: `src/components/SectionLabel.tsx`
- Create: `src/components/FeatureIcon.tsx`
- Create: `src/components/AccentBar.tsx`
- Create: `src/components/SectionDivider.tsx`
- Create: `src/components/RevealOnScroll.tsx`

These are used across multiple sections. Build them first so section components can import them immediately.

- [ ] **Step 1: Create LogoMark.tsx**

```tsx
// src/components/LogoMark.tsx
export default function LogoMark() {
  return (
    <span
      className="relative inline-block w-6 h-6 rounded-full"
      style={{ border: "1.5px solid var(--gold)" }}
    >
      {/* Horizontal crosshair arm */}
      <span
        className="absolute"
        style={{
          top: "50%",
          left: "-3px",
          right: "-3px",
          height: "1.5px",
          background: "var(--gold)",
          transform: "translateY(-50%)",
        }}
      />
      {/* Vertical crosshair arm */}
      <span
        className="absolute"
        style={{
          left: "50%",
          top: "-3px",
          bottom: "-3px",
          width: "1.5px",
          background: "var(--gold)",
          transform: "translateX(-50%)",
        }}
      />
    </span>
  );
}
```

- [ ] **Step 2: Create SectionLabel.tsx (Client Component)**

```tsx
// src/components/SectionLabel.tsx
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SectionLabelProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

export default function SectionLabel({
  children,
  color,
  className = "",
}: SectionLabelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  return (
    <div ref={ref} className={`inline-flex items-center gap-3 ${className}`}>
      <motion.span
        className="block h-px bg-sp-gold"
        initial={{ width: 0 }}
        animate={inView ? { width: 32 } : { width: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <span
        className="font-body font-semibold uppercase tracking-[0.2em] text-[0.6875rem]"
        style={color ? { color } : undefined}
      >
        {children}
      </span>
    </div>
  );
}
```

- [ ] **Step 3: Create FeatureIcon.tsx**

```tsx
// src/components/FeatureIcon.tsx
interface FeatureIconProps {
  children: React.ReactNode;
  ringColor?: string;
  className?: string;
}

export default function FeatureIcon({
  children,
  ringColor,
  className = "",
}: FeatureIconProps) {
  return (
    <div
      className={`feature-icon flex-shrink-0 ${className}`}
      style={ringColor ? { ["--ring-color" as string]: ringColor } : undefined}
    >
      {children}
    </div>
  );
}
```

- [ ] **Step 4: Create AccentBar.tsx**

```tsx
// src/components/AccentBar.tsx
export default function AccentBar() {
  return (
    <div
      className="h-[3px] w-full relative z-20"
      style={{
        background:
          "linear-gradient(90deg, var(--red), var(--blue), var(--green), var(--red))",
        backgroundSize: "300% 100%",
        animation: "accent-shift 8s linear infinite",
      }}
    />
  );
}
```

- [ ] **Step 5: Create SectionDivider.tsx**

```tsx
// src/components/SectionDivider.tsx
export default function SectionDivider() {
  return (
    <div
      className="max-w-5xl mx-auto"
      style={{
        height: "1px",
        background:
          "linear-gradient(to right, transparent, rgba(201,168,76,0.15), rgba(26,122,74,0.15), transparent)",
      }}
    />
  );
}
```

- [ ] **Step 6: Create RevealOnScroll.tsx (Client Component)**

```tsx
// src/components/RevealOnScroll.tsx
"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface RevealOnScrollProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export default function RevealOnScroll({
  children,
  delay = 0,
  className,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 7: Commit**

```bash
git add src/components/LogoMark.tsx src/components/SectionLabel.tsx src/components/FeatureIcon.tsx src/components/AccentBar.tsx src/components/SectionDivider.tsx src/components/RevealOnScroll.tsx
git commit -m "feat: add shared utility components (LogoMark, SectionLabel, FeatureIcon, AccentBar, SectionDivider, RevealOnScroll)"
```

---

## Task 3: Navigation

**Files:**
- Create: `src/components/Navigation.tsx`

- [ ] **Step 1: Create Navigation.tsx**

```tsx
// src/components/Navigation.tsx
"use client";

import { useState } from "react";
import LogoMark from "./LogoMark";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-sp-navy/90 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <LogoMark />
          <span className="font-serif font-semibold text-sm tracking-[0.08em] text-white group-hover:text-sp-gold transition-colors duration-300 leading-tight">
            THE PERFECT
            <br />
            SWING PATH BOARD
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#board" className="nav-link text-sm font-medium text-white/50 hover:text-white transition-colors">
            The Board
          </a>
          <a href="#how-it-works" className="nav-link text-sm font-medium text-white/50 hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#science" className="nav-link text-sm font-medium text-white/50 hover:text-white transition-colors">
            The Science
          </a>
          <a href="#pros" className="nav-link text-sm font-medium text-white/50 hover:text-white transition-colors">
            The Pros
          </a>
          <a href="#" className="btn-primary px-6 py-2 rounded-full text-sm font-semibold tracking-wide">
            Shop &mdash; $49.99
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden text-white/70 hover:text-white"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="flex flex-col md:hidden bg-sp-navy/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 gap-4">
          <a href="#board" onClick={closeMenu} className="text-sm font-medium text-white/60 hover:text-white py-2">
            The Board
          </a>
          <a href="#how-it-works" onClick={closeMenu} className="text-sm font-medium text-white/60 hover:text-white py-2">
            How It Works
          </a>
          <a href="#science" onClick={closeMenu} className="text-sm font-medium text-white/60 hover:text-white py-2">
            The Science
          </a>
          <a href="#pros" onClick={closeMenu} className="text-sm font-medium text-white/60 hover:text-white py-2">
            The Pros
          </a>
          <a
            href="#"
            onClick={closeMenu}
            className="btn-primary text-center px-6 py-3 rounded-full text-sm font-semibold tracking-wide mt-2"
          >
            Shop &mdash; $49.99
          </a>
        </div>
      )}
    </nav>
  );
}
```

- [ ] **Step 2: Wire into page.tsx temporarily to verify**

Replace `src/app/page.tsx` with:
```tsx
import Navigation from "@/components/Navigation";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="pt-24 px-6 text-center">
        <p className="text-sp-gold">Building...</p>
      </main>
    </>
  );
}
```

- [ ] **Step 3: Verify in browser**

Open `http://localhost:3000`. Expected: Fixed dark nav with logo mark, nav links, and Shop button. On mobile (resize browser to <768px): hamburger button appears; clicking it opens dropdown nav.

- [ ] **Step 4: Commit**

```bash
git add src/components/Navigation.tsx src/app/page.tsx
git commit -m "feat: add Navigation component with mobile menu"
```

---

## Task 4: Hero Section

**Files:**
- Create: `src/components/Hero.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create Hero.tsx**

```tsx
// src/components/Hero.tsx
import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

export default function Hero() {
  return (
    <section id="board" className="relative pt-24 pb-0 lg:pt-28 px-6 max-w-7xl mx-auto">
      {/* Gold "As Seen On" badge */}
      <RevealOnScroll className="text-center mb-6">
        <span className="inline-flex items-center gap-2 bg-sp-gold/10 border border-sp-gold/25 text-sp-gold px-4 py-1.5 rounded-full font-body font-semibold uppercase tracking-[0.2em] text-[0.65rem]">
          As Seen On
          <Image
            src="/assets/brand/golf-channel-logo.png"
            alt="Golf Channel"
            width={48}
            height={16}
            className="h-4 w-auto inline-block"
          />
        </span>
      </RevealOnScroll>

      {/* Headline + subhead + CTAs */}
      <RevealOnScroll delay={0.12} className="text-center max-w-5xl mx-auto mb-8">
        <h1 className="font-serif font-light text-5xl md:text-7xl lg:text-[6.5rem] leading-[0.95] mb-6 text-sp-white">
          See the path.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sp-white via-sp-white to-sp-green">
            Shape the shot.
          </span>
        </h1>

        <p className="text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed text-[#94A3B8]">
          Master draw, fade, and straight shots with the only training board
          built on Trackman&apos;s nine ball flight laws &mdash; designed by PGA
          Teaching Professional Ned Martin. Three paths. Nine flights. One
          board.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="btn-primary w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold tracking-wide inline-flex items-center justify-center gap-2"
          >
            Shop The Board &mdash;{" "}
            <s className="text-white/50 font-normal">$69.99</s> $49.99
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#how-it-works"
            className="btn-ghost w-full sm:w-auto px-6 py-4 text-base font-medium flex items-center justify-center gap-2 group"
          >
            How It Works
            <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </RevealOnScroll>

      {/* Hero product image — bleeds into next section */}
      <RevealOnScroll delay={0.24} className="max-w-5xl mx-auto relative z-30" style={{ marginBottom: "-80px" }}>
        <div className="relative">
          {/* Radial light burst */}
          <div className="absolute inset-0 bg-gradient-to-b from-sp-green/10 via-sp-green/5 to-transparent rounded-3xl blur-[100px] scale-125" />
          <div className="relative border border-sp-gold/15 rounded-2xl overflow-hidden">
            <Image
              src="/assets/product-photos/enhanced/shot-print-enhanced.png"
              alt="The Perfect Swing Path Board — Full-swing training board with three color-coded swing path arcs"
              width={1200}
              height={800}
              className="w-full h-auto object-contain bg-white"
              priority
            />
          </div>
          {/* Price badge */}
          <div className="absolute -bottom-4 right-4 md:right-8 bg-sp-gold text-sp-navy font-body font-bold text-lg px-5 py-3 rounded-full shadow-lg shadow-sp-gold/20 flex flex-col items-center leading-tight">
            <span className="line-through text-sp-navy/50 font-normal text-sm">$69.99</span>
            <span>$49.99</span>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Verify**

Check `http://localhost:3000`. Expected: Large serif headline, green gradient on "Shape the shot.", product image with gold price badge, two CTA buttons. Scroll reveal animation plays on load.

- [ ] **Step 4: Commit**

```bash
git add src/components/Hero.tsx src/app/page.tsx
git commit -m "feat: add Hero section"
```

---

## Task 5: AsSeenOn + AccentBar

**Files:**
- Create: `src/components/AsSeenOn.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create AsSeenOn.tsx**

```tsx
// src/components/AsSeenOn.tsx
import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";

export default function AsSeenOn() {
  return (
    <section className="pt-28 pb-10 px-6 relative z-20">
      <RevealOnScroll className="max-w-4xl mx-auto text-center">
        <p className="font-body font-semibold uppercase tracking-[0.2em] text-[0.6875rem] text-[#475569] mb-6">
          As Seen On
        </p>
        <div className="flex items-center justify-center">
          <Image
            src="/assets/brand/golf-channel-logo.png"
            alt="Golf Channel"
            width={180}
            height={64}
            className="h-12 md:h-16 w-auto opacity-60 hover:opacity-90 transition-opacity brightness-0 invert"
          />
        </div>
      </RevealOnScroll>
    </section>
  );
}
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Verify**

Expected: Golf Channel logo below the hero (white/inverted, semi-transparent). Animated 3px gradient stripe below it (should see the red→blue→green color shift animating).

- [ ] **Step 4: Commit**

```bash
git add src/components/AsSeenOn.tsx src/app/page.tsx
git commit -m "feat: add AsSeenOn and AccentBar sections"
```

---

## Task 6: Pro Endorsements

**Files:**
- Create: `src/components/ProEndorsements.tsx`

- [ ] **Step 1: Create ProEndorsements.tsx**

```tsx
// src/components/ProEndorsements.tsx
import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";

export default function ProEndorsements() {
  return (
    <section
      id="pros"
      className="py-24 md:py-32 bg-white/[0.02] border-y border-white/5 relative overflow-hidden"
    >
      {/* Conic atmosphere */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] pointer-events-none opacity-40"
        style={{
          background:
            "conic-gradient(from 180deg, transparent, rgba(26,122,74,0.08), transparent, rgba(201,168,76,0.05), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto mb-16">
          <SectionLabel color="var(--green)" className="mx-auto mb-4">
            Trusted by Champions
          </SectionLabel>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold mb-6 tracking-tight">
            The pros have spoken
          </h2>
          <p className="text-[#94A3B8] text-lg font-body">
            World-class golfers trust The Perfect Swing Path Board to refine
            their game. Here&apos;s what they have to say.
          </p>
        </RevealOnScroll>

        {/* Sandy Lyle — Featured */}
        <RevealOnScroll className="max-w-5xl mx-auto mb-8">
          <div className="card rounded-2xl overflow-hidden" style={{ borderTop: "3px solid var(--green)" }}>
            {/* Vimeo embed */}
            <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
              <iframe
                src="https://player.vimeo.com/video/312036122?h=&badge=0&autopause=0&player_id=0&app_id=58479"
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Sandy Lyle — The Perfect Swing Path Board on the Golf Channel"
              />
            </div>
            {/* Quote & photo */}
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
                <div className="w-64 h-80 md:w-72 md:h-96 rounded-2xl overflow-hidden border-2 border-sp-green/20 flex-shrink-0">
                  <Image
                    src="/assets/headshots/sandy-lyle.png"
                    alt="Sandy Lyle wearing Perfect Swing Path Board polo"
                    width={288}
                    height={384}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="text-center md:text-left">
                  <span className="text-sp-gold/40 font-serif text-7xl leading-none select-none">
                    &ldquo;
                  </span>
                  <p className="font-serif italic text-2xl md:text-3xl lg:text-4xl leading-snug mb-4 text-white/90 -mt-4">
                    One of the must-have tools of the trade.
                  </p>
                  <span className="text-sp-gold/40 font-serif text-7xl leading-none select-none block text-right">
                    &rdquo;
                  </span>
                  <h4 className="font-body font-bold text-xl">Sandy Lyle</h4>
                  <p className="text-sp-green text-sm font-medium font-body mb-1">
                    World Golf Hall of Famer
                  </p>
                  <p className="text-white/40 text-xs font-body">
                    Masters Champion &bull; Open Championship Winner
                  </p>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* Mark Brooks + Smylie Kaufman */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto relative -mt-2">
          {/* Mark Brooks */}
          <RevealOnScroll>
            <div className="card rounded-2xl overflow-hidden" style={{ borderTop: "3px solid var(--blue)" }}>
              <div className="p-8 md:p-10">
                <div className="w-36 h-44 mx-auto mb-6 rounded-xl overflow-hidden border-2 border-sp-blue/20">
                  <Image
                    src="/assets/headshots/Mark_Brooks_Headshot.png"
                    alt="Mark Brooks wearing Perfect Swing Path Board polo"
                    width={144}
                    height={176}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="text-sp-gold/30 font-serif text-5xl leading-none select-none">
                  &ldquo;
                </span>
                <p className="font-serif italic text-xl md:text-2xl leading-snug mb-2 text-white/85 -mt-2">
                  Paints a picture of a perfect swing path.
                </p>
                <span className="text-sp-gold/30 font-serif text-5xl leading-none select-none block text-right mb-4">
                  &rdquo;
                </span>
                <h4 className="font-body font-bold text-lg">Mark Brooks</h4>
                <p className="text-sp-blue text-sm font-medium font-body">
                  PGA Championship Winner
                </p>
                <p className="text-white/35 text-xs mt-0.5 font-body">
                  Has used the board daily for 2+ years as his go-to swing tool
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Smylie Kaufman */}
          <RevealOnScroll delay={0.12}>
            <div className="card rounded-2xl overflow-hidden" style={{ borderTop: "3px solid var(--red)" }}>
              <div className="p-8 md:p-10">
                <div className="w-36 h-44 mx-auto mb-6 rounded-xl overflow-hidden border-2 border-sp-red/20">
                  <Image
                    src="/assets/headshots/Smylie_Kaufman_Headshot.png"
                    alt="Smylie Kaufman wearing Perfect Swing Path Board polo"
                    width={144}
                    height={176}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <svg className="w-5 h-5 text-sp-red opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sp-red/70 font-body font-semibold text-xs uppercase tracking-widest">
                    PGA Tour Approved
                  </span>
                </div>
                <span className="text-sp-gold/30 font-serif text-5xl leading-none select-none">
                  &ldquo;
                </span>
                <p className="font-serif italic text-xl md:text-2xl leading-snug mb-2 text-white/85 -mt-2">
                  I bought one to improve my putting &mdash; the putting track
                  is the real deal.
                </p>
                <span className="text-sp-gold/30 font-serif text-5xl leading-none select-none block text-right mb-4">
                  &rdquo;
                </span>
                <h4 className="font-body font-bold text-lg">Smylie Kaufman</h4>
                <p className="text-sp-red text-sm font-medium font-body">
                  PGA Tour Member
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Verify**

Expected: "Trusted by Champions" section with Vimeo video embed (should play), Sandy Lyle photo+quote, Mark Brooks (blue border) and Smylie Kaufman (red border) testimonial cards.

- [ ] **Step 4: Commit**

```bash
git add src/components/ProEndorsements.tsx src/app/page.tsx
git commit -m "feat: add ProEndorsements section with Vimeo + 2 testimonial cards"
```

---

## Task 7: Section Divider + Founder Story

**Files:**
- Create: `src/components/FounderStory.tsx`

- [ ] **Step 1: Create FounderStory.tsx**

```tsx
// src/components/FounderStory.tsx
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
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Take screenshot comparison #1**

```bash
npm run screenshot http://localhost:3000
```
Compare against the original `index.html` view (open in browser via `npm run serve` in a terminal). Check: Hero, AsSeenOn, AccentBar, ProEndorsements, FounderStory sections.

- [ ] **Step 4: Commit**

```bash
git add src/components/FounderStory.tsx src/app/page.tsx
git commit -m "feat: add FounderStory section with credentials and blockquote"
```

---

## Task 8: Video Library

**Files:**
- Create: `src/components/VideoLibrary.tsx`

- [ ] **Step 1: Create VideoLibrary.tsx**

```tsx
// src/components/VideoLibrary.tsx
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
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Verify**

Expected: "Learn from the creator" section with 3 YouTube iframes in a grid, blue top borders, titles and descriptions below each.

- [ ] **Step 4: Commit**

```bash
git add src/components/VideoLibrary.tsx src/app/page.tsx
git commit -m "feat: add VideoLibrary section with 3 YouTube embeds"
```

---

## Task 9: Three Paths

**Files:**
- Create: `src/components/ThreePaths.tsx`

- [ ] **Step 1: Create ThreePaths.tsx**

```tsx
// src/components/ThreePaths.tsx
import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";

const paths = [
  {
    color: "#2F6EBA",
    cardClass: "card-blue stagger-1",
    borderColor: "#2F6EBA",
    iconBg: "bg-sp-blue/10",
    iconShadow: "shadow-[0_0_20px_rgba(47,110,186,0.15)]",
    iconColor: "text-sp-blue",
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
    color: "#1A7A4A",
    cardClass: "card-green stagger-2",
    borderColor: "#1A7A4A",
    iconBg: "bg-sp-green/10",
    iconShadow: "shadow-[0_0_20px_rgba(26,122,74,0.15)]",
    iconColor: "text-sp-green",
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
    color: "#E63946",
    cardClass: "card-red stagger-3",
    borderColor: "#E63946",
    iconBg: "bg-sp-red/10",
    iconShadow: "shadow-[0_0_20px_rgba(230,57,70,0.15)]",
    iconColor: "text-sp-red",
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
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";
import ThreePaths from "@/components/ThreePaths";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
        <ThreePaths />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Verify**

Expected: "Three Paths. Nine Flights." section with 3 staggered cards (blue/green/red, each slightly lower than the last on desktop), colored icons, path descriptions, and flight tags.

- [ ] **Step 4: Commit**

```bash
git add src/components/ThreePaths.tsx src/app/page.tsx
git commit -m "feat: add ThreePaths section with Draw/Straight/Fade cards"
```

---

## Task 10: Product Features

**Files:**
- Create: `src/components/ProductFeatures.tsx`

- [ ] **Step 1: Create ProductFeatures.tsx**

```tsx
// src/components/ProductFeatures.tsx
import Image from "next/image";
import RevealOnScroll from "./RevealOnScroll";
import SectionLabel from "./SectionLabel";
import FeatureIcon from "./FeatureIcon";

const features = [
  {
    iconColor: "text-sp-green",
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
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";
import ThreePaths from "@/components/ThreePaths";
import ProductFeatures from "@/components/ProductFeatures";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
        <ThreePaths />
        <SectionDivider />
        <ProductFeatures />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Take screenshot comparison #2**

```bash
npm run screenshot http://localhost:3000
```
Compare against the original. Check: Three Paths stagger layout, ProductFeatures dot grid background, 4× callout, product image.

- [ ] **Step 4: Commit**

```bash
git add src/components/ProductFeatures.tsx src/app/page.tsx
git commit -m "feat: add ProductFeatures section with image, 4 features, and 4x callout"
```

---

## Task 11: Putting Track

**Files:**
- Create: `src/components/PuttingTrack.tsx`

- [ ] **Step 1: Create PuttingTrack.tsx**

```tsx
// src/components/PuttingTrack.tsx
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
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";
import ThreePaths from "@/components/ThreePaths";
import ProductFeatures from "@/components/ProductFeatures";
import PuttingTrack from "@/components/PuttingTrack";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
        <ThreePaths />
        <SectionDivider />
        <ProductFeatures />
        <SectionDivider />
        <PuttingTrack />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/PuttingTrack.tsx src/app/page.tsx
git commit -m "feat: add PuttingTrack section with reverse layout"
```

---

## Task 12: Comparison Table

**Files:**
- Create: `src/components/ComparisonTable.tsx`

- [ ] **Step 1: Create ComparisonTable.tsx**

```tsx
// src/components/ComparisonTable.tsx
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

// "Partial" appears in the 4th row, alignment sticks column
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
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";
import ThreePaths from "@/components/ThreePaths";
import ProductFeatures from "@/components/ProductFeatures";
import PuttingTrack from "@/components/PuttingTrack";
import ComparisonTable from "@/components/ComparisonTable";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
        <ThreePaths />
        <SectionDivider />
        <ProductFeatures />
        <SectionDivider />
        <PuttingTrack />
        <SectionDivider />
        <ComparisonTable />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/ComparisonTable.tsx src/app/page.tsx
git commit -m "feat: add ComparisonTable section"
```

---

## Task 13: FAQ

**Files:**
- Create: `src/components/FAQ.tsx`

- [ ] **Step 1: Create FAQ.tsx (uses shadcn Accordion)**

```tsx
// src/components/FAQ.tsx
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

      <Accordion type="single" collapsible className="space-y-4">
        {faqs.map(({ q, a }, i) => (
          <RevealOnScroll key={q} delay={i * 0.06}>
            <AccordionItem
              value={`faq-${i}`}
              className="card rounded-2xl overflow-hidden border-l-[3px] border-l-transparent data-[state=open]:border-l-sp-gold px-0"
              style={{ borderLeft: "3px solid transparent" }}
            >
              <AccordionTrigger className="flex items-center justify-between cursor-pointer px-6 py-6 font-body font-semibold text-lg text-white hover:no-underline [&[data-state=open]]:border-l-sp-gold">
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
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";
import ThreePaths from "@/components/ThreePaths";
import ProductFeatures from "@/components/ProductFeatures";
import PuttingTrack from "@/components/PuttingTrack";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
        <ThreePaths />
        <SectionDivider />
        <ProductFeatures />
        <SectionDivider />
        <PuttingTrack />
        <SectionDivider />
        <ComparisonTable />
        <SectionDivider />
        <FAQ />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Verify accordion works**

Click any FAQ item. Expected: Content expands/collapses smoothly. Open state shows gold left border on the item.

- [ ] **Step 4: Commit**

```bash
git add src/components/FAQ.tsx src/app/page.tsx
git commit -m "feat: add FAQ section using shadcn Accordion"
```

---

## Task 14: Final CTA

**Files:**
- Create: `src/components/FinalCTA.tsx`

- [ ] **Step 1: Create FinalCTA.tsx**

```tsx
// src/components/FinalCTA.tsx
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
```

- [ ] **Step 2: Update page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";
import ThreePaths from "@/components/ThreePaths";
import ProductFeatures from "@/components/ProductFeatures";
import PuttingTrack from "@/components/PuttingTrack";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
        <ThreePaths />
        <SectionDivider />
        <ProductFeatures />
        <SectionDivider />
        <PuttingTrack />
        <SectionDivider />
        <ComparisonTable />
        <SectionDivider />
        <FAQ />
        <FinalCTA />
      </main>
    </>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/FinalCTA.tsx src/app/page.tsx
git commit -m "feat: add FinalCTA section with consultation card and guarantee"
```

---

## Task 15: Footer + Second AccentBar

**Files:**
- Create: `src/components/Footer.tsx`

- [ ] **Step 1: Create Footer.tsx**

```tsx
// src/components/Footer.tsx
import LogoMark from "./LogoMark";

export default function Footer() {
  return (
    <footer className="bg-sp-navy pt-16 pb-8 px-6">
      {/* Gold divider */}
      <div className="max-w-7xl mx-auto mb-12">
        <div
          className="h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
        {/* Brand statement */}
        <div className="max-w-sm">
          <a href="#" className="inline-flex items-center gap-2.5 group mb-6">
            <LogoMark />
            <span className="font-serif font-semibold text-sm tracking-[0.08em] text-white leading-tight">
              THE PERFECT
              <br />
              SWING PATH BOARD
            </span>
          </a>
          <p className="text-white/40 text-sm leading-relaxed mb-6 font-body">
            See the path. Shape the shot. The premier training board for better
            golf, built on the science of ball flight.
          </p>
          <div className="flex gap-4">
            <span className="text-sp-blue font-medium text-xs font-body">#PerfectSwingPath</span>
            <span className="text-sp-green font-medium text-xs font-body">#TheSwingPathBoard</span>
            <span className="text-sp-red font-medium text-xs font-body">#9Flights</span>
          </div>
        </div>

        {/* Nav grid */}
        <div className="grid grid-cols-2 gap-12">
          <div>
            <h5 className="text-white font-body font-bold mb-4 uppercase text-xs tracking-wider">
              Navigate
            </h5>
            <ul className="space-y-3 font-body">
              {[
                { href: "#board", label: "The Board" },
                { href: "#how-it-works", label: "How It Works" },
                { href: "#science", label: "The Science" },
                { href: "#pros", label: "The Pros" },
                { href: "#", label: "Shop" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <a href={href} className="text-white/40 hover:text-white transition-colors text-sm">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="text-white font-body font-bold mb-4 uppercase text-xs tracking-wider">
              Connect
            </h5>
            <ul className="space-y-3 font-body">
              {["Contact", "Instagram", "YouTube", "Contact"].map((label, i) => (
                <li key={`${label}-${i}`}>
                  <a href="#" className="text-white/40 hover:text-white transition-colors text-sm">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/25 text-xs font-body">
          &copy; 2026 The Perfect Swing Path Board. All rights reserved.
        </p>
        <div className="flex items-center gap-6 font-body">
          <a href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors">
            Privacy
          </a>
          <a href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Update page.tsx with Footer + second AccentBar**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";
import ThreePaths from "@/components/ThreePaths";
import ProductFeatures from "@/components/ProductFeatures";
import PuttingTrack from "@/components/PuttingTrack";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
        <ThreePaths />
        <SectionDivider />
        <ProductFeatures />
        <SectionDivider />
        <PuttingTrack />
        <SectionDivider />
        <ComparisonTable />
        <SectionDivider />
        <FAQ />
        <FinalCTA />
      </main>
      <AccentBar />
      <Footer />
    </>
  );
}
```

- [ ] **Step 3: Take screenshot comparison #3**

```bash
npm run screenshot http://localhost:3000
```
Compare the full page against `index.html`. Check: Footer logo, hashtags, nav grid, copyright. Second AccentBar above footer.

- [ ] **Step 4: Commit**

```bash
git add src/components/Footer.tsx src/app/page.tsx
git commit -m "feat: add Footer and second AccentBar"
```

---

## Task 16: Sticky Mobile Buy Button

**Files:**
- Create: `src/components/StickyMobileBuy.tsx`

- [ ] **Step 1: Create StickyMobileBuy.tsx**

```tsx
// src/components/StickyMobileBuy.tsx
"use client";

export default function StickyMobileBuy() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-sp-navy/95 backdrop-blur-xl border-t border-white/10 px-4 py-3">
      <a
        href="#"
        className="btn-primary w-full py-3.5 rounded-full text-sm font-semibold tracking-wide flex items-center justify-center gap-2"
      >
        Get Your Board &mdash;{" "}
        <s className="text-white/50 font-normal">$69.99</s> $49.99
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </a>
    </div>
  );
}
```

- [ ] **Step 2: Add to page.tsx**

```tsx
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AsSeenOn from "@/components/AsSeenOn";
import AccentBar from "@/components/AccentBar";
import ProEndorsements from "@/components/ProEndorsements";
import SectionDivider from "@/components/SectionDivider";
import FounderStory from "@/components/FounderStory";
import VideoLibrary from "@/components/VideoLibrary";
import ThreePaths from "@/components/ThreePaths";
import ProductFeatures from "@/components/ProductFeatures";
import PuttingTrack from "@/components/PuttingTrack";
import ComparisonTable from "@/components/ComparisonTable";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import StickyMobileBuy from "@/components/StickyMobileBuy";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <AsSeenOn />
        <AccentBar />
        <ProEndorsements />
        <SectionDivider />
        <FounderStory />
        <SectionDivider />
        <VideoLibrary />
        <ThreePaths />
        <SectionDivider />
        <ProductFeatures />
        <SectionDivider />
        <PuttingTrack />
        <SectionDivider />
        <ComparisonTable />
        <SectionDivider />
        <FAQ />
        <FinalCTA />
      </main>
      <AccentBar />
      <Footer />
      <StickyMobileBuy />
    </>
  );
}
```

- [ ] **Step 3: Verify mobile sticky bar**

Resize browser to 375px wide. Expected: Green "Get Your Board — ~~$69.99~~ $49.99" button bar fixed at bottom. On desktop (≥768px): bar should be invisible.

- [ ] **Step 4: Commit**

```bash
git add src/components/StickyMobileBuy.tsx src/app/page.tsx
git commit -m "feat: add StickyMobileBuy component (mobile only)"
```

---

## Task 17: Verification

- [ ] **Step 1: Run full dev build check**

```bash
npm run build
```
Expected: Build completes with 0 errors. TypeScript errors will appear here — fix each one before proceeding.

**Common fixes needed:**
- `iframe` attributes need `frameBorder="0"` (camelCase) in JSX, not `frameborder`
- `allowFullScreen` (camelCase), not `allowfullscreen`
- `RevealOnScroll` wrapping `motion.div` — if TypeScript complains about `style` prop with `marginBottom`, cast as `React.CSSProperties`

- [ ] **Step 2: Visual comparison round 1 — desktop**

```bash
npm run screenshot http://localhost:3000 nextjs-desktop
npm run screenshot http://localhost:3000 original-desktop  # open index.html at localhost:3000 after stopping Next.js
```

Scroll through both screenshots. Check each section:
- [ ] Hero: headline, CTAs, product image, price badge visible
- [ ] AsSeenOn: Golf Channel logo visible
- [ ] AccentBar: gradient stripe visible
- [ ] ProEndorsements: Sandy Lyle video, 2 testimonial cards, colored borders
- [ ] FounderStory: placeholder, bio, 4 credential cards, blockquote
- [ ] VideoLibrary: 3 YouTube embed cards
- [ ] ThreePaths: 3 staggered cards (blue/green/red)
- [ ] ProductFeatures: dot grid, product image, 4 features, 4× callout
- [ ] PuttingTrack: reverse layout, placeholder, 3 features
- [ ] ComparisonTable: table with gold checkmarks
- [ ] FAQ: 6 accordion items
- [ ] FinalCTA: headline, consultation card, buy button, guarantee
- [ ] Footer: logo, hashtags, nav grid
- [ ] AccentBar (second): visible above footer
- [ ] Sticky mobile bar: hidden on desktop

- [ ] **Step 3: Visual comparison round 1 — mobile (375px)**

```bash
npm run screenshot http://localhost:3000 nextjs-mobile-375
```
In screenshot.mjs, change viewport width to 375px. Expected: Single-column layouts, mobile menu hamburger, sticky buy bar visible.

- [ ] **Step 4: Interactive check — open browser**

Open `http://localhost:3000` and manually verify:
- [ ] Navigation "The Board" link scrolls to hero section
- [ ] Navigation "How It Works" scrolls to ThreePaths
- [ ] Navigation "The Science" scrolls to ProductFeatures
- [ ] Navigation "The Pros" scrolls to ProEndorsements
- [ ] Mobile hamburger menu opens and closes
- [ ] Clicking a mobile nav link closes the menu
- [ ] FAQ items expand and collapse
- [ ] Scroll slowly from top: reveal animations trigger on each section
- [ ] Hover over primary buttons: lift + glow visible
- [ ] Hover over cards: slight lift + shadow
- [ ] Hover over nav links: underline animates in from left

- [ ] **Step 5: Fix any discrepancies found**

Address each issue found in Steps 2-4 before moving on. Common issues:
- Colors slightly off: compare hex values in browser DevTools
- Fonts not loading: check `next/font` variable names match `@theme` in globals.css
- Section spacing different: compare padding values against original
- Gradient orbs missing: verify `.orb-1/.orb-2/.orb-3` CSS classes are present in globals.css

- [ ] **Step 6: Visual comparison round 2 — full page**

```bash
npm run screenshot http://localhost:3000 nextjs-final
```
Take a final comparison screenshot. Confirm all sections match the original.

- [ ] **Step 7: Final build check**

```bash
npm run build
```
Expected: `✓ Compiled successfully` with no errors. Check the output for any warnings about image sizes or missing alt text.

- [ ] **Step 8: Commit final state**

```bash
git add -A
git commit -m "feat: complete Next.js rebuild of Perfect Swing Path Board landing page"
```

---

## Self-Review Notes

**Spec coverage check:**
- ✓ All 17 section components
- ✓ 4 client components (Navigation, FAQ, RevealOnScroll, StickyMobileBuy)
- ✓ 4 shared utilities (LogoMark, SectionLabel, FeatureIcon, AccentBar, SectionDivider)
- ✓ All content preserved (quotes, prices, video URLs, image paths)
- ✓ Brand system: all CSS vars + Tailwind tokens in globals.css
- ✓ AccentBar used twice (after AsSeenOn and before Footer)
- ✓ 3 screenshot comparison checkpoints
- ✓ Build verification (npm run build)
- ✓ Responsive verification at 375px and desktop
- ✓ Placeholder for Ned Martin photo and Putting Track image
- ✓ Shop links are placeholder `#`

**Known TypeScript considerations:**
- `FeatureIcon` uses a CSS custom property (`--ring-color`) via inline style — cast the property name as `string` to satisfy TypeScript
- `RevealOnScroll` wraps `motion.div` — the `ref` from `useRef<HTMLDivElement>` passed to Framer Motion's `motion.div` is valid
- FAQ's `AccordionItem` open-state gold border: shadcn's Accordion uses `data-[state=open]` attribute — Tailwind v4 `data-*` variants should handle this, but verify it renders correctly

**Deployment:** When ready to deploy, Vercel is recommended. Run `npx vercel` in the project root and follow prompts.
