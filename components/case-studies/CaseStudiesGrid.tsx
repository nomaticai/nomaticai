"use client";

import Link from "next/link";
import { FilterGrid } from "@/components/primitives/FilterGrid";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Card";

export type CaseCard = {
  slug: string;
  client_name: string;
  industry: string;
  headline_metric: string;
  category: string;
  country?: string;
  results_data: { label: string; value: string }[] | null;
};

export function CaseStudiesGrid({ studies }: { studies: CaseCard[] }) {
  const items = studies.map((c) => ({ ...c, key: c.slug, category: c.category }));
  const categories = Array.from(new Set(studies.map((c) => c.category)));

  return (
    <FilterGrid
      items={items}
      options={categories.map((c) => ({ label: c, value: c }))}
      allLabel="All work"
      gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      renderItem={(c) => (
        <Link
          href={`/case-studies/${c.slug}`}
          className="group bg-white rounded-xl diffused-shadow hover-lift overflow-hidden flex flex-col h-full"
        >
          <div
            className={`h-2 w-full ${
              c.category === "Technical" ? "bg-nomatic-navy" : "bg-nomatic-mint"
            }`}
          />
          <div className="p-8 flex flex-col flex-grow">
            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <Badge>{c.category}</Badge>
              {c.country && (
                <span className="text-xs text-nomatic-navy/50 uppercase tracking-wide">
                  {c.country}
                </span>
              )}
            </div>
            <div className="font-display-lg text-3xl font-bold text-nomatic-mint mb-2">
              {c.headline_metric}
            </div>
            <p className="text-sm font-semibold text-nomatic-navy mb-1">
              {c.client_name}
            </p>
            <p className="text-body-md text-on-surface-variant mb-6 flex-grow">
              {c.industry}
            </p>
            <span className="text-nomatic-navy font-semibold flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">
              Read case study <Icon name="arrow_forward" className="text-sm" />
            </span>
          </div>
        </Link>
      )}
    />
  );
}
