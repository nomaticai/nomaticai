import { SITE } from "@/lib/constants";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        logo: `${SITE.url}/logos/logo-light-bg.png`,
        areaServed: ["IN", "CA", "US", "CN"],
        sameAs: [],
      }}
    />
  );
}

export function ServiceJsonLd({
  name,
  description,
  slug,
}: {
  name: string;
  description: string;
  slug: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
        url: `${SITE.url}/services/${slug}`,
      }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  slug,
  author,
  datePublished,
  image,
}: {
  title: string;
  description: string;
  slug: string;
  author: string;
  datePublished: string;
  image?: string | null;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        author: { "@type": "Person", name: author },
        publisher: {
          "@type": "Organization",
          name: SITE.name,
          logo: {
            "@type": "ImageObject",
            url: `${SITE.url}/logos/logo-light-bg.png`,
          },
        },
        datePublished,
        image: image ? [image] : undefined,
        url: `${SITE.url}/blog/${slug}`,
      }}
    />
  );
}
