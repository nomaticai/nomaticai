import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Nomatic AI collects, uses, and protects your data.",
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="August 2026">
      <p>
        Nomatic AI (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy.
        This policy explains what we collect and why.
      </p>
      <h2>Information we collect</h2>
      <p>
        Contact details you submit through our forms (name, email, company,
        message), newsletter emails, and anonymous usage of our free AI tools.
      </p>
      <h2>How we use it</h2>
      <p>
        To respond to inquiries, deliver requested content, improve our tools,
        and — with your consent — send occasional updates. We never sell your
        data.
      </p>
      <h2>AI tools</h2>
      <p>
        Inputs to our AI tools are processed to generate your result and may be
        logged in aggregate for product analytics. Do not submit confidential
        information.
      </p>
      <h2>Your rights</h2>
      <p>
        You can request access to or deletion of your data at any time by
        contacting us.
      </p>
    </LegalPage>
  );
}
