import type { Metadata } from "next";
import { getCaseStudies } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/primitives/ScrollReveal";
import { CaseStudiesGrid } from "@/components/case-studies/CaseStudiesGrid";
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
  const cards = studies.map((c) => ({
    slug: c.slug,
    client_name: c.client_name,
    industry: c.industry,
    headline_metric: c.headline_metric,
    category: c.category ?? "Marketing",
    country: c.country,
    results_data: c.results_data,
  }));

  return (
    <main className="pt-20">
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-4 text-balance">
            Results, not promises.
          </h1>
          <p className="text-body-lg text-nomatic-navy/80 max-w-2xl">
            {studies.length} engagements across marketing and engineering — spanning
            the USA, India, Canada and China. Every one reported against real
            outcomes.
          </p>
        </div>
      </section>

      <section className="bg-background px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <CaseStudiesGrid studies={cards} />
          </ScrollReveal>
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
