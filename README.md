# Nomatic AI — Website Platform

Full-stack marketing site + functional AI Tools Hub for **Nomatic AI**, built to
(1) convert visitors into booked calls and (2) demonstrate AI capability with
real, working tools.

Built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v3 · Framer
Motion · Supabase · Claude API · Resend**.

---

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values you have
npm run dev                  # http://localhost:3000
```

The site runs with **zero configuration** — forms, newsletter, and tools all
degrade gracefully when their backing service isn't set up yet (calculators work
fully; AI generators return a clear "not configured" message until a key is
added).

## Environment variables

See [`.env.example`](.env.example). All are optional for local dev:

| Variable | Enables |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, OG tags |
| `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `SUPABASE_SERVICE_ROLE_KEY` | Leads, newsletter, tool usage, blog/case-study CMS, meetings |
| `ANTHROPIC_API_KEY` (+ optional `ANTHROPIC_MODEL`) | All Claude-powered AI tools |
| `PAGESPEED_API_KEY` | Higher rate limits for the Speed / Core Web Vitals tool |
| `RESEND_API_KEY` / `CONTACT_NOTIFY_EMAIL` / `RESEND_FROM_EMAIL` | Email notifications for contact + meeting requests |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 (Vercel Analytics is always on) |

## Supabase setup

1. Create a Supabase project.
2. Run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor. It creates
   all tables and RLS policies (public read on published blog/case-study content;
   writes restricted to the service role used by the API routes).
3. Add the three Supabase env vars.

Until Supabase is connected, blog and case-study pages render from the seed
content in [`lib/content.ts`](lib/content.ts) (clearly marked placeholder copy).

## Architecture

```
app/
  page.tsx                 Home
  services/                Overview + [slug] detail (data: lib/constants SERVICES)
  ai-tools/                Hub (FilterGrid) + [slug] tool pages
  case-studies/ blog/      Listing + [slug] detail (Supabase-or-seed)
  about/ contact/ book-a-meeting/
  privacy/ terms/ cookies/ not-found.tsx
  sitemap.ts robots.ts
  api/
    newsletter/ contact/ meetings/
    tools/[slug]/          Generic Claude tool endpoint (rate-limit + email gate)
    tools/website-speed-snapshot/   PageSpeed hybrid
    tools/seo-website-auditor/      crawl + Claude hybrid
    tools/log/             Usage logging for client calculators
components/
  layout/ (Nav, Footer)  ui/ (Button, Card, Icon, Container, Placeholder)
  primitives/            ScrollReveal, CountUp, useStickyNav, FilterGrid, StickyCTA
  tools/                 AiToolForm, Calculators, SpeedSnapshot, SeoAuditor, …
  home/ blog/ forms/ seo/ legal/
lib/
  constants.ts           Site config, nav, SERVICES, TOOLS catalog
  tools/ai-tools.ts      Isomorphic AI tool field + prompt definitions
  content.ts             Seed blog/case studies + Supabase getters
  supabase/ anthropic.ts email.ts utils.ts
```

### AI Tools

- **Client calculators** (instant, in-browser): Ads Budget, ROAS/Break-even,
  Marketing Budget Allocator, Website Cost Estimator, AI Automation ROI.
- **Claude-powered**: Reel Script, Caption Writer, Hashtag, Hook, Ad Copy, Meta
  Title/Description, Schema Markup (JSON-LD), Content Calendar, Brand Voice Quiz,
  Tech Stack Recommender.
- **Hybrid**: Website Speed & Core Web Vitals (PageSpeed), SEO Website Auditor
  (crawl + Claude).

Rate limiting: 5 free generations per browser session, then email capture (Content
Calendar and SEO Auditor require email up-front). Usage is logged to the
`tool_usage` table.

## Design system

All tokens come from [`DESIGN.md`](DESIGN.md), encoded in
[`tailwind.config.ts`](tailwind.config.ts) — Brand Navy `#0C1F35`, Mint `#8ED2C9`,
Mint-light `#EAF6F3`, Geist (headlines) + Inter (body). Motion primitives all
respect `prefers-reduced-motion`.

## Scripts

```bash
npm run dev      # dev server
npm run build    # production build
npm run start    # serve production build
npx eslint .     # lint
npx tsc --noEmit # typecheck
```

## Deploy

Deploy to **Vercel**, set the env vars in the project settings, and point your
domain. `NEXT_PUBLIC_SITE_URL` should be the production URL.
