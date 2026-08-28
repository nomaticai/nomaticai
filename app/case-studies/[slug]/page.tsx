import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getCaseStudy, getCaseStudies } from "@/lib/content";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/primitives/ScrollReveal";
import { StickyCTA } from "@/components/primitives/StickyCTA";
import { SITE } from "@/lib/constants";

export const revalidate = 300;

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = await getCaseStudy(slug);
  if (!c) return {};
  return {
    title: `${c.client_name} — ${c.headline_metric}`,
    description: c.challenge,
    alternates: { canonical: `${SITE.url}/case-studies/${c.slug}` },
    openGraph: {
      title: `${c.client_name}: ${c.headline_metric}`,
      description: c.challenge,
      url: `${SITE.url}/case-studies/${c.slug}`,
    },
  };
}

export default async function CaseStudyDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const c = await getCaseStudy(slug);
  if (!c) notFound();

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1 text-sm font-semibold text-nomatic-navy/60 hover:text-nomatic-mint mb-8"
          >
            <Icon name="arrow_back" className="text-base" /> All case studies
          </Link>
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            {c.category && <Badge>{c.category}</Badge>}
            <Badge>{c.industry}</Badge>
            {c.country && (
              <span className="inline-flex items-center gap-1 text-sm text-nomatic-navy/50">
                <Icon name="public" className="text-base" /> {c.country}
              </span>
            )}
          </div>
          <p className="text-sm font-bold text-nomatic-navy/60 uppercase tracking-wider mb-2">
            {c.client_name}
          </p>
          <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-6 text-balance">
            {c.headline_metric}
          </h1>
          {c.url && (
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-1 font-semibold text-nomatic-navy hover:text-nomatic-mint transition-colors link-underline"
            >
              Visit the live site
              <Icon name="open_in_new" className="text-sm" />
            </a>
          )}
        </div>
      </section>

      {/* Results band */}
      {c.results_data && c.results_data.length > 0 && (
        <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-16">
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {c.results_data.map((r) => (
              <div key={r.label}>
                <div className="font-display-lg text-4xl sm:text-5xl font-bold text-nomatic-mint mb-2">
                  {r.value}
                </div>
                <p className="text-white/70 uppercase tracking-wider text-sm font-geist">
                  {r.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Body */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-3xl mx-auto space-y-12">
          <ScrollReveal>
            <h2 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-4 flex items-center gap-2">
              <Icon name="target" className="text-nomatic-mint" /> The challenge
            </h2>
            <p className="text-body-lg text-nomatic-navy/80">{c.challenge}</p>
          </ScrollReveal>
          <ScrollReveal>
            <h2 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-4 flex items-center gap-2">
              <Icon name="construction" className="text-nomatic-mint" /> What we did
            </h2>
            <p className="text-body-lg text-nomatic-navy/80">{c.what_we_did}</p>
          </ScrollReveal>

          {c.scope_of_work && c.scope_of_work.length > 0 && (
            <ScrollReveal>
              <h2 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-4 flex items-center gap-2">
                <Icon name="checklist" className="text-nomatic-mint" /> Scope of work
              </h2>
              <ul className="grid sm:grid-cols-2 gap-3">
                {c.scope_of_work.map((item) => (
                  <li key={item} className="flex gap-2 text-nomatic-navy/80">
                    <Icon name="check_circle" filled className="text-nomatic-mint text-xl shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          )}

          {c.results_narrative && (
            <ScrollReveal>
              <h2 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-4 flex items-center gap-2">
                <Icon name="trending_up" className="text-nomatic-mint" /> The results
              </h2>
              <p className="text-body-lg text-nomatic-navy/80">{c.results_narrative}</p>
            </ScrollReveal>
          )}

          {c.quote && (
            <ScrollReveal>
              <blockquote className="bg-nomatic-mint-light rounded-xl p-8 border-l-4 border-nomatic-mint">
                <Icon name="format_quote" className="text-3xl text-nomatic-mint mb-2" />
                <p className="text-xl font-medium text-nomatic-navy italic mb-4">
                  &ldquo;{c.quote}&rdquo;
                </p>
                <footer className="text-sm">
                  <span className="font-bold text-nomatic-navy">{c.quote_author}</span>
                  {c.quote_role && (
                    <span className="text-nomatic-navy/60"> · {c.quote_role}</span>
                  )}
                </footer>
              </blockquote>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-24">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline-xl text-headline-xl font-bold text-white mb-6">
            Want results like {c.client_name}?
          </h2>
          <Button href={SITE.bookingUrl} variant="primary" size="lg">
            Book a Strategy Call
          </Button>
        </div>
      </section>

      <StickyCTA label="Get results like these" />
    </main>
  );
}
