<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Nomatic AI — project notes

- **Design source of truth:** `DESIGN.md` → encoded in `tailwind.config.ts`. Never invent tokens. Brand Navy `#0C1F35` (`nomatic-navy`), Mint `#8ED2C9` (`nomatic-mint`), Mint-light `#EAF6F3` (`nomatic-mint-light`). Fonts: Geist (headlines/labels), Inter (body) via CSS vars `--font-geist` / `--font-inter`.
- **Tailwind is v3** (not v4) for parity with the Stitch screen configs. Custom utilities: `diffused-shadow`, `hover-lift`, `service-card`, `link-underline`, `roadmap-line`, `blueprint-bg` live in `app/globals.css`.
- **Screen specs:** `screens/*/code.html` are the approved Google Stitch designs per route.
- **Data catalogs:** services + tools live in `lib/constants.ts`; AI tool field/prompt defs in `lib/tools/ai-tools.ts` (isomorphic). Add a new AI tool by adding to both `TOOLS` and `AI_TOOLS` — the generic `/api/tools/[slug]` route and `ToolRenderer` pick it up automatically.
- **Graceful degradation:** every integration (Supabase, Anthropic, Resend, PageSpeed) no-ops with a clear message when its env var is absent, so the app builds/runs with zero config.
- **Motion:** all animation primitives in `components/primitives/` respect `prefers-reduced-motion`. Keep it that way.
- Run `npx tsc --noEmit` and `npx eslint .` before considering work done (React 19 rule: never call setState synchronously in an effect body).
