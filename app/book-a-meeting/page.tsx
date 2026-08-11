import type { Metadata } from "next";
import { BookingFlow } from "@/components/forms/BookingFlow";
import { Icon } from "@/components/ui/Icon";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a Meeting",
  description:
    "Book a free 15-minute fit assessment with Nomatic AI. No pressure, no sales pitch — just a direct line to growth experts.",
  alternates: { canonical: `${SITE.url}/book-a-meeting` },
};

const STEPS = [
  { title: "15-min Fit Assessment", body: "A quick conversation to understand your goals and see if we're a fit." },
  { title: "Technical Audit Overview", body: "High-level feedback on your current search presence and tech stack." },
  { title: "Custom Growth Roadmap", body: "Exactly how we'd scale your brand, with projected timelines and ROI." },
];

export default function BookMeetingPage() {
  return (
    <main className="pt-20">
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-nomatic-mint-light border border-nomatic-mint/30 mb-6">
              <Icon name="verified_user" className="text-nomatic-mint text-base" />
              <span className="text-sm font-bold text-nomatic-navy">
                No-pressure, no-sales-pitch guarantee
              </span>
            </div>
            <h1 className="font-display-lg text-4xl sm:text-6xl font-bold text-nomatic-navy mb-6 text-balance">
              Book your growth session.
            </h1>
            <p className="text-body-lg text-nomatic-navy/80 mb-10 max-w-lg">
              Pick a time that works for you. In 15 minutes you&apos;ll walk away
              with a clear read on where your biggest growth levers are.
            </p>
            <ul className="space-y-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-nomatic-mint/10 flex items-center justify-center font-bold text-nomatic-navy">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-nomatic-navy">{s.title}</p>
                    <p className="text-sm text-nomatic-navy/60">{s.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <BookingFlow />
        </div>
      </section>
    </main>
  );
}
