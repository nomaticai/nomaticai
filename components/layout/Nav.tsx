"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { useStickyNav } from "@/components/primitives/useStickyNav";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function Nav() {
  const scrolled = useStickyNav(24);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header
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
          {/* Full lockup on the light nav background (Section 3 rule) */}
          <Image
            src="/logos/logo-light-bg.png"
            alt="Nomatic AI"
            width={140}
            height={32}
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
          })}
          <Button href={SITE.bookingUrl} variant="primary" size="sm">
            Book a Call
          </Button>
        </div>

        <button
          className="md:hidden p-2 text-nomatic-navy"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "close" : "menu"} className="text-3xl" />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-nomatic-mint/20 bg-white px-margin-mobile py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-body-md text-body-md font-semibold text-nomatic-navy hover:text-nomatic-mint"
            >
              {link.label}
            </Link>
          ))}
          <Button
            href={SITE.bookingUrl}
            variant="primary"
            size="sm"
            className="w-full"
            onClick={() => setOpen(false)}
          >
            Book a Call
          </Button>
        </div>
      )}
    </header>
  );
}
