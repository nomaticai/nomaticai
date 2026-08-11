"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type FilterOption = { label: string; value: string };

/**
 * FLIP-style filter/reflow grid. Renders a row of filter chips and animates
 * items in/out + reflow using Framer Motion layout animations. Reused on the
 * AI Tools Hub and the Blog listing.
 */
export function FilterGrid<T extends { key: string; category: string }>({
  items,
  options,
  renderItem,
  gridClassName,
  allLabel = "All",
}: {
  items: T[];
  options: FilterOption[];
  renderItem: (item: T) => React.ReactNode;
  gridClassName?: string;
  allLabel?: string;
}) {
  const [active, setActive] = useState<string>("all");
  const reduce = useReducedMotion();

  const filtered = useMemo(
    () =>
      active === "all"
        ? items
        : items.filter((i) => i.category === active),
    [active, items],
  );

  const chips: FilterOption[] = [{ label: allLabel, value: "all" }, ...options];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter"
        className="flex flex-wrap gap-3 mb-10 justify-center"
      >
        {chips.map((chip) => {
          const isActive = active === chip.value;
          return (
            <button
              key={chip.value}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(chip.value)}
              className={cn(
                "font-geist text-sm font-semibold px-5 py-2 rounded-lg border transition-colors duration-200",
                isActive
                  ? "bg-nomatic-navy text-white border-nomatic-navy"
                  : "bg-white text-nomatic-navy border-nomatic-mint/30 hover:border-nomatic-mint",
              )}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      <motion.div layout={!reduce} className={cn(gridClassName)}>
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.key}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
              {renderItem(item)}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
