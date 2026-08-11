import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getBlogPost, getBlogPosts } from "@/lib/content";
import { Markdown } from "@/components/tools/Markdown";
import { Placeholder } from "@/components/ui/Placeholder";
import { Badge } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { ArticleJsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/constants";

export const revalidate = 300;

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE.url}/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE.url}/blog/${post.slug}`,
      publishedTime: post.published_at,
      authors: [post.author_name],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) notFound();

  return (
    <main className="pt-20">
      <ArticleJsonLd
        title={post.title}
        description={post.excerpt}
        slug={post.slug}
        author={post.author_name}
        datePublished={post.published_at}
        image={post.cover_image_url}
      />

      <article className="bg-white px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm font-semibold text-nomatic-navy/60 hover:text-nomatic-mint mb-8"
          >
            <Icon name="arrow_back" className="text-base" /> All articles
          </Link>

          <Badge className="mb-4">{post.category}</Badge>
          <h1 className="font-display-lg text-3xl sm:text-5xl font-bold text-nomatic-navy mb-6 text-balance">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-nomatic-navy/50 mb-8">
            <span className="font-medium text-nomatic-navy/70">{post.author_name}</span>
            <span>·</span>
            <span>{formatDate(post.published_at)}</span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Icon name="schedule" className="text-base" />
              {post.read_time_minutes} min read
            </span>
          </div>

          <Placeholder icon="auto_stories" ratio="aspect-[16/9]" className="mb-10" />

          <div className="text-body-lg">
            <Markdown>{post.content}</Markdown>
          </div>
        </div>
      </article>

      {/* CTA + newsletter */}
      <section className="bg-nomatic-mint-light px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-3xl mx-auto grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h2 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-2">
              Enjoyed this?
            </h2>
            <p className="text-nomatic-navy/70 mb-4">
              Get new posts and tools in your inbox.
            </p>
          </div>
          <NewsletterForm source="blog-post" />
        </div>
      </section>

      <section className="bg-white px-margin-mobile md:px-margin-desktop py-16 text-center">
        <h2 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-4">
          Want results like the ones we write about?
        </h2>
        <Button href={SITE.bookingUrl} variant="primary" size="lg">
          Book a Strategy Call
        </Button>
      </section>
    </main>
  );
}
