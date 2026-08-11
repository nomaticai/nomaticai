"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";

const TESTIMONIALS = [
  {
    quote:
      "Nomatic AI completely transformed our lead generation. They didn't just run ads; they built a system.",
    author: "Sarah Jenkins",
    role: "CMO, TechInnovate",
  },
  {
    quote:
      "The AI tools they developed for our internal team saved us countless hours and significantly boosted ROI.",
    author: "David Chen",
    role: "VP of Marketing, Global Retail",
  },
  {
    quote:
      "Finally an agency that understands both the engineering and the marketing. Our organic traffic doubled in two quarters.",
    author: "Priya Nair",
    role: "Founder, Loop Commerce",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % TESTIMONIALS.length),
      6000,
    );
    return () => clearInterval(id);
  }, []);

  const t = TESTIMONIALS[index];

  return (
    <div className="max-w-4xl mx-auto text-center relative min-h-[13rem] flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={index}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col items-center justify-center"
        >
          <Icon
            name="format_quote"
            className="text-4xl text-nomatic-navy mb-4 opacity-50"
          />
          <p className="font-headline-lg-mobile text-2xl font-medium text-nomatic-navy mb-6 italic text-balance">
            &ldquo;{t.quote}&rdquo;
          </p>
          <footer className="flex flex-col items-center">
            <span className="font-bold text-nomatic-navy not-italic">
              {t.author}
            </span>
            <span className="text-sm text-nomatic-navy/70">{t.role}</span>
          </footer>
        </motion.blockquote>
      </AnimatePresence>

      {/* Dots */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
        {TESTIMONIALS.map((_, i) => (
          <button
            key={i}
            aria-label={`Show testimonial ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-nomatic-mint" : "w-2 bg-nomatic-navy/20"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
