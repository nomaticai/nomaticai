import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ScrollReveal } from "@/components/primitives/ScrollReveal";
import { CountUp } from "@/components/primitives/CountUp";
import { Testimonials } from "@/components/home/Testimonials";
import { SERVICES, SITE } from "@/lib/constants";

const STATS = [
  { target: 25, suffix: "+", label: "Active Clients" },
  { target: 4, suffix: "", label: "Countries" },
  { target: 10, suffix: "+", label: "AI Tools Built" },
  { target: 3.2, suffix: "x", label: "Avg ROAS", decimals: 1 },
];

const MARQUEE = [
  "Global Brand",
  "Tech Innovators",
  "Enterprise Solutions",
  "Future Corp",
  "AI Systems",
];

const CASE_PREVIEWS = [
  {
    tag: "Luxury Jewelry · India",
    value: 5.8,
    decimals: 1,
    suffix: "X",
    unit: "Google Shopping ROAS",
    color: "text-nomatic-mint",
    bar: "bg-nomatic-mint",
    body: "₹2.8 Cr in online jewelry sales, +340% during wedding season, and Instagram grown to 45K followers.",
    slug: "pure-gold-jeweller",
  },
  {
    tag: "Emergency Plumbing · USA",
    value: 7.1,
    decimals: 1,
    suffix: "X",
    unit: "ROAS on $18K spend",
    color: "text-nomatic-navy",
    bar: "bg-nomatic-navy",
    body: "$128K revenue, #1 Google Local Pack in 4 DFW cities, and a 67% call-to-booking rate.",
    slug: "anytime-plumbing-365",
  },
  {
    tag: "Fintech AI · USA",
    value: 240,
    decimals: 0,
    suffix: "",
    unit: "Qualified enterprise leads",
    color: "text-nomatic-mint",
    bar: "bg-nomatic-mint",
    body: "Brand, site and AWS built from scratch for a multi-agent AI platform, plus 12 Series B–D discovery calls.",
    slug: "syncloop-ai",
  },
];

const TOOL_TEASERS = [
  {
    icon: "movie",
    name: "Reel Script Generator",
    body: "Create engaging short-form video scripts optimized for TikTok and Instagram Reels in seconds.",
    slug: "reel-script-generator",
  },
  {
    icon: "calculate",
    name: "Ads Budget Calculator",
    body: "Forecast your return on ad spend and determine the optimal budget for your campaigns.",
    slug: "ads-budget-calculator",
    popular: true,
  },
  {
    icon: "troubleshoot",
    name: "SEO Website Auditor",
    body: "Instantly analyze your website's technical SEO and get actionable recommendations.",
    slug: "seo-website-auditor",
  },
];

const ROADMAP = [
  {
    icon: "search",
    step: "Step 01",
    title: "Discovery",
    body: "We deep-dive into your data, tech stack, and competitors to find untapped opportunities.",
  },
  {
    icon: "architecture",
    step: "Step 02",
    title: "Strategy",
    body: "A custom-tailored marketing and AI integration plan designed to hit your specific KPIs.",
  },
  {
    icon: "rocket_launch",
    step: "Step 03",
    title: "Implementation",
    body: "Rapid deployment of campaigns, content, and automation workflows by our cross-functional team.",
  },
  {
    icon: "query_stats",
    step: "Step 04",
    title: "Optimization",
    body: "Continuous testing and AI-driven refining to ensure long-term, compounding returns.",
  },
];

const BOOK_STEPS = [
  {
    title: "15-min Fit Assessment",
    body: "A quick conversation to understand your goals and see if our expertise aligns with your needs.",
  },
  {
    title: "Technical Audit Overview",
    body: "We'll provide high-level feedback on your current search presence and tech stack efficiency.",
  },
  {
    title: "Custom Growth Roadmap",
    body: "A specific breakdown of exactly how we'd scale your brand, including projected timelines and ROI.",
  },
];

export default function HomePage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center pt-24 pb-16 px-margin-mobile md:px-margin-desktop overflow-hidden">
        {/* Banner background image */}
        <Image
          src="/images/hero-banner.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Soft overlay to keep the navy text readable */}
        <div className="absolute inset-0 bg-white/30" />
        <div className="relative z-10 max-w-4xl text-center mb-16">
          <h1 className="font-display-lg text-4xl sm:text-6xl md:text-display-lg font-bold text-nomatic-navy mb-6 text-balance animate-fade-up">
            Marketing Engineered for Growth. Built with AI.
          </h1>
          <p
            className="font-body-lg text-body-lg text-nomatic-navy/80 mb-10 max-w-3xl mx-auto animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            Full-stack agency services across SEO, paid media, content, dev, and
            AI automation for global brands.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Button href={SITE.bookingUrl} variant="primary" className="hover-lift">
              Book a Strategy Call
            </Button>
            <Button href="/ai-tools" variant="ghost" className="hover-lift">
              Explore Free AI Tools
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="bg-white p-6 rounded-xl diffused-shadow border-t-2 border-nomatic-mint flex flex-col items-center justify-center text-center"
            >
              <span className="font-display-lg text-headline-xl font-bold text-nomatic-navy mb-2">
                <CountUp
                  target={s.target}
                  decimals={s.decimals ?? 0}
                  suffix={s.suffix}
                />
              </span>
              <span className="font-body-md text-nomatic-navy/70 font-semibold">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Client logo marquee */}
      <section
        aria-label="Trusted by"
        className="bg-nomatic-mint-light py-8 overflow-hidden flex border-y border-nomatic-mint/20"
      >
        <div className="flex animate-marquee whitespace-nowrap min-w-full">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-16 px-8 text-nomatic-navy/40 font-bold text-2xl uppercase tracking-widest font-geist"
              aria-hidden={dup === 1}
            >
              {MARQUEE.map((m) => (
                <span key={m} className="flex items-center gap-16">
                  {m}
                  <span className="w-2 h-2 rounded-full bg-nomatic-mint" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Global Strategy / Local Impact */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-6">
              Global Strategy. <br />
              Local Impact.
            </h2>
            <p className="text-body-lg text-nomatic-navy/80 mb-8">
              We partner with leadership teams across India, Canada, the USA, and
              China to navigate the complex landscape of AI transformation. From
              boardroom strategy to technical deployment, our consultants ensure
              your brand stays ahead of the curve.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-nomatic-mint" />
                <div className="w-10 h-10 rounded-full border-2 border-white bg-nomatic-navy" />
                <div className="w-10 h-10 rounded-full border-2 border-white bg-nomatic-mint-light" />
              </div>
              <span className="text-sm font-bold text-nomatic-navy/60 uppercase tracking-wider">
                25+ brands across 4 countries
              </span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="rounded-xl overflow-hidden diffused-shadow">
              <Image
                src="/images/global-strategy.jpg"
                alt="A global leadership team collaborating around a boardroom table with a world map and connected cities in the background"
                width={1000}
                height={1000}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-auto"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-4">
              Everything a modern brand needs to grow
            </h2>
            <p className="font-body-lg text-body-lg text-nomatic-navy/80 max-w-2xl mx-auto">
              Integrated marketing and technology solutions designed to scale your
              business.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.slug} delay={i * 0.08}>
                <Link
                  href={`/services/${service.slug}`}
                  className="bg-white p-8 rounded-xl diffused-shadow hover-lift service-card flex flex-col h-full"
                >
                  <Icon
                    name={service.icon}
                    className="text-4xl text-nomatic-navy mb-6 service-icon"
                  />
                  <h3 className="font-headline-lg-mobile text-[22px] font-semibold text-nomatic-navy mb-3">
                    {service.name}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">
                    {service.tagline}
                  </p>
                  <span className="text-nomatic-mint font-semibold flex items-center gap-1 hover:text-nomatic-navy transition-colors">
                    Learn more <Icon name="arrow_forward" className="text-sm" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Free AI Tools Hub */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-nomatic-mint-light">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-4">
              Try the tools we build for our clients — free
            </h2>
            <p className="font-body-lg text-body-lg text-nomatic-navy/80 max-w-2xl mx-auto">
              Experience the power of real-world AI systems customized for
              marketing.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 items-start">
            {TOOL_TEASERS.map((tool, i) => (
              <ScrollReveal key={tool.slug} delay={i * 0.15}>
                <div
                  className={`bg-white p-8 rounded-xl diffused-shadow hover-lift flex flex-col relative h-full ${
                    tool.popular
                      ? "border-2 border-nomatic-mint md:-translate-y-5"
                      : ""
                  }`}
                >
                  {tool.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-nomatic-mint text-nomatic-navy px-4 py-1 rounded-full text-sm font-bold animate-pulse-slow">
                      Most Popular
                    </div>
                  )}
                  <Icon
                    name={tool.icon}
                    className="text-4xl text-nomatic-navy mb-6 mt-2"
                  />
                  <h3 className="font-headline-lg-mobile text-2xl font-semibold text-nomatic-navy mb-3">
                    {tool.name}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-8 flex-grow">
                    {tool.body}
                  </p>
                  <Button
                    href={`/ai-tools/${tool.slug}`}
                    variant="primary"
                    className="w-full"
                  >
                    Try it free
                  </Button>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/ai-tools"
              className="font-body-md font-semibold text-nomatic-navy inline-flex items-center gap-1 link-underline"
            >
              View all tools <Icon name="arrow_forward" className="text-sm" />
            </Link>
          </div>
        </div>
      </section>

      {/* Case studies preview */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-white">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-4">
              Results, not promises.
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CASE_PREVIEWS.map((c, i) => (
              <ScrollReveal key={c.slug} delay={i * 0.1}>
                <div className="bg-white rounded-xl diffused-shadow hover-lift overflow-hidden flex flex-col h-full">
                  <div className={`h-2 w-full ${c.bar}`} />
                  <div className="p-8 flex flex-col flex-grow">
                    <span className="text-xs font-bold text-nomatic-navy/60 uppercase tracking-wider mb-4">
                      {c.tag}
                    </span>
                    <div
                      className={`font-display-lg text-5xl font-bold ${c.color} mb-4 flex items-end gap-1`}
                    >
                      <CountUp
                        target={c.value}
                        decimals={c.decimals}
                        suffix={c.suffix}
                      />
                      <span className="text-lg text-nomatic-navy font-semibold pb-1">
                        {c.unit}
                      </span>
                    </div>
                    <p className="font-body-md text-on-surface-variant mb-8 flex-grow">
                      {c.body}
                    </p>
                    <Link
                      href={`/case-studies/${c.slug}`}
                      className="text-nomatic-navy font-semibold flex items-center gap-1 hover:text-nomatic-mint transition-colors mt-auto"
                    >
                      Read case study{" "}
                      <Icon name="arrow_forward" className="text-sm" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-nomatic-mint-light py-16 px-margin-mobile md:px-margin-desktop">
        <Testimonials />
      </section>

      {/* Human/AI philosophy */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <ScrollReveal className="order-2 md:order-1" delay={0.1}>
            <div className="relative">
              <div className="rounded-xl overflow-hidden diffused-shadow">
                <Image
                  src="/images/human-ai.jpg"
                  alt="A Nomatic AI team reviewing an AI-powered analytics dashboard together in a modern office"
                  width={1000}
                  height={1000}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg border border-nomatic-mint/20 shadow-sm">
                <p className="text-sm font-medium text-nomatic-navy">
                  <span className="font-bold text-nomatic-mint">
                    Human-Led. AI-Augmented.
                  </span>{" "}
                  Every Nomatic output is verified by senior engineers to ensure
                  technical accuracy and strategic alignment.
                </p>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal className="order-1 md:order-2" delay={0.3}>
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-8">
              AI is the engine. <br />
              <span className="text-nomatic-mint">Humans</span> are the driver.
            </h2>
            <div className="space-y-6 text-body-lg text-nomatic-navy/80">
              <p>
                At Nomatic AI, we believe that{" "}
                <span className="text-nomatic-mint font-semibold">
                  artificial intelligence
                </span>{" "}
                is most powerful when it amplifies human creativity rather than
                attempting to replace it. We don&apos;t just &ldquo;hit run&rdquo;
                on automated tools.
              </p>
              <p>
                Our team of expert strategists uses AI to handle the{" "}
                <span className="text-nomatic-mint font-semibold">
                  computational heavy lifting
                </span>
                —processing millions of data points and automating repetitive
                tasks—freeing our experts to focus on high-level strategy and
                nuanced storytelling that drives real brand growth.
              </p>
              <p>
                It&apos;s the perfect marriage of{" "}
                <span className="text-nomatic-mint font-semibold">
                  human empathy
                </span>{" "}
                and machine efficiency.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Roadmap */}
      <section className="relative py-24 px-margin-mobile md:px-margin-desktop bg-nomatic-mint-light overflow-hidden">
        {/* Section background image */}
        <Image
          src="/images/roadmap-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-4">
              The Nomatic Roadmap
            </h2>
            <p className="font-body-lg text-body-lg text-nomatic-navy/80 max-w-2xl mx-auto">
              Our proven 4-step framework for delivering predictable, scalable
              growth.
            </p>
          </ScrollReveal>
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="hidden md:block roadmap-line" />
            {ROADMAP.map((r, i) => (
              <ScrollReveal
                key={r.step}
                delay={i * 0.1}
                className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left"
              >
                <div className="w-12 h-12 rounded-full bg-white border-2 border-nomatic-mint flex items-center justify-center mb-6 shadow-sm">
                  <Icon name={r.icon} className="text-nomatic-navy" />
                </div>
                <div className="font-bold text-nomatic-mint text-sm mb-2 uppercase tracking-widest">
                  {r.step}
                </div>
                <h3 className="font-headline-lg-mobile text-xl font-bold text-nomatic-navy mb-3">
                  {r.title}
                </h3>
                <p className="text-body-md text-on-surface-variant">{r.body}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* What happens when you book a call */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-white">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-4">
              What happens when you book a call?
            </h2>
            <p className="font-body-lg text-body-lg text-nomatic-navy/80">
              No gatekeeping, no fluff. Just a direct line to growth experts.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 gap-4 mb-12">
            {BOOK_STEPS.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 0.1}>
                <div className="flex flex-col md:flex-row items-center gap-6 p-6 rounded-xl border border-nomatic-mint/20 bg-background hover-lift">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-nomatic-mint/10 flex items-center justify-center">
                    <span className="font-bold text-nomatic-navy text-xl">
                      {i + 1}
                    </span>
                  </div>
                  <div className="flex-grow text-center md:text-left">
                    <h3 className="font-bold text-nomatic-navy text-lg mb-1">
                      {s.title}
                    </h3>
                    <p className="text-body-md text-on-surface-variant">
                      {s.body}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal className="flex flex-col items-center" delay={0.2}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-nomatic-mint-light border border-nomatic-mint/30 mb-8">
              <Icon name="verified_user" className="text-nomatic-mint text-sm" />
              <span className="text-sm font-bold text-nomatic-navy">
                No-pressure, no-sales-pitch guarantee
              </span>
            </div>
            <Button
              href={SITE.bookingUrl}
              variant="primary"
              size="lg"
              className="diffused-shadow hover-lift"
            >
              Book Your Growth Session
            </Button>
          </ScrollReveal>
        </div>
      </section>

      {/* Architecture of Growth */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-6">
              The Architecture of Growth
            </h2>
            <h3 className="font-headline-lg text-2xl font-semibold text-nomatic-navy mb-4">
              Proprietary Growth Engines
            </h3>
            <p className="text-body-lg text-nomatic-navy/80 mb-8">
              We don&apos;t just use AI; we build it. Our internal R&amp;D lab
              develops custom growth engines that process millions of data points
              to find your next 10x opportunity.
            </p>
            <Button href="/services/ai-automation" variant="ghost">
              Explore AI Automation
            </Button>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="rounded-xl overflow-hidden diffused-shadow">
              <Image
                src="/images/growth-engine.jpg"
                alt="Diagram of the Nomatic AI Growth Engine: data inputs feeding AI and ML models to produce predictive insights, growth opportunities, and automated actions"
                width={1000}
                height={1000}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="w-full h-auto"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Meet Our Strategists band */}
      <section className="relative py-32 px-margin-mobile md:px-margin-desktop flex items-center justify-center overflow-hidden bg-nomatic-navy">
        <div className="absolute inset-0 blueprint-bg opacity-20" />
        <div className="relative z-10 max-w-4xl text-center">
          <h2 className="font-headline-xl text-headline-xl font-bold text-white mb-6">
            Meet Our Strategists
          </h2>
          <p className="font-body-lg text-xl text-white/90 mb-8">
            Expertise at Scale. Our technical strategists bridge the gap between
            complex AI systems and your business objectives.
          </p>
          <Button href="/about" variant="primary">
            Learn About Nomatic AI
          </Button>
        </div>
      </section>
    </main>
  );
}
