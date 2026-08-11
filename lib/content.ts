import { getServiceSupabase } from "@/lib/supabase/server";
import type { BlogPost, CaseStudy } from "@/lib/supabase/types";

/**
 * Seed content used until real content is added in Supabase.
 * NOTE: Placeholder editorial content — clearly marked for later replacement.
 */

export const SEED_POSTS: BlogPost[] = [
  {
    id: "seed-1",
    slug: "ai-wont-replace-marketers-but",
    title: "AI Won't Replace Marketers — But Marketers Using AI Will",
    excerpt:
      "The teams pulling ahead aren't the ones with the fanciest tools. They're the ones who redesigned their workflow around them.",
    category: "AI",
    cover_image_url: null,
    author_name: "The Nomatic Team",
    author_avatar_url: null,
    read_time_minutes: 6,
    published: true,
    published_at: "2026-07-28T09:00:00Z",
    content: `## The real shift isn't the model — it's the workflow

Every marketing team now has access to the same frontier models. That means the model itself is no longer the advantage. The advantage is in how you wire it into the way your team actually works.

### Three places AI compounds fastest

1. **Research & synthesis.** Turning hours of competitor and SERP analysis into a one-page brief.
2. **First drafts at volume.** Not final copy — raw material that a senior strategist shapes.
3. **QA and consistency.** Checking every asset against your brand voice guide before it ships.

> AI handles the computational heavy lifting so your experts can focus on strategy and story.

### What still needs a human

Taste. Judgment. Knowing which of the ten AI-generated hooks will actually land with *your* audience. That's the part we never automate.

*This is placeholder seed content and will be replaced with a full editorial piece.*`,
  },
  {
    id: "seed-2",
    slug: "the-only-seo-metrics-that-matter",
    title: "The Only SEO Metrics That Actually Matter in 2026",
    excerpt:
      "Rankings are a vanity metric. Here's the short list we report to clients — and why it's tied to revenue, not positions.",
    category: "SEO",
    cover_image_url: null,
    author_name: "The Nomatic Team",
    author_avatar_url: null,
    read_time_minutes: 7,
    published: true,
    published_at: "2026-07-14T09:00:00Z",
    content: `## Stop reporting on average position

It feels productive. It isn't. Here's what we track instead.

### The revenue-linked shortlist

- **Non-brand organic pipeline.** Traffic that turns into qualified conversations.
- **Assisted conversions.** Where organic contributes even when it isn't last-click.
- **Indexation health.** How much of your important content Google can actually see.
- **Core Web Vitals.** Because a slow page leaks every other gain.

### Why this matters

When SEO is reported against pipeline, it stops being a cost center and becomes an investment with a clear return.

*This is placeholder seed content and will be replaced with a full editorial piece.*`,
  },
  {
    id: "seed-3",
    slug: "building-a-brand-voice-guide-with-ai",
    title: "How to Build a Brand Voice Guide in an Afternoon (with AI)",
    excerpt:
      "A practical, repeatable process for documenting your brand voice so every asset — human or AI-assisted — sounds like you.",
    category: "Content",
    cover_image_url: null,
    author_name: "The Nomatic Team",
    author_avatar_url: null,
    read_time_minutes: 5,
    published: true,
    published_at: "2026-06-30T09:00:00Z",
    content: `## Voice is the first thing to document, not the last

If you're using AI to help produce content, an undocumented voice means inconsistent output. Fix the input.

### The four inputs

1. Three adjectives that describe your brand.
2. Your audience, in one sentence.
3. Words and vibes you never use.
4. Two example sentences rewritten in your voice.

Feed those into our free [Brand Voice Quiz](/ai-tools/brand-voice-quiz) and you'll have a usable guide in minutes.

*This is placeholder seed content and will be replaced with a full editorial piece.*`,
  },
  {
    id: "seed-4",
    slug: "paid-media-creative-testing-framework",
    title: "The Creative Testing Framework Behind Our 3.2x ROAS",
    excerpt:
      "Most accounts don't have a targeting problem — they have a creative problem. Here's the testing system we use.",
    category: "Paid Media",
    cover_image_url: null,
    author_name: "The Nomatic Team",
    author_avatar_url: null,
    read_time_minutes: 8,
    published: true,
    published_at: "2026-06-16T09:00:00Z",
    content: `## Creative is the new targeting

The algorithms are good enough that your creative *is* your targeting. So we test it like scientists.

### The loop

- **Hypothesis:** every ad tests one angle, not five at once.
- **Volume:** enough variants for the algorithm to learn in 14–21 days.
- **Kill fast:** losers are cut, winners are scaled and iterated.

This is how disciplined testing produced a 3.2x ROAS for an e-commerce client in 90 days.

*This is placeholder seed content and will be replaced with a full editorial piece.*`,
  },
];

export const SEED_CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-1",
    slug: "ecommerce-roas",
    client_name: "Loop Commerce",
    industry: "E-Commerce",
    headline_metric: "3.2x ROAS in 90 days",
    challenge:
      "A fast-growing DTC brand had plateaued on Meta. Spend was scaling but ROAS was sliding, and creative production couldn't keep pace with fatigue.",
    what_we_did:
      "We rebuilt the account around a disciplined creative testing framework, introduced AI-assisted variant production, and restructured campaigns for efficient scaling. Winning angles were doubled down on weekly.",
    results_data: [
      { label: "ROAS", value: "3.2x" },
      { label: "CPA reduction", value: "-38%" },
      { label: "Creative velocity", value: "5x" },
    ],
    quote:
      "They didn't just run ads; they built a system. Our ROAS has never been more predictable.",
    quote_author: "Priya Nair",
    quote_role: "Founder, Loop Commerce",
    published: true,
    created_at: "2026-05-01T09:00:00Z",
  },
  {
    id: "cs-2",
    slug: "saas-seo-growth",
    client_name: "TechInnovate",
    industry: "B2B SaaS",
    headline_metric: "+150% organic traffic",
    challenge:
      "A technical SaaS product ranked for its brand but almost nothing else. High-intent, non-brand search was being lost to competitors with thinner products.",
    what_we_did:
      "We deployed a programmatic SEO strategy layered with editorial topic clusters, fixed a backlog of technical indexation issues, and tied every piece to a stage in the funnel.",
    results_data: [
      { label: "Organic traffic", value: "+150%" },
      { label: "Non-brand keywords", value: "1,200+" },
      { label: "Pipeline from organic", value: "+64%" },
    ],
    quote:
      "Nomatic AI transformed our lead generation. Organic is now our most efficient channel.",
    quote_author: "Sarah Jenkins",
    quote_role: "CMO, TechInnovate",
    published: true,
    created_at: "2026-04-01T09:00:00Z",
  },
  {
    id: "cs-3",
    slug: "b2b-ai-automation",
    client_name: "Global Retail Group",
    industry: "Enterprise B2B",
    headline_metric: "40 hrs saved / week",
    challenge:
      "The marketing ops team was drowning in manual lead qualification and CRM data entry, delaying follow-up and letting warm leads go cold.",
    what_we_did:
      "We designed a custom AI workflow that qualifies inbound leads, enriches records, and routes them into the CRM automatically — with a human review step for edge cases.",
    results_data: [
      { label: "Hours saved / week", value: "40" },
      { label: "Lead response time", value: "-82%" },
      { label: "Data accuracy", value: "99%" },
    ],
    quote:
      "The AI tools they built saved us countless hours and significantly boosted ROI.",
    quote_author: "David Chen",
    quote_role: "VP of Marketing, Global Retail Group",
    published: true,
    created_at: "2026-03-01T09:00:00Z",
  },
];

/* ── Getters (Supabase-first, seed fallback) ─────────────── */

export async function getBlogPosts(): Promise<BlogPost[]> {
  const supabase = getServiceSupabase();
  if (supabase) {
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false });
    if (data && data.length) return data as BlogPost[];
  }
  return SEED_POSTS;
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const supabase = getServiceSupabase();
  if (supabase) {
    const { data } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();
    if (data) return data as BlogPost;
  }
  return SEED_POSTS.find((p) => p.slug === slug) ?? null;
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const supabase = getServiceSupabase();
  if (supabase) {
    const { data } = await supabase
      .from("case_studies")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    if (data && data.length) return data as CaseStudy[];
  }
  return SEED_CASE_STUDIES;
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const supabase = getServiceSupabase();
  if (supabase) {
    const { data } = await supabase
      .from("case_studies")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .maybeSingle();
    if (data) return data as CaseStudy;
  }
  return SEED_CASE_STUDIES.find((c) => c.slug === slug) ?? null;
}
