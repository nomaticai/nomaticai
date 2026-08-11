// Isomorphic definitions for Claude-powered tools.
// Field configs render the form (client); buildUser/system run in the API route.

export type FieldType = "text" | "textarea" | "select" | "number";

export type ToolField = {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  options?: string[];
  helper?: string;
  defaultValue?: string;
};

export type OutputKind = "markdown" | "text" | "code" | "json";

export type AiToolDef = {
  slug: string;
  fields: ToolField[];
  system: string;
  buildUser: (v: Record<string, string>) => string;
  output: OutputKind;
  maxTokens?: number;
  temperature?: number;
  cta?: string;
};

const val = (v: Record<string, string>, k: string) => (v[k] ?? "").trim();

export const AI_TOOLS: Record<string, AiToolDef> = {
  "reel-script-generator": {
    slug: "reel-script-generator",
    output: "markdown",
    cta: "Generate script",
    fields: [
      { name: "topic", label: "Topic / product", type: "text", required: true, placeholder: "e.g. A new eco-friendly water bottle" },
      { name: "platform", label: "Platform", type: "select", options: ["Instagram Reels", "TikTok", "YouTube Shorts"], defaultValue: "Instagram Reels" },
      { name: "duration", label: "Duration", type: "select", options: ["15s", "30s", "60s"], defaultValue: "30s" },
      { name: "tone", label: "Tone", type: "select", options: ["Energetic", "Educational", "Funny", "Aspirational"], defaultValue: "Energetic" },
    ],
    system:
      "You are a senior short-form video scriptwriter. Write concise, high-retention scripts with a strong hook in the first 2 seconds. Use clear beats with on-screen text and voiceover cues. Return Markdown.",
    buildUser: (v) =>
      `Write a ${val(v, "duration")} ${val(v, "platform")} script about: ${val(v, "topic")}. Tone: ${val(v, "tone")}. Structure it as: Hook, Body (2-4 beats with visual + VO), and a Call To Action. Keep the total spoken words within the duration.`,
    maxTokens: 900,
  },
  "caption-writer": {
    slug: "caption-writer",
    output: "markdown",
    cta: "Write captions",
    fields: [
      { name: "topic", label: "What is the post about?", type: "textarea", required: true, placeholder: "e.g. Launch of our AI analytics dashboard" },
      { name: "tone", label: "Tone", type: "select", options: ["Professional", "Hinglish", "Funny", "Aspirational"], defaultValue: "Professional" },
      { name: "platform", label: "Platform", type: "select", options: ["Instagram", "LinkedIn", "X / Twitter", "Facebook"], defaultValue: "Instagram" },
    ],
    system:
      "You are an expert social media copywriter. Write scroll-stopping captions with a clear hook, value, and CTA. Match the requested tone precisely. For Hinglish, blend natural Hindi + English as used by Indian creators. Return Markdown with 3 caption options.",
    buildUser: (v) =>
      `Write 3 ${val(v, "tone")} caption options for a ${val(v, "platform")} post about: ${val(v, "topic")}. Include tasteful emojis and a call to action for each. Add a short line of 3-5 relevant hashtags under each.`,
    maxTokens: 800,
  },
  "hashtag-generator": {
    slug: "hashtag-generator",
    output: "markdown",
    cta: "Generate hashtags",
    fields: [
      { name: "topic", label: "Topic / niche", type: "text", required: true, placeholder: "e.g. sustainable fashion" },
      { name: "platform", label: "Platform", type: "select", options: ["Instagram", "TikTok", "LinkedIn", "X / Twitter"], defaultValue: "Instagram" },
    ],
    system:
      "You are a social growth strategist. Produce a balanced hashtag set mixing broad, niche, and branded tags to maximize reach without shadowban risk. Return Markdown grouped by Broad / Niche / Branded, plus a single copy-paste line.",
    buildUser: (v) =>
      `Generate an optimized hashtag set for ${val(v, "platform")} on the topic: ${val(v, "topic")}. Provide ~20 hashtags grouped by reach tier and a final copy-paste line.`,
    maxTokens: 500,
  },
  "hook-generator": {
    slug: "hook-generator",
    output: "markdown",
    cta: "Generate hooks",
    fields: [
      { name: "topic", label: "Topic", type: "text", required: true, placeholder: "e.g. Why most SEO audits are useless" },
      { name: "platform", label: "Platform", type: "select", options: ["Instagram/TikTok", "LinkedIn", "YouTube", "Blog/Email"], defaultValue: "Instagram/TikTok" },
    ],
    system:
      "You are a viral copywriter. Generate scroll-stopping hooks using proven angles: curiosity gap, contrarian, outcome-driven, listicle, and story. Return a numbered Markdown list of 10 hooks.",
    buildUser: (v) =>
      `Generate 10 distinct scroll-stopping hooks for ${val(v, "platform")} about: ${val(v, "topic")}. Label the angle used for each in parentheses.`,
    maxTokens: 600,
  },
  "ad-copy-generator": {
    slug: "ad-copy-generator",
    output: "markdown",
    cta: "Generate ad copy",
    fields: [
      { name: "product", label: "Product / service", type: "text", required: true, placeholder: "e.g. AI-powered CRM for agencies" },
      { name: "audience", label: "Target audience", type: "text", placeholder: "e.g. marketing agency owners" },
      { name: "offer", label: "Key offer / USP", type: "text", placeholder: "e.g. 14-day free trial, setup in minutes" },
    ],
    system:
      "You are a performance marketer writing Google Responsive Search Ads. Return Markdown with 12 headlines (<=30 chars each) and 4 descriptions (<=90 chars each), respecting character limits. Note the character count after each line.",
    buildUser: (v) =>
      `Write RSA ad copy for: ${val(v, "product")}. Audience: ${val(v, "audience") || "general"}. Offer/USP: ${val(v, "offer") || "n/a"}. Provide 12 headlines and 4 descriptions within Google's character limits.`,
    maxTokens: 900,
  },
  "meta-title-description-generator": {
    slug: "meta-title-description-generator",
    output: "markdown",
    cta: "Generate meta tags",
    fields: [
      { name: "page", label: "Page / topic", type: "text", required: true, placeholder: "e.g. Best running shoes for flat feet" },
      { name: "keyword", label: "Primary keyword", type: "text", placeholder: "e.g. running shoes flat feet" },
      { name: "brand", label: "Brand name (optional)", type: "text", placeholder: "e.g. StrideLab" },
    ],
    system:
      "You are an SEO specialist. Generate 3 meta title (<=60 chars) and meta description (<=155 chars) pairs that are keyword-aware and click-worthy. Note the character count after each. Return Markdown.",
    buildUser: (v) =>
      `Generate 3 SEO meta title + description options for a page about: ${val(v, "page")}. Primary keyword: ${val(v, "keyword") || "infer it"}. Brand: ${val(v, "brand") || "none"}. Respect length limits and show character counts.`,
    maxTokens: 600,
  },
  "schema-markup-generator": {
    slug: "schema-markup-generator",
    output: "code",
    cta: "Generate JSON-LD",
    fields: [
      { name: "type", label: "Schema type", type: "select", required: true, options: ["Organization", "LocalBusiness", "Article", "Product", "FAQPage", "BreadcrumbList", "Event"], defaultValue: "Organization" },
      { name: "details", label: "Details", type: "textarea", required: true, placeholder: "Describe the entity: names, URLs, prices, questions & answers, etc." },
    ],
    system:
      "You are a technical SEO. Output ONLY a single valid JSON-LD object wrapped in a <script type=\"application/ld+json\"> tag. No commentary, no markdown fences. Ensure it validates against schema.org.",
    buildUser: (v) =>
      `Generate ${val(v, "type")} JSON-LD structured data from these details: ${val(v, "details")}. Output only the <script> tag.`,
    maxTokens: 900,
    temperature: 0.2,
  },
  "content-calendar-generator": {
    slug: "content-calendar-generator",
    output: "markdown",
    cta: "Build my calendar",
    fields: [
      { name: "business", label: "Business / niche", type: "text", required: true, placeholder: "e.g. B2B SaaS for HR teams" },
      { name: "channels", label: "Channels", type: "text", placeholder: "e.g. LinkedIn, Blog, Newsletter" },
      { name: "goal", label: "Primary goal", type: "select", options: ["Brand awareness", "Lead generation", "Community", "Product education"], defaultValue: "Lead generation" },
    ],
    system:
      "You are a content strategist. Produce a 4-week content calendar as a Markdown table with columns: Week, Day, Channel, Format, Topic/Hook. Balance formats and align to the goal.",
    buildUser: (v) =>
      `Create a 4-week content calendar for: ${val(v, "business")}. Channels: ${val(v, "channels") || "Blog, LinkedIn, Instagram"}. Goal: ${val(v, "goal")}. Return a Markdown table plus 3 pillar themes.`,
    maxTokens: 1400,
  },
  "brand-voice-quiz": {
    slug: "brand-voice-quiz",
    output: "markdown",
    cta: "Build my voice guide",
    fields: [
      { name: "brand", label: "Brand name", type: "text", required: true, placeholder: "e.g. Nomatic AI" },
      { name: "personality", label: "Pick 3 traits", type: "text", required: true, placeholder: "e.g. bold, technical, witty" },
      { name: "audience", label: "Audience", type: "text", placeholder: "e.g. startup founders" },
      { name: "avoid", label: "Words/vibes to avoid", type: "text", placeholder: "e.g. corporate jargon, hype" },
    ],
    system:
      "You are a brand strategist. Produce a concise mini brand voice guide in Markdown: Voice summary, 3 tone traits (with do/don't), vocabulary do's & don'ts, and 2 example rewrites of a generic sentence in the brand voice.",
    buildUser: (v) =>
      `Create a mini brand voice guide for ${val(v, "brand")}. Desired traits: ${val(v, "personality")}. Audience: ${val(v, "audience") || "general"}. Avoid: ${val(v, "avoid") || "none"}.`,
    maxTokens: 1000,
  },
  "tech-stack-recommender": {
    slug: "tech-stack-recommender",
    output: "markdown",
    cta: "Recommend a stack",
    fields: [
      { name: "project", label: "Describe your project", type: "textarea", required: true, placeholder: "e.g. A marketplace with payments, real-time chat, and mobile apps" },
      { name: "team", label: "Team experience", type: "select", options: ["Non-technical / no-code", "Junior", "Mid", "Senior"], defaultValue: "Mid" },
      { name: "priority", label: "Top priority", type: "select", options: ["Speed to market", "Scale", "Low cost", "Developer experience"], defaultValue: "Speed to market" },
    ],
    system:
      "You are a pragmatic CTO. Recommend a concrete technology stack in Markdown grouped by Frontend, Backend, Database, Auth, Hosting, and Extras. For each, name the tool and one-line rationale. End with a short 'Why this stack' summary tuned to the stated priority.",
    buildUser: (v) =>
      `Recommend a tech stack for this project: ${val(v, "project")}. Team level: ${val(v, "team")}. Priority: ${val(v, "priority")}.`,
    maxTokens: 1000,
  },
};

export function getAiTool(slug: string): AiToolDef | undefined {
  return AI_TOOLS[slug];
}
