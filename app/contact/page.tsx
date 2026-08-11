import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Nomatic AI. Tell us about your growth goals and we'll get back within one business day.",
  alternates: { canonical: `${SITE.url}/contact` },
};

const POINTS = [
  { icon: "schedule", title: "Fast response", body: "We reply within one business day — usually much sooner." },
  { icon: "public", title: "Global team", body: "Serving brands across India, Canada, the USA, and China." },
  { icon: "verified_user", title: "No hard sell", body: "A genuine conversation about fit, not a sales pitch." },
];

export default function ContactPage() {
  return (
    <main className="pt-20">
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-6 text-balance">
              Let&apos;s build your growth engine.
            </h1>
            <p className="text-body-lg text-nomatic-navy/80 mb-10 max-w-lg">
              Tell us where you want to go. We&apos;ll tell you exactly how
              we&apos;d get you there — no fluff, no gatekeeping.
            </p>
            <ul className="space-y-6 mb-10">
              {POINTS.map((p) => (
                <li key={p.title} className="flex gap-4">
                  <div className="w-11 h-11 rounded-lg bg-nomatic-mint-light flex items-center justify-center flex-shrink-0">
                    <Icon name={p.icon} className="text-nomatic-navy" />
                  </div>
                  <div>
                    <p className="font-semibold text-nomatic-navy">{p.title}</p>
                    <p className="text-nomatic-navy/60 text-sm">{p.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="rounded-xl bg-nomatic-mint-light border border-nomatic-mint/30 p-6">
              <p className="font-semibold text-nomatic-navy mb-1">
                Prefer to book a time directly?
              </p>
              <p className="text-sm text-nomatic-navy/60 mb-4">
                Grab a slot for a 15-minute fit assessment.
              </p>
              <Button href={SITE.bookingUrl} variant="dark" size="sm">
                Book a meeting
              </Button>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
