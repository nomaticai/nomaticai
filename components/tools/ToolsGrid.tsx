"use client";

import Link from "next/link";
import { TOOLS, TOOL_CATEGORIES } from "@/lib/constants";
import { FilterGrid } from "@/components/primitives/FilterGrid";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Card";

const items = TOOLS.map((t) => ({ ...t, key: t.slug, category: t.category }));

export function ToolsGrid() {
  return (
    <FilterGrid
      items={items}
      options={TOOL_CATEGORIES.map((c) => ({ label: c, value: c }))}
      gridClassName="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
      renderItem={(tool) => (
        <Link
          href={`/ai-tools/${tool.slug}`}
          className="group bg-white rounded-xl diffused-shadow hover-lift p-6 flex flex-col h-full border border-transparent hover:border-nomatic-mint/40"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 rounded-lg bg-nomatic-mint-light flex items-center justify-center">
              <Icon name={tool.icon} className="text-2xl text-nomatic-navy" />
            </div>
            <div className="flex flex-col items-end gap-1">
              {tool.popular && <Badge>Popular</Badge>}
              {tool.type === "client" && (
                <span className="text-[10px] uppercase tracking-wider text-nomatic-navy/40 font-geist">
                  Instant
                </span>
              )}
            </div>
          </div>
          <h3 className="font-headline-lg-mobile text-lg font-semibold text-nomatic-navy mb-2">
            {tool.name}
          </h3>
          <p className="text-body-md text-on-surface-variant mb-4 flex-grow">
            {tool.short}
          </p>
          <span className="text-nomatic-mint font-semibold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
            Try it free <Icon name="arrow_forward" className="text-sm" />
          </span>
        </Link>
      )}
    />
  );
}
