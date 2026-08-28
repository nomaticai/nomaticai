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
  // ───────────────── Marketing portfolio ─────────────────
  {
    id: "cs-pure-gold",
    slug: "pure-gold-jeweller",
    client_name: "Pure Gold Jeweller",
    industry: "Luxury Jewelry Retail",
    category: "Marketing",
    country: "India",
    url: "https://puregoldjeweller.com/",
    headline_metric: "₹2.8 Cr in online jewelry sales",
    challenge:
      "A luxury jeweller needed to turn seasonal wedding and festival demand into measurable online sales — without diluting a premium brand.",
    what_we_did:
      "Built the e-commerce store, ran Google Shopping and social, and layered influencer partnerships with festival and wedding-season campaign strategy.",
    scope_of_work: [
      "E-commerce Website Development",
      "Google Shopping Campaigns",
      "Social Media Marketing",
      "Influencer Partnerships",
      "Festival Campaign Strategy",
      "Wedding Season Marketing",
    ],
    results_narrative:
      "Increased online sales by 340% during wedding season. Achieved 5.8X ROAS on Google Shopping. Generated ₹2.8 Cr in online jewelry sales. Grew Instagram to 45K followers with 8.2% engagement.",
    results_data: [
      { label: "Online sales", value: "₹2.8 Cr" },
      { label: "Google Shopping ROAS", value: "5.8X" },
      { label: "Instagram followers", value: "45K" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-06-20T09:00:00Z",
  },
  {
    id: "cs-drystate",
    slug: "drystate-llc",
    client_name: "DryState LLC",
    industry: "Water Damage Restoration",
    category: "Marketing",
    country: "USA — DFW",
    url: "https://drystatellc.com/",
    headline_metric: "$215K restoration revenue in 90 days",
    challenge:
      "A water-damage restoration company needed to capture high-intent emergency demand and convert it into booked jobs, fast.",
    what_we_did:
      "Shipped a premium Apple-style redesign, ran emergency-response Google Ads with 24/7 call tracking, built a review strategy, and pursued insurance partnerships.",
    scope_of_work: [
      "Website Redesign (Premium Apple-Style)",
      "Emergency Response Marketing",
      "Google Ads for Water Damage",
      "Insurance Partnership Marketing",
      "Review Management Strategy",
      "24/7 Call Tracking Setup",
    ],
    results_narrative:
      "Achieved a 92% increase in emergency callouts. Generated $215K in restoration revenue in 90 days. Secured contracts with 3 major insurance providers. Maintained a 4.9-star rating with 140+ reviews.",
    results_data: [
      { label: "Revenue in 90 days", value: "$215K" },
      { label: "Emergency callouts", value: "+92%" },
      { label: "Rating", value: "4.9★ (140+)" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-06-10T09:00:00Z",
  },
  {
    id: "cs-livepure",
    slug: "livepure",
    client_name: "LivePure",
    industry: "E-commerce Platform",
    category: "Marketing",
    country: "India",
    url: "https://shoplivepure.com/",
    headline_metric: "₹15L revenue in 15 days",
    challenge:
      "A consumer brand wanted a rapid, profitable e-commerce launch across search, social and marketplace.",
    what_we_did:
      "Built the store and ran Google, Meta and Amazon Ads with content and SEO, managed on an AMC Shopify retainer.",
    scope_of_work: [
      "E-commerce Website Development",
      "Google Ads",
      "Meta Ads",
      "Amazon Ads",
      "Content Writing",
      "SEO",
      "Shopify Management (AMC)",
    ],
    results_narrative:
      "Generated revenue of ₹15L in 15 days on a total ad spend of ₹3L — a 5X return in the first two weeks.",
    results_data: [
      { label: "Revenue", value: "₹15L" },
      { label: "Ad spend", value: "₹3L" },
      { label: "Window", value: "15 days" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-05-28T09:00:00Z",
  },
  {
    id: "cs-truhealth",
    slug: "truhealth",
    client_name: "TruHealth",
    industry: "E-commerce Platform",
    category: "Marketing",
    country: "India",
    url: "https://www.truhealth.co.in/",
    headline_metric: "₹25K revenue in 7 days",
    challenge:
      "A health brand needed a fast-launching store and profitable acquisition from day one.",
    what_we_did:
      "Developed the e-commerce site and ran Google, Meta and Amazon Ads with content, SEO and AMC Shopify management.",
    scope_of_work: [
      "E-commerce Website Development",
      "Google Ads",
      "Meta Ads",
      "Amazon Ads",
      "Content Writing",
      "SEO",
      "Shopify Management (AMC)",
    ],
    results_narrative:
      "Generated revenue of ₹25K in 7 days with a total ad spend of ₹7.2K.",
    results_data: [
      { label: "Revenue", value: "₹25K" },
      { label: "Ad spend", value: "₹7.2K" },
      { label: "Window", value: "7 days" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-05-20T09:00:00Z",
  },
  {
    id: "cs-pixel-connection",
    slug: "the-pixel-connection",
    client_name: "The Pixel Connection",
    industry: "Full Digital Overhaul",
    category: "Marketing",
    country: "USA",
    url: "https://thepixelconnection.com/",
    headline_metric: "13 keywords ranked in 4 months",
    challenge:
      "An e-commerce brand needed a full digital overhaul and search visibility for its top-selling products.",
    what_we_did:
      "Rebuilt the e-commerce site and ran Google and Meta Ads, influencer marketing, content, SEO and local SEO.",
    scope_of_work: [
      "E-commerce Website Development",
      "Google Ads",
      "Meta Ads",
      "Influencer Marketing",
      "Content Writing",
      "SEO",
      "Local SEO",
    ],
    results_narrative:
      "Ranking improved for 13 keywords in 4 months across 6 top-selling products.",
    results_data: [
      { label: "Keywords up", value: "13" },
      { label: "Timeframe", value: "4 months" },
      { label: "Top products", value: "6" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-05-12T09:00:00Z",
  },
  {
    id: "cs-father-nature",
    slug: "father-nature-landscaping",
    client_name: "Father Nature Landscaping",
    industry: "Full Digital Overhaul",
    category: "Marketing",
    country: "USA",
    url: "https://fathernatureinc.com/",
    headline_metric: "2.3X ROAS in a high-competition niche",
    challenge:
      "A landscaping company needed profitable lead generation in a highly competitive local market.",
    what_we_did:
      "Developed the website and ran local SEO, social media marketing and Google Ads with tight tracking.",
    scope_of_work: [
      "Website Development",
      "Local SEO",
      "Social Media Marketing",
      "Google Ads",
    ],
    results_narrative:
      "Generated $11,525 in revenue on $4,100 of ad spend — a 2.3X ROAS in a high-competition industry.",
    results_data: [
      { label: "ROAS", value: "2.3X" },
      { label: "Revenue", value: "$11,525" },
      { label: "Ad spend", value: "$4,100" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-05-04T09:00:00Z",
  },
  {
    id: "cs-khwaab",
    slug: "khwaab-jaipur",
    client_name: "Khwaab Jaipur",
    industry: "Hospitality — Digital Marketing",
    category: "Marketing",
    country: "India",
    url: "https://khwaabjaipur.com/",
    headline_metric: "+93% follower growth in 6 months",
    challenge:
      "A hospitality brand wanted to grow its audience and direct bookings through organic social and local search.",
    what_we_did:
      "Created the website with booking-system integration, ran social media marketing, ad campaigns and local SEO.",
    scope_of_work: [
      "Website Creation",
      "Booking System Integration",
      "Social Media Marketing",
      "Ads Campaigns",
      "Local SEO",
    ],
    results_narrative:
      "Grew followers from 9.5K to 18.3K in 6 months — a 93% increase.",
    results_data: [
      { label: "Followers", value: "18.3K" },
      { label: "Growth", value: "+93%" },
      { label: "Timeframe", value: "6 months" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-04-26T09:00:00Z",
  },
  {
    id: "cs-amargarh",
    slug: "amargarh-resort-jodhpur",
    client_name: "Amargarh Resort Jodhpur",
    industry: "Hospitality — Digital Marketing",
    category: "Marketing",
    country: "India",
    url: "https://amargarhresort.com/",
    headline_metric: "Top 3 in Google Snack Pack",
    challenge:
      "A resort needed local visibility to drive direct bookings from high-intent searchers.",
    what_we_did:
      "Built the website with booking integration and ran social, ad campaigns and local SEO.",
    scope_of_work: [
      "Website Creation",
      "Booking System Integration",
      "Social Media Marketing",
      "Ads Campaigns",
      "Local SEO",
    ],
    results_narrative:
      "Ranking improved to Top 3 in the Google Snack Pack for target local searches.",
    results_data: [
      { label: "Local Pack", value: "Top 3" },
      { label: "Channel", value: "Google Snack Pack" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-04-18T09:00:00Z",
  },
  {
    id: "cs-duo-concepts",
    slug: "duo-concepts",
    client_name: "DUO Concepts",
    industry: "Full Digital Overhaul",
    category: "Marketing",
    country: "Canada",
    url: "https://duoconcepts.com/",
    headline_metric: "CAD$5,128 in a 4-day BFCM campaign",
    challenge:
      "An e-commerce brand wanted a full digital overhaul and a strong Black Friday / Cyber Monday push.",
    what_we_did:
      "Rebuilt the store and ran Google and Meta Ads, influencer marketing, content, SEO and local SEO.",
    scope_of_work: [
      "E-commerce Website Development",
      "Google Ads",
      "Meta Ads",
      "Influencer Marketing",
      "Content Writing",
      "SEO",
      "Local SEO",
    ],
    results_narrative:
      "Generated CAD$5,128 in revenue in 4 days during the Black Friday sale campaign.",
    results_data: [
      { label: "Revenue", value: "CAD$5,128" },
      { label: "Window", value: "4 days" },
      { label: "Campaign", value: "BFCM" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-04-10T09:00:00Z",
  },
  // ───────────────── Technical portfolio ─────────────────
  {
    id: "cs-syncloop",
    slug: "syncloop-ai",
    client_name: "Syncloop AI",
    industry: "Multi-Agent AI Platform for Fintech",
    category: "Technical",
    country: "USA",
    url: "https://syncloop.ai/",
    headline_metric: "240 qualified enterprise leads",
    challenge:
      "A fintech AI platform needed a brand, a digital presence and an enterprise pipeline built from the ground up.",
    what_we_did:
      "Developed the brand and positioning, designed and built the website on AWS, and ran LinkedIn outreach and product-marketing to generate enterprise leads.",
    scope_of_work: [
      "Brand Development & Positioning",
      "Website Design & Development",
      "LinkedIn Outreach Campaigns",
      "AWS Management and Setup",
      "Product Marketing Strategy",
      "Enterprise Lead Generation",
    ],
    results_narrative:
      "Built a complete brand identity and digital presence from the ground up. Generated 240 qualified enterprise leads. Secured 12 discovery calls with Series B–D fintech companies. Achieved a 24% LinkedIn connection acceptance rate.",
    results_data: [
      { label: "Qualified leads", value: "240" },
      { label: "Discovery calls", value: "12" },
      { label: "Accept rate", value: "24%" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-06-15T09:00:00Z",
  },
  {
    id: "cs-anytime-plumbing",
    slug: "anytime-plumbing-365",
    client_name: "Anytime Plumbing 365",
    industry: "Emergency Plumbing",
    category: "Technical",
    country: "USA — DFW",
    url: "https://anytimeplumbing365.com/",
    headline_metric: "7.1X ROAS on emergency campaigns",
    challenge:
      "An emergency plumbing service needed to dominate local search and convert urgent calls into booked jobs.",
    what_we_did:
      "Ran emergency Google Ads, built 3 landing pages, integrated call tracking, optimized local SEO, and shipped custom review software plus an app.",
    scope_of_work: [
      "Google Ads Emergency Campaigns",
      "Landing Page Development (3 Pages)",
      "Call Tracking Integration",
      "Local SEO Optimization",
      "Custom Review Software",
      "App Development",
    ],
    results_narrative:
      "Generated $128K in plumbing revenue on $18K ad spend (7.1X ROAS). Achieved #1 Google Local Pack ranking in 4 DFW cities. Drove 340+ emergency calls in 60 days at an average 67% call-to-booking rate.",
    results_data: [
      { label: "ROAS", value: "7.1X" },
      { label: "Revenue", value: "$128K" },
      { label: "Call-to-booking", value: "67%" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-06-05T09:00:00Z",
  },
  {
    id: "cs-wuhan-dingxin",
    slug: "wuhan-dingxin",
    client_name: "Wuhan Dingxin",
    industry: "Rice Mill Manufacturing",
    category: "Technical",
    country: "China",
    url: "https://whdingxinmachinery.com/",
    headline_metric: "$47K digital transformation",
    challenge:
      "A manufacturer needed an international presence and B2B pipeline to lead in Southeast Asian export markets.",
    what_we_did:
      "Ran a phased digital-transformation strategy with an international website, B2B lead generation, trade-show materials, export positioning and technical content translation.",
    scope_of_work: [
      "Digital Transformation Strategy",
      "International Website Development",
      "B2B Lead Generation Campaigns",
      "Trade Show Marketing Materials",
      "Export Market Positioning",
      "Technical Content Translation",
    ],
    results_narrative:
      "A $47K, 4-phase digital transformation in progress — positioning the company as an industry leader in Southeast Asian markets, with a sister-concern company onboarded.",
    results_data: [
      { label: "Project value", value: "$47K" },
      { label: "Phase roadmap", value: "4 phases" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-05-30T09:00:00Z",
  },
  {
    id: "cs-kuicko",
    slug: "kuicko",
    client_name: "KUICKO",
    industry: "Quick Commerce Platform",
    category: "Technical",
    country: "India",
    url: "https://www.kuicko.in/",
    headline_metric: "150 app installs at ₹23 CPI",
    challenge:
      "A quick-commerce startup needed a platform, an app and efficient user acquisition to launch.",
    what_we_did:
      "Delivered a phased digital-transformation with website and app development, custom algorithm design, Meta Ads and ongoing maintenance.",
    scope_of_work: [
      "Digital Transformation Strategy",
      "Website Development",
      "App Development",
      "Digital Marketing — Meta Ads",
      "Algorithm Design",
      "System Maintenance",
    ],
    results_narrative:
      "Generated 150 app installs in one month at a cost per install of ₹23. Phase 2 of the app launched with new updates.",
    results_data: [
      { label: "App installs", value: "150" },
      { label: "Cost per install", value: "₹23" },
      { label: "Status", value: "Phase 2 live" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-05-16T09:00:00Z",
  },
  {
    id: "cs-kleen",
    slug: "kleen",
    client_name: "KLEEN",
    industry: "On-Demand Service Platform",
    category: "Technical",
    country: "India",
    url: "https://kleenonline.vercel.app/",
    headline_metric: "4-phase digital transformation",
    challenge:
      "An on-demand services brand needed a full digital transformation — platform, app and go-to-market.",
    what_we_did:
      "Set the digital-transformation strategy and built the website and app with market positioning, digital marketing and system maintenance.",
    scope_of_work: [
      "Digital Transformation Strategy",
      "Website Development",
      "App Development",
      "Digital Marketing",
      "Market Positioning",
      "System Maintenance",
    ],
    results_narrative:
      "A 4-phase digital transformation in progress. Phase 1 of the app is built and awaiting Play Store upload.",
    results_data: [
      { label: "Phase roadmap", value: "4 phases" },
      { label: "Status", value: "Phase 1 app shipped" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-05-08T09:00:00Z",
  },
  {
    id: "cs-beach-view",
    slug: "beach-view-properties",
    client_name: "Beach View Properties",
    industry: "Hospitality — Website Development",
    category: "Technical",
    country: "USA",
    url: "https://beachviewhhi.com/",
    headline_metric: "$350 average daily booking value",
    challenge:
      "A hotel needed a website, brand and booking flow to start capturing direct reservations.",
    what_we_did:
      "Created the hotel website with booking-system integration, logo and brand guidelines, social media and offline marketing.",
    scope_of_work: [
      "Hotel Website Creation",
      "Booking System Integration",
      "Logo Design",
      "Brand Guidelines",
      "Social Media Creation",
      "Offline Marketing",
    ],
    results_narrative:
      "Generated 3 bookings over the first 9 days live, at an average order value of $350/day.",
    results_data: [
      { label: "Bookings", value: "3" },
      { label: "AOV / day", value: "$350" },
      { label: "Days live", value: "9" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-04-30T09:00:00Z",
  },
  {
    id: "cs-nextnudge",
    slug: "nextnudge",
    client_name: "NextNudge: AI Meeting Tasks",
    industry: "Task Management App",
    category: "Technical",
    country: "India",
    url: "https://play.google.com/store/apps/details?id=com.nextnudge.app",
    headline_metric: "Native app shipped to Play Store",
    challenge:
      "A productivity startup needed a native mobile app built and maintained end to end.",
    what_we_did:
      "Set the digital-transformation strategy, developed native apps for Play Store and iOS with custom algorithm design, and maintained them under AMC.",
    scope_of_work: [
      "Digital Transformation Strategy",
      "App Development",
      "AMC for App",
      "Native app for iOS and Play Store",
      "Algorithm Design",
    ],
    results_narrative:
      "Native app shipped to the Play Store with an iOS build in the same scope, maintained under an annual maintenance contract.",
    results_data: [
      { label: "Status", value: "Live on Play Store" },
      { label: "Support", value: "Under AMC" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-04-22T09:00:00Z",
  },
  {
    id: "cs-grocerybudget",
    slug: "grocerybudget",
    client_name: "GroceryBudget — Shopping List",
    industry: "Utility App",
    category: "Technical",
    country: "India",
    url: "https://play.google.com/store/apps/details?id=com.ynctry.grocerybudget",
    headline_metric: "Native app shipped to Play Store",
    challenge:
      "A utility app needed to be designed, built and maintained across Android and iOS.",
    what_we_did:
      "Set the strategy, developed native apps for Play Store and iOS with custom algorithm design, and maintained them under AMC.",
    scope_of_work: [
      "Digital Transformation Strategy",
      "App Development",
      "AMC for App",
      "Native app for iOS and Play Store",
      "Algorithm Design",
    ],
    results_narrative:
      "Native app shipped to the Play Store with an iOS build in the same scope, maintained under an annual maintenance contract.",
    results_data: [
      { label: "Status", value: "Live on Play Store" },
      { label: "Support", value: "Under AMC" },
    ],
    quote: null,
    quote_author: null,
    quote_role: null,
    published: true,
    created_at: "2026-04-14T09:00:00Z",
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
