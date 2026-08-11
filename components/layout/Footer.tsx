import Link from "next/link";
import Image from "next/image";
import { FOOTER_LINKS, SITE } from "@/lib/constants";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="w-full bg-nomatic-navy">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop py-unit-xl max-w-full mx-auto">
        {/* Newsletter band */}
        <div className="md:col-span-12 mb-16 border-b border-white/10 pb-16">
          <div className="max-w-2xl relative">
            <h2 className="font-headline-lg text-headline-lg font-bold text-white mb-4">
              Join the Nomatic AI Newsletter
            </h2>
            <p className="font-body-md text-white/70 mb-8">
              Weekly insights on marketing automation, SEO, and the tools we&apos;re
              building.
            </p>
            <NewsletterForm source="footer" />
          </div>
        </div>

        {/* Brand column */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <Image
            src="/logos/logo-dark-bg-trim.png"
            alt="Nomatic AI"
            width={720}
            height={107}
            className="h-10 w-auto object-contain"
          />
          <p className="font-body-md text-white/60 max-w-xs">
            Engineering growth through the perfect marriage of human intelligence
            and AI speed.
          </p>
          <p className="font-body-md text-white/40 mt-auto">
            © {year} {SITE.name}. All rights reserved.
          </p>
        </div>

        {/* Link columns */}
        <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading} className="flex flex-col gap-4">
              <h3 className="font-bold text-white uppercase tracking-wider text-sm font-geist">
                {heading}
              </h3>
              <nav className="flex flex-col gap-2">
                {links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-white/60 hover:text-nomatic-mint transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
