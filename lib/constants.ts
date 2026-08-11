export const SITE = {
  name: "Nomatic AI",
  description:
    "Nomatic AI is a full-stack digital marketing and technology agency — SEO, paid media, content, web & app development, and AI automation for global brands.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nomatic.ai",
  email: "hello@nomatic.ai",
  bookingUrl: "/book-a-meeting",
} as const;

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Services", href: "/services" },
  { label: "AI Tools", href: "/ai-tools" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export const FOOTER_LINKS = {
  Services: [
    { label: "SEO", href: "/services/seo" },
    { label: "Paid Media", href: "/services/paid-media" },
    { label: "Content", href: "/services/content-marketing" },
    { label: "Web/App Dev", href: "/services/web-app-development" },
    { label: "AI Automation", href: "/services/ai-automation" },
  ],
  Tools: [
    { label: "Budget Calculator", href: "/ai-tools/ads-budget-calculator" },
    { label: "Script Generator", href: "/ai-tools/reel-script-generator" },
    { label: "SEO Auditor", href: "/ai-tools/seo-website-auditor" },
    { label: "Tool Hub", href: "/ai-tools" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookies", href: "/cookies" },
  ],
};

export type Service = {
  slug: string;
  name: string;
  icon: string; // material symbol name
  tagline: string;
  description: string;
  outcomes: string[];
  deliverables: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "seo",
    name: "SEO",
    icon: "search_insights",
    tagline: "Data-driven search strategies that capture high-intent demand.",
    description:
      "We combine technical SEO, programmatic content, and entity-based topical authority to move brands from page two to category leadership — engineered around the searches that actually convert.",
    outcomes: [
      "Higher rankings on high-intent commercial keywords",
      "Compounding organic traffic that lowers blended CAC",
      "Technical foundations that keep Core Web Vitals in the green",
    ],
    deliverables: [
      "Technical audit & Core Web Vitals remediation",
      "Keyword & topical authority mapping",
      "Programmatic + editorial content clusters",
      "Digital PR & authoritative link acquisition",
      "Monthly reporting tied to pipeline, not vanity metrics",
    ],
  },
  {
    slug: "paid-media",
    name: "Paid Media",
    icon: "campaign",
    tagline: "Precision targeting across platforms to maximize ROAS.",
    description:
      "Full-funnel paid media across Google, Meta, LinkedIn, and emerging channels — with AI-driven creative testing that finds your winning angles faster and reallocates spend before the market moves.",
    outcomes: [
      "Improved ROAS through disciplined creative testing",
      "Lower CPA via audience & bid optimization",
      "Scalable acquisition without diminishing returns",
    ],
    deliverables: [
      "Account structure & tracking foundation",
      "Full-funnel campaign architecture",
      "AI-assisted creative & angle testing",
      "Bid, budget & audience optimization",
      "Incrementality-aware performance reporting",
    ],
  },
  {
    slug: "content-marketing",
    name: "Content Marketing",
    icon: "edit_document",
    tagline: "Compelling narratives that engage and convert your audience.",
    description:
      "Strategy-led content that earns trust and drives pipeline — editorial, social, video scripts, and thought leadership produced at velocity by senior strategists augmented with AI.",
    outcomes: [
      "Brand authority that shortens sales cycles",
      "Consistent, on-brand publishing at scale",
      "Content that ranks and converts, not just fills a calendar",
    ],
    deliverables: [
      "Content strategy & editorial calendar",
      "SEO-aligned long-form & pillar content",
      "Short-form & social scripts",
      "Thought-leadership ghostwriting",
      "Performance & engagement analytics",
    ],
  },
  {
    slug: "web-app-development",
    name: "Web & App Development",
    icon: "code_blocks",
    tagline: "High-performance digital experiences built for scale.",
    description:
      "Fast, accessible, conversion-focused websites and applications built on modern stacks (Next.js, Supabase, edge infrastructure) — engineered to load instantly and rank well out of the box.",
    outcomes: [
      "Sub-2.5s LCP experiences that convert",
      "Scalable architecture your team can maintain",
      "SEO-ready builds with structured data baked in",
    ],
    deliverables: [
      "Design system & component library",
      "Next.js / headless builds",
      "Supabase / API & database engineering",
      "Core Web Vitals performance tuning",
      "CMS & analytics integration",
    ],
  },
  {
    slug: "ai-automation",
    name: "AI Automation",
    icon: "smart_toy",
    tagline: "Streamlined workflows and intelligent customer interactions.",
    description:
      "We design and ship custom AI systems — lead qualification, content engines, support agents, and internal automations — that remove manual work and compound your team's output.",
    outcomes: [
      "Dozens of hours saved per week on manual work",
      "Faster response and qualification for inbound leads",
      "Proprietary AI systems that competitors can't buy off the shelf",
    ],
    deliverables: [
      "Automation opportunity audit",
      "Custom AI agents & workflows (Claude API)",
      "CRM & tooling integrations",
      "Content & reporting automation",
      "Ongoing monitoring & optimization",
    ],
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export type ToolCategory = "Calculator" | "Content" | "SEO" | "Strategy";
export type ToolType = "client" | "ai" | "hybrid";

export type Tool = {
  slug: string;
  name: string;
  icon: string;
  category: ToolCategory;
  type: ToolType;
  short: string;
  description: string;
  gated?: boolean; // requires email capture
  popular?: boolean;
};

export const TOOLS: Tool[] = [
  // Client-side calculators
  {
    slug: "ads-budget-calculator",
    name: "Ads Budget Calculator",
    icon: "calculate",
    category: "Calculator",
    type: "client",
    short: "Forecast spend, clicks & conversions for Google/Meta.",
    description:
      "Model your Google or Meta Ads budget: enter target conversions, CPC and conversion rate to see required spend, clicks, and projected results instantly.",
    popular: true,
  },
  {
    slug: "roas-calculator",
    name: "ROAS / Break-even Calculator",
    icon: "trending_up",
    category: "Calculator",
    type: "client",
    short: "Find break-even ROAS and true campaign profitability.",
    description:
      "Enter revenue, ad spend and margins to calculate ROAS, break-even ROAS, and profit — so you know exactly where a campaign becomes profitable.",
  },
  {
    slug: "marketing-budget-allocator",
    name: "Marketing Budget Allocator",
    icon: "pie_chart",
    category: "Calculator",
    type: "client",
    short: "Split a monthly budget across channels intelligently.",
    description:
      "Allocate your total marketing budget across SEO, paid media, content, and automation based on your growth stage and goals.",
  },
  {
    slug: "website-cost-estimator",
    name: "Website Cost Estimator",
    icon: "request_quote",
    category: "Calculator",
    type: "client",
    short: "Estimate the cost of your website or app build.",
    description:
      "Answer a few questions about pages, features, and complexity to get a realistic budget range for your next website or app build.",
  },
  {
    slug: "ai-automation-roi-calculator",
    name: "AI Automation ROI Calculator",
    icon: "savings",
    category: "Calculator",
    type: "client",
    short: "Quantify hours & money saved by automating a workflow.",
    description:
      "Estimate the ROI of automating a repetitive workflow: enter time spent, hourly cost and volume to see weekly hours and dollars recovered.",
  },
  {
    slug: "website-speed-snapshot",
    name: "Website Speed & Core Web Vitals",
    icon: "speed",
    category: "SEO",
    type: "hybrid",
    short: "Check Core Web Vitals via Google PageSpeed.",
    description:
      "Run a live Core Web Vitals and performance snapshot of any URL using Google PageSpeed Insights, with plain-English guidance on what to fix first.",
  },
  // Claude API-powered
  {
    slug: "reel-script-generator",
    name: "Reel / Short Script Generator",
    icon: "movie",
    category: "Content",
    type: "ai",
    short: "Generate short-form video scripts in seconds.",
    description:
      "Create hook-driven scripts for Reels, Shorts and TikTok — structured with a hook, body beats, and a call to action, ready to shoot.",
  },
  {
    slug: "caption-writer",
    name: "Caption Writer",
    icon: "chat",
    category: "Content",
    type: "ai",
    short: "On-brand social captions with a tone selector.",
    description:
      "Generate social media captions in your chosen tone — professional, Hinglish, funny, or aspirational — complete with emojis and a CTA.",
  },
  {
    slug: "hashtag-generator",
    name: "Hashtag Generator",
    icon: "tag",
    category: "Content",
    type: "ai",
    short: "Relevant, reach-optimized hashtag sets.",
    description:
      "Generate a balanced mix of broad, niche, and branded hashtags tuned to your topic and platform to maximize reach.",
  },
  {
    slug: "hook-generator",
    name: "Hook Generator",
    icon: "bolt",
    category: "Content",
    type: "ai",
    short: "Scroll-stopping opening lines for any post.",
    description:
      "Generate a batch of scroll-stopping hooks for your topic and platform, using proven curiosity, contrarian, and outcome-driven angles.",
  },
  {
    slug: "ad-copy-generator",
    name: "Ad Copy Generator",
    icon: "ads_click",
    category: "Content",
    type: "ai",
    short: "RSA-style headlines & descriptions that convert.",
    description:
      "Generate responsive search ad variants — multiple headlines and descriptions — tailored to your product, audience, and offer.",
  },
  {
    slug: "meta-title-description-generator",
    name: "Meta Title & Description Generator",
    icon: "title",
    category: "SEO",
    type: "ai",
    short: "Click-worthy, length-safe SEO meta tags.",
    description:
      "Generate optimized meta titles and descriptions for any page — length-safe, keyword-aware, and written to earn the click.",
  },
  {
    slug: "schema-markup-generator",
    name: "Schema Markup Generator",
    icon: "data_object",
    category: "SEO",
    type: "ai",
    short: "Valid JSON-LD structured data, instantly.",
    description:
      "Generate valid JSON-LD structured data (Organization, Article, Product, FAQ and more) ready to paste into your site's <head>.",
  },
  {
    slug: "content-calendar-generator",
    name: "Content Calendar Generator",
    icon: "calendar_month",
    category: "Strategy",
    type: "ai",
    short: "A full month of content ideas, mapped out.",
    description:
      "Generate a structured monthly content calendar with themes, formats, and hooks tailored to your brand and channels.",
    gated: true,
  },
  {
    slug: "brand-voice-quiz",
    name: "Brand Voice / Tone Quiz",
    icon: "record_voice_over",
    category: "Strategy",
    type: "ai",
    short: "A mini brand voice guide from a short quiz.",
    description:
      "Answer a few questions and get a mini brand voice guide — tone traits, do's and don'ts, and example copy in your voice.",
  },
  {
    slug: "tech-stack-recommender",
    name: "Tech Stack Recommender",
    icon: "developer_board",
    category: "Strategy",
    type: "ai",
    short: "Get a recommended stack for your project.",
    description:
      "Describe your project and constraints to receive a recommended technology stack with rationale for frontend, backend, data, and hosting.",
  },
  // Hybrid
  {
    slug: "seo-website-auditor",
    name: "SEO Website Auditor",
    icon: "troubleshoot",
    category: "SEO",
    type: "hybrid",
    short: "Crawl + AI-scored on-page SEO report.",
    description:
      "Enter a URL and we fetch on-page signals, run a Core Web Vitals check, and use AI to produce a scored summary with your top issues to fix.",
    gated: true,
    popular: true,
  },
];

export function getTool(slug: string) {
  return TOOLS.find((t) => t.slug === slug);
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  "Calculator",
  "Content",
  "SEO",
  "Strategy",
];

/** Free generations allowed before email capture is required. */
export const FREE_GENERATION_LIMIT = 5;
