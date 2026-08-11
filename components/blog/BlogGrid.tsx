"use client";

import Link from "next/link";
import { FilterGrid } from "@/components/primitives/FilterGrid";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Card";
import { Placeholder } from "@/components/ui/Placeholder";

export type BlogCard = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author_name: string;
  read_time_minutes: number;
  published_at: string;
};

export function BlogGrid({ posts }: { posts: BlogCard[] }) {
  const categories = Array.from(new Set(posts.map((p) => p.category)));
  const items = posts.map((p) => ({ ...p, key: p.slug, category: p.category }));

  return (
    <FilterGrid
      items={items}
      options={categories.map((c) => ({ label: c, value: c }))}
      gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      renderItem={(post) => (
        <Link
          href={`/blog/${post.slug}`}
          className="group bg-white rounded-xl diffused-shadow hover-lift overflow-hidden flex flex-col h-full"
        >
          <Placeholder icon="article" ratio="aspect-[16/9]" className="rounded-none" />
          <div className="p-6 flex flex-col flex-grow">
            <Badge className="mb-3 self-start">{post.category}</Badge>
            <h3 className="font-headline-lg-mobile text-lg font-semibold text-nomatic-navy mb-2 group-hover:text-nomatic-mint transition-colors">
              {post.title}
            </h3>
            <p className="text-body-md text-on-surface-variant mb-4 flex-grow line-clamp-3">
              {post.excerpt}
            </p>
            <div className="flex items-center justify-between text-sm text-nomatic-navy/50 mt-auto">
              <span>{post.author_name}</span>
              <span className="flex items-center gap-1">
                <Icon name="schedule" className="text-base" />
                {post.read_time_minutes} min
              </span>
            </div>
          </div>
        </Link>
      )}
    />
  );
}
