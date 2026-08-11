"use client";

import { useEffect, useState } from "react";

/**
 * Tracks scroll to drive the shrink + shadow-on-scroll nav behavior site-wide.
 * Returns `scrolled` = true once the user has scrolled past `threshold` px.
 */
export function useStickyNav(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
}
