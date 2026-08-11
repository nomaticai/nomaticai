"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type ScrollRevealProps = {
  children: React.ReactNode;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Distance to travel on the Y axis (px). */
  y?: number;
  className?: string;
  /** Render as a different element via motion (default: div). */
  once?: boolean;
} & Omit<HTMLMotionProps<"div">, "children">;

/**
 * Fade + slide-up on Intersection Observer entry (via Framer Motion whileInView).
 * Respects prefers-reduced-motion: renders instantly with no transform.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 20,
  className,
  once = true,
  ...props
}: ScrollRevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={className} {...(props as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
