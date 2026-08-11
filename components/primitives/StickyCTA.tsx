"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

/**
 * A slim CTA bar that appears after the user scrolls past the hero.
 * Used on service-detail and case-study pages.
 */
export function StickyCTA({
  label = "Ready to grow?",
  ctaText = "Book a Strategy Call",
  href = SITE.bookingUrl,
  showAfter = 600,
}: {
  label?: string;
  ctaText?: string;
  href?: string;
  showAfter?: number;
}) {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > showAfter);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [showAfter]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduce ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduce ? undefined : { y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-3xl"
        >
          <div className="bg-nomatic-navy text-white rounded-xl diffused-shadow shadow-lg px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-geist font-semibold">{label}</span>
            <Button href={href} variant="primary" size="sm">
              {ctaText}
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
