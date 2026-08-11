import type { MetadataRoute } from "next";
import { SITE, SERVICES, TOOLS } from "@/lib/constants";
import { getBlogPosts, getCaseStudies } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url.replace(/\/$/, "");
  const now = new Date();

  const staticRoutes = [
    "",
    "/services",
    "/ai-tools",
    "/case-studies",
    "/blog",
    "/about",
    "/contact",
    "/book-a-meeting",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const toolRoutes = TOOLS.map((t) => ({
    url: `${base}/ai-tools/${t.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const [posts, studies] = await Promise.all([
    getBlogPosts(),
    getCaseStudies(),
  ]);

  const blogRoutes = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.published_at),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const caseRoutes = studies.map((c) => ({
    url: `${base}/case-studies/${c.slug}`,
    lastModified: new Date(c.created_at),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...toolRoutes,
    ...blogRoutes,
    ...caseRoutes,
  ];
}
