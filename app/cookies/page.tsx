import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How Nomatic AI uses cookies and similar technologies.",
  robots: { index: false },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" updated="August 2026">
      <p>We use a minimal set of cookies and similar technologies.</p>
      <h2>Essential</h2>
      <p>
        Required for the site to function, including a local session identifier
        used to rate-limit our free tools.
      </p>
      <h2>Analytics</h2>
      <p>
        With your consent, we use privacy-respecting analytics (Vercel Analytics
        and, where enabled, Google Analytics) to understand aggregate usage.
      </p>
      <h2>Managing cookies</h2>
      <p>
        You can control cookies through your browser settings. Disabling some may
        affect functionality.
      </p>
    </LegalPage>
  );
}
