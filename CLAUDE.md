# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run serve       # Start dev server at http://localhost:3000
npm run screenshot  # Capture screenshot via Puppeteer → saves to screenshots/working/
npm run enhance     # AI photo enhancement via Gemini API
```

No build step, no lint, no tests. This is a plain HTML project.

## Architecture

The entire site lives in a single `index.html` (~1000 lines) with all styles inline — no external CSS files, no JS modules, no framework. Do not split it into separate files unless asked.

Key structural facts:

- `scripts/serve.mjs` resolves the project root as the parent of `scripts/`, so it correctly serves `index.html` at `http://localhost:3000/`
- Screenshots auto-increment: `screenshots/working/screenshot-N.png` — never overwritten
- `assets/` holds real brand assets (logos, product photos, headshots) — always check here before using placeholders
- `archive/golf-luxury-app/` is an archived React/Vite experiment — never edit or reference it
- **Never use `Write` on `index.html`** — it times out on large files. Always use `Edit` for targeted changes.
- **Never use `python -m http.server`** — always use `npm run serve` (port 3000)

## Brand

Always use these exact values — do not invent colors or swap fonts:

| Token | Value |
| --- | --- |
| Navy | `#0A1628` |
| Green | `#1A7A4A` |
| Red | `#E63946` |
| Blue | `#2F6EBA` |
| Gold | `#C9A84C` |
| Heading font | Cormorant Garamond (Google Fonts) |
| Body font | DM Sans (Google Fonts) |

## Frontend Rules

**REQUIRED: Invoke the `frontend-design` skill before writing any frontend code, every session — no exceptions.** Do not write a single line of HTML/CSS/JS before doing this.

Always use `npm run serve` and confirm the server is running before taking any screenshot — never use a `file:///` URL and never use `python -m http.server`. Take at least 2 screenshot comparison rounds before declaring a visual change done — do not declare done after one pass.

See `docs/CLAUDE Front-End.md` for the full design guardrails (shadows, gradients, animation, spacing, interactive states).
