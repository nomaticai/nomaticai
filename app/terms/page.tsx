import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing use of the Nomatic AI website and tools.",
  robots: { index: false },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="August 2026">
      <p>
        By using this website and its free tools, you agree to these terms.
      </p>
      <h2>Use of our tools</h2>
      <p>
        Our free tools are provided &ldquo;as is&rdquo; for informational
        purposes. Outputs are AI-assisted estimates and should be reviewed before
        use. We are not liable for decisions made based on them.
      </p>
      <h2>Acceptable use</h2>
      <p>
        You agree not to misuse the tools, attempt to overload our systems, or
        submit unlawful content.
      </p>
      <h2>Intellectual property</h2>
      <p>
        The Nomatic AI brand, site design, and tooling are our property. Content
        you generate with our tools is yours to use.
      </p>
    </LegalPage>
  );
}
