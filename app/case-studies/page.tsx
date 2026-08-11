import type { Metadata } from "next";
import Link from "next/link";
import { getCaseStudies } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/primitives/ScrollReveal";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real results from real engagements: ROAS, organic growth, and automation wins across e-commerce, SaaS, and enterprise B2B.",
  alternates: { canonical: `${SITE.url}/case-studies` },
};

export const revalidate = 300;

export default async function CaseStudiesPage() {
  const studies = await getCaseStudies();

  return (
    <main className="pt-20">
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-4 text-balance">
            Results, not promises.
          </h1>
          <p className="text-body-lg text-nomatic-navy/80 max-w-2xl">
            A look under the hood at how we&apos;ve engineered growth for brands
            across industries and continents.
          </p>
        </div>
      </section>

      <section className="bg-background px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {studies.map((c, i) => (
            <ScrollReveal key={c.slug} delay={i * 0.1}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="group bg-white rounded-xl diffused-shadow hover-lift overflow-hidden flex flex-col h-full"
              >
                <div className="h-2 w-full bg-nomatic-mint" />
                <div className="p-8 flex flex-col flex-grow">
                  <Badge className="mb-4 self-start">{c.industry}</Badge>
                  <div className="font-display-lg text-4xl font-bold text-nomatic-mint mb-4">
                    {c.headline_metric}
                  </div>
                  <p className="text-body-md text-on-surface-variant mb-6 flex-grow line-clamp-3">
                    {c.challenge}
                  </p>
                  <span className="text-nomatic-navy font-semibold flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
                    Read case study <Icon name="arrow_forward" className="text-sm" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline-xl text-headline-xl font-bold text-white mb-6">
            Your brand could be next.
          </h2>
          <Button href={SITE.bookingUrl} variant="primary" size="lg">
            Book a Strategy Call
          </Button>
        </div>
      </section>
    </main>
  );
}
