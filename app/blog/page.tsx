import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPosts } from "@/lib/content";
import { BlogGrid, type BlogCard } from "@/components/blog/BlogGrid";
import { Placeholder } from "@/components/ui/Placeholder";
import { Badge } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { SITE } from "@/lib/constants";
import { ScrollReveal } from "@/components/primitives/ScrollReveal";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on AI marketing, SEO, paid media, content, and automation from the Nomatic AI team.",
  alternates: { canonical: `${SITE.url}/blog` },
};

export const revalidate = 300;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const [featured, ...rest] = posts;
  const cards: BlogCard[] = rest.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    author_name: p.author_name,
    read_time_minutes: p.read_time_minutes,
    published_at: p.published_at,
  }));

  return (
    <main className="pt-20">
      {/* Header */}
      <section className="bg-white px-margin-mobile md:px-margin-desktop pt-16 pb-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-4 text-balance">
            The Nomatic Blog
          </h1>
          <p className="text-body-lg text-nomatic-navy/80 max-w-2xl">
            Field notes on AI marketing, SEO, paid media, and the tools
            we&apos;re building.
          </p>
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="bg-white px-margin-mobile md:px-margin-desktop pb-16">
          <div className="max-w-7xl mx-auto">
            <Link
              href={`/blog/${featured.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white rounded-xl diffused-shadow hover-lift overflow-hidden"
            >
              <Placeholder icon="auto_stories" ratio="aspect-[16/10]" className="rounded-none h-full" />
              <div className="p-8 lg:pr-12">
                <div className="flex items-center gap-3 mb-4">
                  <Badge>Featured</Badge>
                  <Badge>{featured.category}</Badge>
                </div>
                <h2 className="font-headline-xl text-3xl font-bold text-nomatic-navy mb-4 group-hover:text-nomatic-mint transition-colors">
                  {featured.title}
                </h2>
                <p className="text-body-lg text-nomatic-navy/70 mb-6">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-nomatic-navy/50">
                  <span>{featured.author_name}</span>
                  <span>·</span>
                  <span>{formatDate(featured.published_at)}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Icon name="schedule" className="text-base" />
                    {featured.read_time_minutes} min
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* Grid */}
      <section className="bg-background px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <BlogGrid posts={cards} />
          </ScrollReveal>
        </div>
      </section>

      {/* Email capture */}
      <section className="bg-nomatic-navy px-margin-mobile md:px-margin-desktop py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline-lg text-headline-lg font-bold text-white mb-4">
            Get the good stuff in your inbox
          </h2>
          <p className="text-white/70 mb-8">
            Weekly insights on marketing automation, SEO, and the tools
            we&apos;re building. No spam.
          </p>
          <div className="max-w-xl mx-auto text-left">
            <NewsletterForm source="blog" />
          </div>
        </div>
      </section>
    </main>
  );
}
