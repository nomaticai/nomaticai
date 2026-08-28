import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES, SITE } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/primitives/ScrollReveal";

const TOTAL_SERVICES = SERVICES.reduce((n, s) => n + s.subservices.length, 0);

export const metadata: Metadata = {
  title: "Services",
  description:
    "Full-stack marketing and technology under one roof: digital marketing, web & e-commerce, app & software development, AI & automation, and cloud & infrastructure.",
  alternates: { canonical: `${SITE.url}/services` },
};

const FOR = [
  { title: "Data-driven cultures", body: "Teams that prioritize evidence over opinion." },
  { title: "Scale-ready tech stacks", body: "Organizations ready to automate manual workflows." },
  { title: "Long-term vision", body: "Partners seeking compounding growth cycles." },
];

const NOT_FOR = [
  { title: "One-off 'hacks'", body: "We build ecosystems, not temporary fixes." },
  { title: "Low-transparency needs", body: "We provide full visibility into all data layers." },
  { title: "Manual-only processes", body: "We leverage AI to eliminate inefficient labor." },
];

export default function ServicesPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative bg-white px-margin-mobile md:px-margin-desktop py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-nomatic-mint-light rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/3 -z-0" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-6 text-balance">
            Full-stack marketing and technology, under one roof.
          </h1>
          <p className="text-body-lg text-nomatic-navy/80 max-w-2xl mx-auto mb-10">
            {TOTAL_SERVICES} services across {SERVICES.length} disciplines — from
            paid media and SEO to apps, custom software, AI systems and the cloud
            underneath. One integrated team bridging creative strategy and
            technical execution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={SITE.bookingUrl} variant="primary">
              Book a Strategy Call
            </Button>
            <Button href="/ai-tools" variant="ghost">
              Explore our AI Tools
            </Button>
          </div>
        </div>
      </section>

      {/* Fit / not-fit */}
      <section className="bg-background px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <ScrollReveal className="bg-white rounded-xl diffused-shadow p-8">
            <h2 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-2">
              Perfect for high-growth brands
            </h2>
            <p className="text-nomatic-navy/70 mb-6">
              We thrive with teams that treat digital infrastructure as a core
              revenue driver, not a line item.
            </p>
            <ul className="space-y-4">
              {FOR.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <Icon name="check_circle" filled className="text-secondary" />
                  <div>
                    <p className="font-semibold text-nomatic-navy">{f.title}</p>
                    <p className="text-sm text-nomatic-navy/60">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.15} className="bg-white rounded-xl diffused-shadow p-8">
            <h2 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-2">
              Who we are not for
            </h2>
            <p className="text-nomatic-navy/70 mb-6">
              Our methodology requires transparency and technical integration.
              We&apos;re likely not the right fit if you need:
            </p>
            <ul className="space-y-4">
              {NOT_FOR.map((f) => (
                <li key={f.title} className="flex gap-3">
                  <Icon name="cancel" className="text-error" />
                  <div>
                    <p className="font-semibold text-nomatic-navy">{f.title}</p>
                    <p className="text-sm text-nomatic-navy/60">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* Service deep-dives */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-7xl mx-auto space-y-6">
          {SERVICES.map((s, i) => (
            <ScrollReveal key={s.slug} delay={i * 0.05}>
              <div className="bg-white rounded-xl diffused-shadow hover-lift service-card p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-nomatic-mint-light flex items-center justify-center">
                      <Icon name={s.icon} className="text-2xl text-nomatic-navy service-icon" />
                    </div>
                    <h3 className="font-headline-lg text-2xl font-bold text-nomatic-navy">
                      {s.name}
                    </h3>
                    <Badge>{s.subservices.length} services</Badge>
                  </div>
                  <p className="text-body-lg text-nomatic-navy/80 mb-6">
                    {s.description}
                  </p>
                  <ul className="flex flex-wrap gap-2">
                    {s.subservices.slice(0, 6).map((ss) => (
                      <li
                        key={ss.name}
                        className="text-xs font-geist font-semibold text-nomatic-navy bg-nomatic-mint-light rounded-lg px-3 py-1"
                      >
                        {ss.name}
                      </li>
                    ))}
                    {s.subservices.length > 6 && (
                      <li className="text-xs font-geist font-semibold text-nomatic-navy/50 px-2 py-1">
                        +{s.subservices.length - 6} more
                      </li>
                    )}
                  </ul>
                </div>
                <div className="flex flex-col items-start md:items-end justify-between h-full gap-6">
                  <div className="text-left md:text-right">
                    <p className="text-sm text-nomatic-navy/60 mb-1">Outcome</p>
                    <p className="font-semibold text-nomatic-navy">{s.outcomes[0]}</p>
                  </div>
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-nomatic-navy hover:text-nomatic-mint transition-colors"
                  >
                    Explore {s.name} <Icon name="arrow_forward" className="text-sm" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Why Nomatic band */}
      <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline-xl text-headline-xl font-bold text-white mb-6">
            Why Nomatic AI
          </h2>
          <p className="text-white/80 text-body-lg mb-10 max-w-2xl mx-auto">
            One integrated team across strategy, media, content, engineering, and
            AI — so nothing falls through the cracks between agencies. Human-led,
            AI-augmented, and accountable to pipeline, not vanity metrics.
          </p>
          <Button href={SITE.bookingUrl} variant="primary" size="lg">
            Book a Strategy Call
          </Button>
        </div>
      </section>
    </main>
  );
}
