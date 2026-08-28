export const SITE = {
  name: "Nomatic AI",
  description:
    "Nomatic AI is a full-stack digital marketing and technology agency — digital marketing, web & e-commerce, app & software development, AI & automation, and cloud & infrastructure for global brands.",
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
    { label: "Digital Marketing", href: "/services/digital-marketing" },
    { label: "Web & E-commerce", href: "/services/web-ecommerce" },
    { label: "App & Software Dev", href: "/services/app-software" },
    { label: "AI & Automation", href: "/services/ai-automation" },
    { label: "Cloud & Infrastructure", href: "/services/cloud-infrastructure" },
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

export type SubService = {
  name: string;
  includes: string;
  pricing: string;
  timeline: string;
};

export type Service = {
  slug: string;
  name: string;
  icon: string; // material symbol name
  tagline: string;
  description: string;
  outcomes: string[];
  /** Every individual service offered under this category. */
  subservices: SubService[];
};

export const SERVICES: Service[] = [
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    icon: "campaign",
    tagline: "Full-funnel marketing that reports on revenue, not impressions.",
    description:
      "Paid, organic and foundation work across search, social, marketplace and local — every engagement tracked against revenue from day one. From Google, Meta and Amazon Ads to SEO, content, brand and automation, we run the channels that move your pipeline.",
    outcomes: [
      "Revenue reported per channel, campaign by campaign",
      "Higher ROAS from disciplined creative and audience testing",
      "Compounding organic, social and local visibility",
    ],
    subservices: [
      { name: "SEO Audit & Recovery", includes: "Technical audit, page-wise analysis, recovery roadmap, competitive analysis", pricing: "Project-based", timeline: "2–3 weeks" },
      { name: "Google Ads Management", includes: "Campaign strategy, setup, daily optimization, monthly reporting", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Meta Ads (Facebook/Instagram)", includes: "Ad strategy, creative development, audience targeting, weekly optimization", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Performance Marketing", includes: "ROI-focused campaigns, conversion tracking, optimization, performance reporting", pricing: "Retainer / Performance-based", timeline: "Ongoing" },
      { name: "Programmatic Ads", includes: "Programmatic media buying, audience targeting, real-time bidding, optimization", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Amazon Ads Management", includes: "Amazon DSP setup, Sponsored Products/Brands, optimization, performance reports", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "E-commerce Ads", includes: "Product ads, shopping campaigns, conversion optimization, sales tracking", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Social Media Organic Marketing", includes: "Content strategy, daily posts, engagement, community building, growth tracking", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Content Marketing", includes: "Blog strategy, 4–8 posts/month, keyword optimization, performance tracking", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "LinkedIn B2B Strategy", includes: "Content calendar, paid campaigns, lead management, monthly reports", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Local SEO & GMB", includes: "GMB setup/optimization, local citations, review management, local content", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "YouTube Channel Optimization", includes: "Channel setup, video strategy, playlist optimization, YouTube Ads management", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "SMS & WhatsApp Marketing", includes: "Campaign templates, automation setup, performance tracking", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Community Management", includes: "Daily posts, engagement, moderation, monthly reporting", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Influencer Marketing", includes: "Influencer strategy, outreach, campaign management, performance tracking", pricing: "Project-based / Retainer", timeline: "Varies" },
      { name: "Brand Positioning & Messaging", includes: "Brand guidelines, messaging framework, positioning statement", pricing: "Project-based", timeline: "3–4 weeks" },
      { name: "Marketing Automation", includes: "Workflow setup, integration, documentation, training", pricing: "Project-based", timeline: "2–3 weeks" },
      { name: "Webinar Strategy & Execution", includes: "Planning, promotion, landing page, live hosting, follow-up automation", pricing: "Project-based", timeline: "2–4 weeks" },
    ],
  },
  {
    slug: "web-ecommerce",
    name: "Web & E-commerce",
    icon: "shopping_cart",
    tagline: "Fast, conversion-focused websites and stores built to scale.",
    description:
      "Custom sites, Shopify stores, landing pages and progressive web apps engineered for performance and SEO — plus redesigns, migrations and speed optimization to keep them fast long after launch.",
    outcomes: [
      "Fast, mobile-first experiences that convert",
      "Stores and sites your team can actually run",
      "SEO preserved through redesigns and migrations",
    ],
    subservices: [
      { name: "Custom Website Development", includes: "Fully functional responsive website, domain setup, hosting, source code", pricing: "Project-based", timeline: "4–8 weeks" },
      { name: "Shopify Store Development", includes: "Live store, customized theme, product database, apps integration, training", pricing: "Project-based", timeline: "2–4 weeks" },
      { name: "Landing Page Creation", includes: "Optimized landing page, mobile responsive, conversion tracking", pricing: "Project-based", timeline: "1–2 weeks" },
      { name: "Website Redesign", includes: "Redesigned website, improved performance, SEO preservation", pricing: "Project-based", timeline: "3–6 weeks" },
      { name: "Progressive Web App (PWA)", includes: "PWA with offline capabilities, push notifications, installable app", pricing: "Project-based", timeline: "4–6 weeks" },
      { name: "Website Performance Optimization", includes: "Optimized website, CDN setup, performance report, monitoring", pricing: "Project-based", timeline: "2–3 weeks" },
      { name: "Website Migration & Infrastructure", includes: "Migrated website, zero-downtime deployment, SSL, DNS setup", pricing: "Project-based", timeline: "1–2 weeks" },
    ],
  },
  {
    slug: "app-software",
    name: "App & Software Development",
    icon: "code_blocks",
    tagline: "Native apps, web platforms and custom software, shipped in phases.",
    description:
      "iOS, Android and cross-platform apps, SaaS platforms, custom software and the APIs and databases underneath — delivered in numbered phases, each with its own scope and sign-off, and maintained under AMC after launch.",
    outcomes: [
      "Production apps live on the App Store and Play Store",
      "Scalable architecture with documentation and AMC",
      "Legacy systems modernized with zero downtime",
    ],
    subservices: [
      { name: "iOS App Development", includes: "Published iOS app, source code, documentation, App Store listing", pricing: "Project-based", timeline: "6–12 weeks" },
      { name: "Android App Development", includes: "Published Android app, source code, documentation, Play Store listing", pricing: "Project-based", timeline: "6–12 weeks" },
      { name: "Cross-Platform App Development", includes: "iOS + Android apps, source code, documentation, store listings", pricing: "Project-based", timeline: "8–12 weeks" },
      { name: "Web App Development", includes: "Deployed web app, source code, documentation, hosting setup", pricing: "Project-based", timeline: "4–8 weeks" },
      { name: "Custom Software Development", includes: "Deployed software, source code, documentation, training, 6-month AMC", pricing: "Project-based", timeline: "8–16 weeks" },
      { name: "SaaS Platform Development", includes: "Deployed SaaS, admin panel, user documentation, API documentation", pricing: "Project-based", timeline: "12–20 weeks" },
      { name: "API Development & Integration", includes: "Documented API, integration testing, deployment, API documentation", pricing: "Project-based", timeline: "2–4 weeks" },
      { name: "Database Design & Optimization", includes: "Optimized database, documentation, backup procedures, monitoring", pricing: "Project-based / Retainer", timeline: "2–4 weeks" },
      { name: "Legacy System Modernization", includes: "Modernized system, data migration, zero-downtime deployment", pricing: "Project-based", timeline: "8–16 weeks" },
      { name: "Software Maintenance & AMC", includes: "Regular updates, security patches, 24/7 support, detailed reporting", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Third-party API Integration", includes: "Integrated APIs, error handling, documentation, testing", pricing: "Project-based", timeline: "1–2 weeks" },
      { name: "Custom Integration Development", includes: "Integration layer, data transformation, testing, documentation", pricing: "Project-based", timeline: "2–4 weeks" },
    ],
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    icon: "smart_toy",
    tagline: "Custom AI agents and automations that remove manual work.",
    description:
      "Multi-agent AI systems, chatbots, ML models, NLP and robotic process automation — plus AI-powered content engines and marketing automation that compound your team's output instead of replacing its judgment.",
    outcomes: [
      "Hours saved every week on repetitive work",
      "Proprietary AI systems competitors can't buy off the shelf",
      "Faster response and qualification for inbound",
    ],
    subservices: [
      { name: "AI Agent Creation", includes: "Trained AI agent, integration setup, monitoring dashboard, documentation", pricing: "Project-based", timeline: "3–6 weeks" },
      { name: "Chatbot Development", includes: "Deployed chatbot, conversation flows, knowledge base, analytics", pricing: "Project-based", timeline: "2–4 weeks" },
      { name: "Marketing Automation Workflows", includes: "Automated workflows, process documentation, training, monitoring", pricing: "Project-based / Retainer", timeline: "2–3 weeks" },
      { name: "Machine Learning Model Development", includes: "Trained model, API endpoint, documentation, performance metrics", pricing: "Project-based", timeline: "4–8 weeks" },
      { name: "AI-Powered Content Generation", includes: "Content assets, image/video library, content calendar, prompt library", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Natural Language Processing (NLP)", includes: "NLP model, API, documentation, integration support", pricing: "Project-based", timeline: "4–8 weeks" },
      { name: "Process Automation (RPA)", includes: "Automated bots, documentation, monitoring, training", pricing: "Project-based / Retainer", timeline: "4–8 weeks" },
    ],
  },
  {
    slug: "cloud-infrastructure",
    name: "Cloud & Infrastructure",
    icon: "cloud",
    tagline: "AWS, DevOps and the reliable infrastructure underneath.",
    description:
      "AWS setup, optimization and migration, CI/CD pipelines and disaster recovery — the cloud foundation your platforms and apps run on, monitored, cost-optimized and handled under AMC after launch.",
    outcomes: [
      "Reliable, cost-optimized cloud infrastructure",
      "Automated CI/CD and faster, safer releases",
      "Tested backups and disaster recovery",
    ],
    subservices: [
      { name: "AWS Setup & Configuration", includes: "Configured AWS infrastructure, documentation, monitoring setup", pricing: "Project-based", timeline: "2–4 weeks" },
      { name: "AWS Optimization & Management", includes: "Optimized infrastructure, cost reduction report, ongoing management", pricing: "Monthly Retainer", timeline: "Ongoing" },
      { name: "Cloud Migration Services", includes: "Migrated infrastructure, zero-downtime deployment, documentation", pricing: "Project-based", timeline: "4–8 weeks" },
      { name: "DevOps Setup & CI/CD Pipeline", includes: "Automated CI/CD pipeline, deployment documentation, team training", pricing: "Project-based / Retainer", timeline: "2–4 weeks" },
      { name: "Disaster Recovery & Backup", includes: "Backup setup, disaster recovery plan, tested procedures", pricing: "Project-based / Retainer", timeline: "2–4 weeks" },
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
