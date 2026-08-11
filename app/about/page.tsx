import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { ScrollReveal } from "@/components/primitives/ScrollReveal";
import { CountUp } from "@/components/primitives/CountUp";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nomatic AI is a human-led, AI-augmented growth agency serving 25+ brands across India, Canada, the USA, and China.",
  alternates: { canonical: `${SITE.url}/about` },
};

const STATS = [
  { target: 25, suffix: "+", label: "Active Clients" },
  { target: 4, suffix: "", label: "Countries" },
  { target: 10, suffix: "+", label: "AI Tools Built" },
  { target: 120, suffix: "M+", prefix: "$", label: "Ad Spend Managed" },
];

const PROTOCOL = [
  { icon: "psychology", title: "AI-Augmented, Not Replaced", body: "AI does the heavy lifting; senior humans make the calls that matter." },
  { icon: "bolt", title: "Lean Team, Fast Execution", body: "No layers of account managers. You work directly with the builders." },
  { icon: "visibility", title: "Transparent Reporting, Always", body: "Full visibility into every dollar, data layer, and decision." },
];

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative bg-white px-margin-mobile md:px-margin-desktop py-24 overflow-hidden">
        <div className="absolute inset-0 blueprint-bg opacity-40 -z-0" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-6 text-balance">
            The Nomatic Origin
          </h1>
          <p className="text-body-lg text-nomatic-navy/80 max-w-2xl mx-auto">
            We started Nomatic AI on a simple conviction: the best marketing
            outcomes come from pairing human strategy with machine speed — not
            choosing between them. Today we engineer growth for 25+ brands across
            four countries.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-display-lg text-4xl sm:text-5xl font-bold text-nomatic-mint mb-2">
                <CountUp target={s.target} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <p className="text-white/70 uppercase tracking-wider text-sm font-geist">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <Placeholder icon="groups" label="The team" ratio="aspect-[4/3]" className="diffused-shadow" />
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-6">
              Human-led. AI-augmented.
            </h2>
            <p className="text-body-lg text-nomatic-navy/80 mb-4">
              We don&apos;t &ldquo;hit run&rdquo; on tools and call it strategy.
              Our team uses AI to process data and eliminate repetitive work,
              freeing our experts to focus on the judgment calls that actually
              move the needle.
            </p>
            <p className="text-body-lg text-nomatic-navy/80">
              It&apos;s the perfect marriage of human empathy and machine
              efficiency — and it&apos;s why our output is both fast and
              accountable.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Protocol */}
      <section className="bg-background px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-14">
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-4">
              The Nomatic Protocol
            </h2>
            <p className="text-body-lg text-nomatic-navy/70 max-w-2xl mx-auto">
              The principles every engagement runs on.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROTOCOL.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.1}>
                <div className="bg-white rounded-xl diffused-shadow hover-lift p-8 h-full">
                  <div className="w-12 h-12 rounded-lg bg-nomatic-mint-light flex items-center justify-center mb-4">
                    <Icon name={p.icon} className="text-2xl text-nomatic-navy" />
                  </div>
                  <h3 className="font-headline-lg-mobile text-xl font-bold text-nomatic-navy mb-2">
                    {p.title}
                  </h3>
                  <p className="text-nomatic-navy/70">{p.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-14">
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-4">
              The Builders
            </h2>
            <p className="text-body-lg text-nomatic-navy/70 max-w-2xl mx-auto">
              A lean, senior, cross-functional team of strategists and engineers.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["Strategy", "Engineering", "Paid Media", "Content & SEO"].map((role, i) => (
              <ScrollReveal key={role} delay={i * 0.08}>
                <div className="text-center">
                  <Placeholder icon="person" ratio="aspect-square" className="mb-3" />
                  <p className="font-semibold text-nomatic-navy">{role} Lead</p>
                  <p className="text-sm text-nomatic-navy/50">Nomatic AI</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <p className="text-center text-xs text-nomatic-navy/40 mt-6">
            Team photography and bios are placeholders pending final content.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline-xl text-headline-xl font-bold text-white mb-6">
            Want to work with us?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            Whether you&apos;re a brand ready to scale or a builder who wants to
            join the collective — let&apos;s talk.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={SITE.bookingUrl} variant="primary" size="lg">
              Book a Strategy Call
            </Button>
            <Button href="/contact" variant="primary" size="lg" className="bg-white/10 text-white hover:bg-white hover:text-nomatic-navy">
              Get in touch
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
