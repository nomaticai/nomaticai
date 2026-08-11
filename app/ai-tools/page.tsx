import type { Metadata } from "next";
import { ToolsGrid } from "@/components/tools/ToolsGrid";
import { ScrollReveal } from "@/components/primitives/ScrollReveal";
import { Icon } from "@/components/ui/Icon";
import { TOOLS, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Free AI Marketing Tools",
  description:
    "A hub of free, working AI-powered marketing tools — calculators, generators, and an SEO auditor. Built by Nomatic AI, free to use.",
  alternates: { canonical: `${SITE.url}/ai-tools` },
};

export default function AiToolsPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="relative bg-white px-margin-mobile md:px-margin-desktop py-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-nomatic-mint-light rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/3 -z-0" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-nomatic-mint-light border border-nomatic-mint/30 mb-6">
            <Icon name="auto_awesome" className="text-nomatic-mint text-base" />
            <span className="text-sm font-bold text-nomatic-navy">
              {TOOLS.length} free tools · no signup for most
            </span>
          </div>
          <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-6 text-balance">
            The AI Tools Hub
          </h1>
          <p className="text-body-lg text-nomatic-navy/80 max-w-2xl mx-auto">
            Real, working tools we build for our clients — free for you to use.
            Calculators run instantly in your browser; AI generators are powered
            by our production engine.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-background px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <ToolsGrid />
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
