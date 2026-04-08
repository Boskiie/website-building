# AGENTS.md  <!-- optional: keep subagent rules separate and clean -->

## Project Overview

This is a modern **frontend application** built with Next.js 16.  
Primary focus: fast, accessible, beautiful UI/UX with excellent developer experience.

## Architecture

- **Framework**: Next.js 16 (App Router + React 19 Server Components by default)
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS v4 + shadcn/ui (or your component library)
- **State Management**: React Server Components + minimal client-side state (use `useState` / Zustand only when necessary)
- **Routing**: App Router with parallel routes, intercepting routes, and loading.tsx where appropriate
- **Deployment**: Vercel (preferred) or equivalent
- **Project Structure** (key folders only):
  - `app/` → routes, layouts, pages
  - `components/` → reusable UI (shadcn/ui style)
  - `lib/` → utilities, API clients, server actions
  - `hooks/` → custom React hooks
  - `types/` → shared TypeScript definitions

## Key Commands

- Dev server: `npm run dev`
- Build for production: `npm run build`
- Type check: `npm run type-check`
- Lint + format: `npm run lint && npm run format`
- Test: `npm test` (Vitest or Jest)
- Preview build: `npm run build && npm run preview`

## Code Standards

- Strict TypeScript (no `any`, `tsconfig` strict = true)
- Server Components by default; mark `'use client'` only when needed
- Functional components + hooks only (no class components)
- Tailwind classes: keep concise, use `cn()` utility for conditional classes
- Component files: co-located tests (`Button.tsx` + `Button.test.tsx`)
- Named exports only
- 2-space indentation, no trailing whitespace, Prettier + ESLint enforced
- Accessibility: always include proper ARIA labels, focus management, and semantic HTML

## Rules (Claude self-updates these automatically)

- Always prefer Server Components and Server Actions over client-side fetching unless interactivity is required.
- Write failing tests **first** (red → green → refactor) for any new component or logic.
- After any edit: automatically run lint + type-check + tests via hooks.
- Never commit unoptimized images, unused dependencies, or console.logs in production code.
- For any bug or regression: "Update CLAUDE.md with a new rule so this never happens again."
- Keep bundle size in mind — prefer dynamic imports for heavy components.
- Follow shadcn/ui patterns exactly for consistency.

<!-- Human-only notes (ignored by Claude) -->
<!-- Add your specific "never use X" rules here if needed -->