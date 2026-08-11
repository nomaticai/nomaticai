import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { TOOLS, getTool, SITE } from "@/lib/constants";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ToolRenderer } from "@/components/tools/ToolRenderer";
import { StickyCTA } from "@/components/primitives/StickyCTA";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return {};
  return {
    title: `${tool.name} — Free AI Tool`,
    description: tool.description,
    alternates: { canonical: `${SITE.url}/ai-tools/${tool.slug}` },
    openGraph: {
      title: `${tool.name} — Free AI Tool by ${SITE.name}`,
      description: tool.description,
      url: `${SITE.url}/ai-tools/${tool.slug}`,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-white border-b border-nomatic-mint/10 px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/ai-tools"
            className="inline-flex items-center gap-1 text-sm font-semibold text-nomatic-navy/60 hover:text-nomatic-mint mb-6"
          >
            <Icon name="arrow_back" className="text-base" /> All tools
          </Link>
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-nomatic-mint-light flex items-center justify-center flex-shrink-0">
              <Icon name={tool.icon} className="text-3xl text-nomatic-navy" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h1 className="font-headline-xl text-3xl sm:text-headline-xl font-bold text-nomatic-navy">
                  {tool.name}
                </h1>
                <Badge>{tool.category}</Badge>
                {tool.gated && <Badge>Email required</Badge>}
              </div>
              <p className="text-body-lg text-nomatic-navy/70 max-w-2xl">
                {tool.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive tool */}
      <section className="bg-background px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-5xl mx-auto">
          <ToolRenderer slug={tool.slug} />
          <p className="text-center text-xs text-nomatic-navy/40 mt-6">
            {tool.type === "client"
              ? "Runs entirely in your browser. Nothing is stored."
              : "Powered by the Nomatic AI engine on Claude."}
          </p>
        </div>
      </section>

      {/* Manage-this CTA band */}
      <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline-lg text-headline-lg font-bold text-white mb-4">
            Want us to do this for you?
          </h2>
          <p className="text-white/70 mb-8 max-w-2xl mx-auto">
            Our experts leverage AI-driven precision to beat these estimates —
            and build custom tools like this one into your workflow.
          </p>
          <Button href={SITE.bookingUrl} variant="primary" size="lg">
            Book a free consult
          </Button>
        </div>
      </section>

      <StickyCTA ctaText="Book a free consult" />
    </main>
  );
}
