# Nomatic AI Website Platform — Build Brief for Claude Code

Paste this entire document as your first message to Claude Code in the project directory. It is written to be read and executed directly.

---

## 0. How to work on this project

Before writing any code:
1. Read `D:\nomaticwebsite\DESIGN.md` in full — this is the source of truth for colors, typography, spacing, and component styling. Do not invent design tokens that aren't in this file.
2. Read every file in `D:\nomaticwebsite\screens` — these are the approved page designs (generated in Google Stitch) covering every page listed in Section 4 below. Treat these as the visual and layout spec for each corresponding route. Where a screen file includes interaction/animation notes, implement them — don't skip them as decorative.
3. Confirm the four logo files are available and understand when each is used (Section 3).
4. Build in the phased order in Section 9. Do not jump ahead to later phases before earlier ones are working and reviewed.
5. After each phase, stop and summarize what was built, what's left, and flag any assumptions made where the screens or DESIGN.md were ambiguous — don't silently guess on anything brand- or content-critical.

---

## 1. Project Overview

**Nomatic AI** is a full-stack digital marketing and technology agency (SEO, paid media, content marketing, web/app development, AI automation) serving 25+ clients across India, Canada, USA, and China.

This website has two jobs:
1. **Convert visitors into booked calls** — through services content, case studies, and trust signals.
2. **Demonstrate AI capability directly** — through a free, functional AI Tools Hub that visitors can actually use, not just read about.

The site should feel confident, technically credible, and fast — not templated. Every animation should be purposeful (see DESIGN.md motion principles), not decorative.

---

## 2. Tech Stack

- **Framework:** Next.js 14+ (App Router), TypeScript
- **Styling:** Tailwind CSS, using design tokens sourced from `DESIGN.md`
- **Animation:** Framer Motion for component-level animation (fades, staggers, page transitions); GSAP + ScrollTrigger for scroll-driven effects (progress bars, pinned sections, timeline draws) if Framer Motion's scroll utilities aren't sufficient
- **Database/Backend:** Supabase (Postgres) — leads, blog content, case studies, tool usage, newsletter signups
- **AI Tools backend:** Claude API (Anthropic) via server-side Next.js API routes — never expose the API key client-side
- **Forms/Email:** Resend or a Supabase Edge Function for transactional email (booking confirmations, contact form notifications)
- **Deployment:** Vercel
- **Analytics:** GA4 + Vercel Analytics; Hotjar/Clarity optional for heatmaps on tool usage
- **Package management:** npm/pnpm — your choice, be consistent

---

## 3. Brand Assets — Logo Usage Rules

Four logo files are provided in `D:\nomaticwebsite\`:

| File | Use case |
|---|---|
| `Nomatic Logo Files_Light BG 2.png` | Full lockup (mark + wordmark) — use on all white/light section backgrounds (this is the default site theme, so this is the primary nav logo) |
| `Nomatic Logo Files_Dark BG 2.png` | Full lockup — use only on dark navy (`#0C1F35`) background sections (e.g. footer, dark CTA bands, dark mode) |
| `Nomatic Logo Files_Light Background.png` | Icon/mark only, no wordmark — use for light backgrounds where space is tight (favicon source, mobile nav collapsed state, loading states) |
| `Nomatic Logo Files_Dark BG.png` | Icon/mark only — same as above but for dark backgrounds |

Never recolor, stretch, or reconstruct the mark — always use the correct provided file for the background it's sitting on. Generate the favicon and app icons from the icon-only files.

---

## 4. Full Site Map

Build every route below. Screen designs for each exist in `D:\nomaticwebsite\screens` — match filenames to routes as named (confirm exact filenames when you list the directory; use best-match logic if naming differs slightly).

| Route | Page |
|---|---|
| `/` | Home (hero, services overview, AI Tools teaser, case studies, testimonials) |
| `/services` | Services overview (all 5 services, deep dive, "Why Nomatic AI" band) |
| `/services/seo` | Individual service detail — SEO |
| `/services/paid-media` | Individual service detail — Paid Media |
| `/services/content-marketing` | Individual service detail — Content Marketing |
| `/services/web-app-development` | Individual service detail — Web & App Development |
| `/services/ai-automation` | Individual service detail — AI Automation |
| `/ai-tools` | AI Tools Hub landing (filterable grid) |
| `/ai-tools/[slug]` | Individual tool pages (dynamic route — see Section 5 for the tool list) |
| `/case-studies` | Case studies listing (can reuse case-study card pattern from home) |
| `/case-studies/[slug]` | Case study detail page |
| `/blog` | Blog listing (featured post, filters, grid, email capture) |
| `/blog/[slug]` | Blog detail page |
| `/about` | About Us |
| `/contact` | Contact Us (general inquiry) |
| `/book-a-meeting` | Book a Meeting (dedicated scheduling page, distinct from /contact) |

Every page: sticky nav (using the correct logo per Section 3), consistent footer with the dark-band treatment, and consistent card/button/shadow system from DESIGN.md throughout.

---

## 5. AI Tools Hub — Functional Spec

Build these as real, working tools — not mockups. Split by implementation type:

**Client-side calculators (no API call needed, instant results):**
- Google/Meta Ads Budget Calculator
- ROAS / Break-even Calculator
- Marketing Budget Allocator
- Website Cost Estimator
- AI Automation ROI Calculator
- Website Speed & Core Web Vitals Snapshot (wraps Google PageSpeed Insights API — free tier)

**Claude API–powered (server-side generation):**
- Reel/Short Script Generator
- Caption Writer (tone selector: professional, Hinglish, funny, aspirational)
- Hashtag Generator
- Hook Generator
- Ad Copy Generator (RSA-style variants)
- Meta Title & Description Generator
- Schema Markup Generator (outputs valid JSON-LD)
- Content Calendar Generator
- Brand Voice/Tone Quiz → mini brand voice guide output
- Tech Stack Recommender

**Hybrid (crawl + Claude API):**
- SEO Website Auditor — fetch the target URL server-side, extract on-page signals (title tags, headings, meta, basic Core Web Vitals via PageSpeed API), then use Claude to generate a scored summary + top issues

**Build requirements for every tool:**
- Server-side API route per tool under `/api/tools/[tool-name]`
- Rate limiting per IP/session (e.g. 5 free generations, then require email capture — use Supabase to track usage by session/email)
- Loading state during generation (skeleton or the processing pulse micro-animation specified in the screens)
- Results should be copyable (copy-to-clipboard button) and where relevant, downloadable
- Log every tool use to Supabase (`tool_usage` table: tool name, timestamp, session id, email if captured) — this is your analytics for which tools to prioritize later
- Gate 2-3 of the higher-value tools (e.g. SEO Auditor, Content Calendar Generator) behind email capture per the original plan; leave the rest open

---

## 6. Data Layer — Supabase Schema (minimum tables)

```
leads
  id, name, email, company, service_interested, message, source_page, created_at

newsletter_subscribers
  id, email, subscribed_at, source

tool_usage
  id, tool_slug, session_id, email (nullable), input_summary, created_at

case_studies
  id, slug, client_name, industry, headline_metric, challenge, 
  what_we_did, results_data (jsonb), quote, quote_author, quote_role, 
  published, created_at

blog_posts
  id, slug, title, excerpt, category, cover_image_url, author_name, 
  author_avatar_url, content (markdown or rich text), read_time_minutes, 
  published, published_at

meetings
  id, name, email, company, selected_slot, status, created_at
```

Use Supabase Row Level Security appropriately — public read on published blog/case-study content, write access restricted to service role for lead/tool_usage inserts from API routes.

---

## 7. Animation System — Build as Reusable Primitives

Rather than hand-coding animation per page, build shared primitives once and reuse everywhere the screens call for them:

- `<ScrollReveal>` wrapper component — fade + slide up on Intersection Observer entry, with a `delay` prop for staggering children
- `<CountUp>` component — animates a number from 0 to target when scrolled into view, used for hero stats, case study metrics, About page stats
- `useStickyNav()` hook — handles the shrink + shadow-on-scroll nav behavior site-wide
- `<FilterGrid>` component — handles the FLIP-style filter/reflow animation, reused on AI Tools Hub and Blog listing
- `<StickyCTA>` component — appears after scrolling past the hero, used on service detail pages and case study pages
- Respect `prefers-reduced-motion` globally — all of the above should have a reduced-motion fallback (instant state, no animation) per DESIGN.md's motion principles

Build these first, in Phase 1, before any page that depends on them.

---

## 8. SEO, Performance & Accessibility Requirements

- Proper metadata (title, description, OG tags) per page, dynamic for blog/case-study/tool pages
- JSON-LD structured data: Organization schema sitewide, Article schema on blog posts, Service schema on service pages
- `sitemap.xml` and `robots.txt` generated
- Semantic HTML throughout — proper heading hierarchy, landmark regions
- All interactive elements keyboard-navigable, visible focus states using the mint/teal accent
- Images: Next.js `<Image>` with proper sizing, lazy loading below the fold
- Target Core Web Vitals: LCP < 2.5s, CLS < 0.1 — animations must use `transform`/`opacity`, not layout-triggering properties
- Alt text on all images; form inputs properly labeled

---

## 9. Phased Build Order

**Phase 1 — Foundation**
- Project setup, Tailwind config with DESIGN.md tokens, folder structure
- Shared components: Nav, Footer, Button variants, Card component, animation primitives (Section 7)
- Home page fully built and matching its screen design
- Supabase project connected, schema migrated

**Phase 2 — Services + first AI tools**
- `/services` and all 5 `/services/[slug]` pages
- AI Tools Hub landing page + 3 client-side calculators live (Ads Budget Calculator, ROAS Calculator, Website Cost Estimator)
- 2 Claude API tools live (Caption Writer, Meta Title/Description Generator)
- Contact page + working contact form → Supabase → email notification

**Phase 3 — Content + remaining tools**
- Blog listing + blog detail pages (seed with 3-5 placeholder posts if real content isn't ready)
- Case studies listing + detail pages (seed with 2-3 placeholder case studies)
- Remaining AI tools (aim for full list in Section 5)
- Book a Meeting page with working scheduling flow

**Phase 4 — About, polish, launch prep**
- About Us page
- Full SEO pass (Section 8)
- Accessibility audit pass
- Performance pass (Lighthouse — target 90+ across the board)
- Cross-browser/device QA
- Analytics wired up (GA4, Vercel Analytics)

Stop after each phase for review before continuing.

---

## 10. Non-Negotiables

- Never invent colors, spacing, or type scale outside `DESIGN.md`
- Never substitute or redraw the logo — always the correct provided file per background
- Every AI tool must actually work, not just render a UI
- All animations must have a reduced-motion fallback
- No placeholder Lorem Ipsum in shipped copy on Home, Services, or About — use realistic Nomatic AI–specific copy; placeholder is only acceptable for seed blog/case-study content clearly marked for later replacement
- Flag anything in the screens that's ambiguous or missing spec, rather than guessing silently on brand-critical decisions
