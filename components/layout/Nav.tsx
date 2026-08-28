"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE, SERVICES, TOOLS } from "@/lib/constants";
import { useStickyNav } from "@/components/primitives/useStickyNav";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/* ── Mega-menu content (wired to real catalogs) ──────────── */

type MegaItem = { icon: string; title: string; desc: string; href: string };
type Featured = {
  badge?: string;
  title: string;
  desc: string;
  cta: string;
  href: string;
  dark?: boolean;
};
type Mega = { items: MegaItem[]; featured: Featured; cols?: number };

const SERVICE_MEGA: Mega = {
  items: SERVICES.map((s) => ({
    icon: s.icon,
    title: s.name,
    desc: s.tagline,
    href: `/services/${s.slug}`,
  })),
  featured: {
    badge: "Featured",
    title: "Proprietary AI Growth Engine",
    desc: "Scale your marketing with custom AI systems we design and ship.",
    cta: "Explore AI Automation",
    href: "/services/ai-automation",
    dark: true,
  },
};

const TOOL_SLUGS = [
  "ads-budget-calculator",
  "roas-calculator",
  "caption-writer",
  "hook-generator",
  "meta-title-description-generator",
  "schema-markup-generator",
];

const TOOL_MEGA: Mega = {
  items: TOOL_SLUGS.map((slug) => {
    const t = TOOLS.find((x) => x.slug === slug)!;
    return { icon: t.icon, title: t.name, desc: t.short, href: `/ai-tools/${slug}` };
  }),
  featured: {
    badge: "Most popular",
    title: "SEO Website Auditor",
    desc: "Crawl any URL and get an AI-scored report with your top fixes.",
    cta: "Run a free audit",
    href: "/ai-tools/seo-website-auditor",
    dark: true,
  },
};

const CASE_MEGA: Mega = {
  cols: 1,
  items: [
    { icon: "diamond", title: "Pure Gold Jeweller", desc: "₹2.8 Cr online sales · 5.8X ROAS", href: "/case-studies/pure-gold-jeweller" },
    { icon: "plumbing", title: "Anytime Plumbing 365", desc: "7.1X ROAS · #1 Local Pack", href: "/case-studies/anytime-plumbing-365" },
    { icon: "smart_toy", title: "Syncloop AI", desc: "240 enterprise leads generated", href: "/case-studies/syncloop-ai" },
  ],
  featured: {
    badge: "$215K / 90 days",
    title: "DryState LLC",
    desc: "$215K in restoration revenue and +92% emergency callouts in 90 days.",
    cta: "Read the story",
    href: "/case-studies/drystate-llc",
  },
};

const MEGA_BY_HREF: Record<string, Mega> = {
  "/services": SERVICE_MEGA,
  "/ai-tools": TOOL_MEGA,
  "/case-studies": CASE_MEGA,
};

/* ── Mega-menu card (inner content only) ─────────────────── */

function MegaCard({
  mega,
  overview,
  onNavigate,
}: {
  mega: Mega;
  overview: { label: string; href: string };
  onNavigate: () => void;
}) {
  return (
    <div className="bg-white shadow-xl border-b-4 border-nomatic-mint rounded-b-xl rounded-tl-xl p-6 grid grid-cols-3 gap-x-5 gap-y-4">
      <div
        className={cn(
          "col-span-2 grid gap-2",
          mega.cols === 1 ? "grid-cols-1" : "grid-cols-2",
        )}
      >
        {mega.items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className="flex gap-3 p-3 rounded-lg hover:bg-nomatic-mint-light transition-colors"
          >
            <Icon name={item.icon} className="text-nomatic-mint text-2xl shrink-0" />
            <div className="min-w-0">
              <div className="font-bold text-nomatic-navy text-sm">{item.title}</div>
              <div className="text-xs text-nomatic-navy/60">{item.desc}</div>
            </div>
          </Link>
        ))}
      </div>

      <Link
        href={mega.featured.href}
        onClick={onNavigate}
        className={cn(
          "col-span-1 rounded-lg p-4 flex flex-col transition-colors",
          mega.featured.dark
            ? "bg-nomatic-navy text-white hover:bg-nomatic-navy/90"
            : "border border-nomatic-mint/20 hover:border-nomatic-mint",
        )}
      >
        <div className="relative w-full h-20 rounded-md blueprint-bg bg-nomatic-mint-light mb-3 flex items-center justify-center overflow-hidden">
          <Icon
            name={mega.featured.dark ? "hub" : "trending_up"}
            className="text-3xl text-nomatic-navy/40"
          />
          {mega.featured.badge && (
            <span className="absolute top-2 right-2 bg-nomatic-mint text-nomatic-navy font-bold text-[10px] px-2 py-0.5 rounded">
              {mega.featured.badge}
            </span>
          )}
        </div>
        <div
          className={cn(
            "font-bold text-sm mb-1",
            mega.featured.dark ? "text-white" : "text-nomatic-navy",
          )}
        >
          {mega.featured.title}
        </div>
        <p
          className={cn(
            "text-[11px] mb-3 leading-relaxed",
            mega.featured.dark ? "text-white/70" : "text-nomatic-navy/60",
          )}
        >
          {mega.featured.desc}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 text-nomatic-mint font-bold text-[11px]">
          {mega.featured.cta}
          <Icon name="arrow_forward" className="text-xs" />
        </span>
      </Link>

      <Link
        href={overview.href}
        onClick={onNavigate}
        className="col-span-3 flex items-center justify-center gap-1 pt-3 border-t border-nomatic-mint/15 text-sm font-semibold text-nomatic-navy hover:text-nomatic-mint transition-colors"
      >
        View all {overview.label}
        <Icon name="arrow_forward" className="text-sm" />
      </Link>
    </div>
  );
}

/* ── Nav ─────────────────────────────────────────────────── */

export function Nav() {
  const scrolled = useStickyNav(24);
  const [open, setOpen] = useState(false); // mobile overlay
  const [openMenu, setOpenMenu] = useState<string | null>(null); // desktop mega
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close menus on route change (deferred out of the effect body).
  useEffect(() => {
    queueMicrotask(() => {
      setOpenMenu(null);
      setOpen(false);
    });
  }, [pathname]);

  // Close mega menu on outside click / Escape.
  useEffect(() => {
    if (!openMenu) return;
    const onDoc = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setOpenMenu(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenMenu(null);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  // Lock body scroll while the mobile overlay is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const hoverOpen = (href: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(href);
  };
  const hoverClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed top-0 inset-x-0 z-50 bg-white transition-all duration-300",
        scrolled ? "shadow-md" : "shadow-sm",
      )}
    >
      <nav
        aria-label="Primary"
        className={cn(
          "flex justify-between items-center px-margin-mobile md:px-margin-desktop transition-all duration-300",
          scrolled ? "py-2" : "py-unit-md",
        )}
      >
        <Link href="/" className="flex items-center" aria-label="Nomatic AI home">
          <Image
            src="/logos/logo-light-bg-trim.png"
            alt="Nomatic AI"
            width={720}
            height={107}
            priority
            className={cn(
              "w-auto object-contain transition-all duration-300",
              scrolled ? "h-7" : "h-8",
            )}
          />
        </Link>

        <div className="hidden md:flex items-center gap-gutter">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(link.href + "/");
            const mega = MEGA_BY_HREF[link.href];

            if (!mega) {
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "font-body-md text-body-md font-semibold transition-colors duration-200 hover:text-nomatic-mint",
                    active ? "text-nomatic-mint" : "text-nomatic-navy",
                  )}
                >
                  {link.label}
                </Link>
              );
            }

            const isOpen = openMenu === link.href;
            return (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => hoverOpen(link.href)}
                onMouseLeave={hoverClose}
              >
                <button
                  type="button"
                  aria-label={`${isOpen ? "Close" : "Open"} ${link.label} menu`}
                  aria-expanded={isOpen}
                  onClick={() => setOpenMenu(isOpen ? null : link.href)}
                  className={cn(
                    "flex items-center gap-1 py-4 font-body-md text-body-md font-semibold transition-colors duration-200 hover:text-nomatic-mint leading-none",
                    active || isOpen ? "text-nomatic-mint" : "text-nomatic-navy",
                  )}
                >
                  {link.label}
                  <Icon
                    name="expand_more"
                    className={cn(
                      "text-[20px] leading-none transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="absolute right-0 top-full pt-2 w-[92vw] max-w-[720px] z-50 animate-mega">
                    <MegaCard
                      mega={mega}
                      overview={{ label: link.label, href: link.href }}
                      onNavigate={() => setOpenMenu(null)}
                    />
                  </div>
                )}
              </div>
            );
          })}
          <Button href={SITE.bookingUrl} variant="primary" size="sm">
            Book a Call
          </Button>
        </div>

        <button
          className="md:hidden p-2 text-nomatic-navy relative z-[110]"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "close" : "menu"} className="text-3xl" />
        </button>
      </nav>

      {/* Mobile full-screen overlay */}
      <div
        className={cn(
          "fixed inset-0 z-[100] bg-nomatic-navy flex flex-col p-margin-mobile md:hidden transition-transform duration-500 ease-in-out",
          open ? "translate-x-0" : "translate-x-full",
        )}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
          <span className="text-[400px] font-bold text-white font-geist leading-none">
            N
          </span>
        </div>

        <div className="flex justify-between items-center mb-12 relative z-10">
          <Image
            src="/logos/logo-dark-bg-trim.png"
            alt="Nomatic AI"
            width={720}
            height={107}
            className="h-8 w-auto object-contain"
          />
        </div>

        <nav
          aria-label="Mobile"
          className="flex flex-col items-center justify-center flex-grow gap-7 relative z-10"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-4xl font-bold text-nomatic-mint hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Button
            href={SITE.bookingUrl}
            variant="primary"
            size="lg"
            onClick={() => setOpen(false)}
            className="mt-6"
          >
            Book a Call
          </Button>
        </nav>

        <div className="mt-auto flex flex-col items-center gap-4 pb-4 relative z-10">
          <div className="flex gap-6 text-white/60">
            <Link href="/contact" onClick={() => setOpen(false)} className="hover:text-white text-sm">
              Contact
            </Link>
            <Link href="/privacy" onClick={() => setOpen(false)} className="hover:text-white text-sm">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
