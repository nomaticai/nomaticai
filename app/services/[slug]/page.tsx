import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICES, getService, SITE } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Card";
import { ScrollReveal } from "@/components/primitives/ScrollReveal";
import { CountUp } from "@/components/primitives/CountUp";
import { StickyCTA } from "@/components/primitives/StickyCTA";
import { ServiceJsonLd } from "@/components/seo/JsonLd";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.name} Services`,
    description: s.description,
    alternates: { canonical: `${SITE.url}/services/${s.slug}` },
    openGraph: {
      title: `${s.name} Services — ${SITE.name}`,
      description: s.description,
      url: `${SITE.url}/services/${s.slug}`,
    },
  };
}

const METRICS: Record<string, { value: number; suffix: string; label: string }> = {
  "digital-marketing": { value: 5.8, suffix: "x", label: "Best Google Shopping ROAS delivered" },
  "app-software": { value: 8, suffix: "", label: "Production builds shipped" },
  "ai-automation": { value: 240, suffix: "+", label: "Qualified leads for one AI platform" },
};

const FAQS: Record<string, { q: string; a: string }[]> = {
  "digital-marketing": [
    { q: "How do you report on performance?", a: "Against revenue, per channel, campaign by campaign. Tracking — call tracking, GA4 and store analytics — is set up before spend starts, not added later." },
    { q: "Who owns the ad accounts?", a: "You do, always. Full transparency into every dollar and data layer." },
  ],
  "web-ecommerce": [
    { q: "What do you build on?", a: "Modern, SEO-friendly stacks — React, Next.js, Shopify and Tailwind on Vercel — tuned for Core Web Vitals." },
    { q: "Will my SEO survive a redesign or migration?", a: "Yes. SEO preservation and zero-downtime deployment are part of every redesign and migration scope." },
  ],
  "app-software": [
    { q: "How do you scope a build?", a: "In numbered phases, each with its own scope and sign-off, so you see working software early and control spend." },
    { q: "What happens after launch?", a: "Maintenance is handled under an annual maintenance contract (AMC) — updates, security patches and support — not left to you." },
  ],
  "ai-automation": [
    { q: "Is my data safe?", a: "We design with least-privilege access and never train external models on your private data." },
    { q: "What can you automate?", a: "Multi-agent systems, chatbots, lead qualification, content pipelines, reporting and bespoke internal workflows." },
  ],
  "cloud-infrastructure": [
    { q: "Can you reduce our cloud costs?", a: "Yes — optimization engagements include a cost-reduction report and ongoing management to keep spend efficient." },
    { q: "Do you handle zero-downtime migrations?", a: "Every migration is planned for zero-downtime cutover with tested backups and a documented rollback path." },
  ],
};

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const metric = METRICS[s.slug];
  const faqs = FAQS[s.slug] ?? [];

  return (
    <main className="pt-20">
      <ServiceJsonLd name={s.name} description={s.description} slug={s.slug} />

      {/* Hero */}
      <section className="relative bg-white px-margin-mobile md:px-margin-desktop py-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-nomatic-mint-light rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/3 -z-0" />
        <div className="max-w-4xl mx-auto relative z-10">
          <Badge className="mb-6">
            <Icon name={s.icon} className="text-base" /> {s.name}
          </Badge>
          <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-6 text-balance">
            {s.tagline}
          </h1>
          <p className="text-body-lg text-nomatic-navy/80 max-w-2xl mb-10">
            {s.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button href={SITE.bookingUrl} variant="primary">
              Book a Strategy Call
            </Button>
            <Button href="/case-studies" variant="ghost">
              See the results
            </Button>
          </div>
        </div>
      </section>

      {/* Metric band */}
      {metric && (
        <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="font-display-lg text-5xl sm:text-6xl font-bold text-nomatic-mint mb-2">
              <CountUp target={metric.value} suffix={metric.suffix} decimals={metric.value % 1 !== 0 ? 1 : 0} />
            </div>
            <p className="text-white/70 uppercase tracking-wider text-sm font-geist">
              {metric.label}
            </p>
          </div>
        </section>
      )}

      {/* Outcomes */}
      <section className="bg-background px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-14">
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-4">
              What you can expect
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {s.outcomes.map((o, i) => (
              <ScrollReveal key={o} delay={i * 0.1}>
                <div className="bg-white rounded-xl diffused-shadow hover-lift p-8 h-full">
                  <div className="w-10 h-10 rounded-lg bg-nomatic-mint-light flex items-center justify-center mb-4">
                    <Icon name="trending_up" className="text-nomatic-navy" />
                  </div>
                  <p className="font-semibold text-nomatic-navy text-lg">{o}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* All services in this category */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal className="mb-14">
            <div className="flex items-baseline gap-3 flex-wrap">
              <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy">
                Services we offer
              </h2>
              <Badge>{s.subservices.length} services</Badge>
            </div>
            <p className="text-body-lg text-nomatic-navy/70 mt-4">
              Every capability under {s.name}, with what&apos;s included, how it&apos;s
              priced, and a typical timeline.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {s.subservices.map((ss, i) => (
              <ScrollReveal key={ss.name} delay={Math.min(i, 6) * 0.04}>
                <div className="h-full flex flex-col p-6 rounded-xl border border-nomatic-mint/20 bg-background hover-lift">
                  <div className="flex items-start gap-3 mb-3">
                    <Icon name="check_circle" filled className="text-nomatic-mint text-2xl shrink-0" />
                    <h3 className="font-headline-lg-mobile text-lg font-semibold text-nomatic-navy">
                      {ss.name}
                    </h3>
                  </div>
                  <p className="text-body-md text-on-surface-variant mb-5 flex-grow">
                    {ss.includes}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    <span className="inline-flex items-center gap-1 text-xs font-geist font-semibold text-nomatic-navy bg-nomatic-mint-light rounded-lg px-2.5 py-1">
                      <Icon name="payments" className="text-sm" /> {ss.pricing}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-geist font-semibold text-nomatic-navy bg-nomatic-mint-light rounded-lg px-2.5 py-1">
                      <Icon name="schedule" className="text-sm" /> {ss.timeline}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="bg-background px-margin-mobile md:px-margin-desktop py-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-headline-xl text-headline-xl font-bold text-nomatic-navy mb-10 text-center">
              {s.name} FAQ
            </h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group bg-white rounded-xl diffused-shadow p-6"
                >
                  <summary className="flex items-center justify-between cursor-pointer font-semibold text-nomatic-navy list-none">
                    {f.q}
                    <Icon
                      name="expand_more"
                      className="text-nomatic-mint transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-4 text-nomatic-navy/70">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline-xl text-headline-xl font-bold text-white mb-6">
            Ready to scale {s.name.toLowerCase()}?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            Book a no-pressure strategy call and we&apos;ll map exactly how
            we&apos;d grow your brand.
          </p>
          <Button href={SITE.bookingUrl} variant="primary" size="lg">
            Book Your Growth Session
          </Button>
        </div>
      </section>

      <StickyCTA label={`Scale your ${s.name.toLowerCase()}`} />
    </main>
  );
}
