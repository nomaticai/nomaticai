"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Markdown } from "./Markdown";
import { CopyButton } from "./CopyButton";
import { useSessionId } from "./useSessionId";

type Signals = Record<string, unknown>;

export function SeoAuditor() {
  const sessionId = useSessionId();
  const [url, setUrl] = useState("");
  const [email, setEmail] = useState("");
  const [needEmail, setNeedEmail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<string | null>(null);
  const [signals, setSignals] = useState<Signals | null>(null);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/tools/seo-website-auditor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, sessionId, email: email || undefined }),
      });
      const data = await res.json();
      if (res.status === 403 || data.requiresEmail) {
        setNeedEmail(true);
        setError(data.error || "Enter your email to continue.");
        return;
      }
      if (!res.ok) throw new Error(data.error || "Audit failed.");
      setReport(data.report);
      setSignals(data.signals);
      setNeedEmail(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Audit failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={run} className="bg-white rounded-xl diffused-shadow p-6 sm:p-8 mb-8 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-geist font-semibold text-nomatic-navy">Website URL</span>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://yourwebsite.com"
            required
            className="px-5 py-3 rounded-lg bg-white border border-nomatic-navy/10 focus:outline-none focus:border-nomatic-mint focus:ring-2 focus:ring-nomatic-mint/30"
          />
        </label>

        {needEmail && (
          <div className="rounded-lg bg-nomatic-mint-light border border-nomatic-mint/40 p-4 flex flex-col gap-2">
            <label className="text-sm font-geist font-semibold text-nomatic-navy">
              Enter your email to run the full audit — free
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
              className="px-4 py-3 rounded-lg bg-white border border-nomatic-navy/10 focus:outline-none focus:border-nomatic-mint"
            />
          </div>
        )}

        {error && <p role="alert" className="text-error text-sm">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-nomatic-mint text-nomatic-navy font-geist font-semibold hover:bg-nomatic-navy hover:text-white transition-colors disabled:opacity-60 self-start"
        >
          {loading ? (
            <>
              <span className="w-2 h-2 rounded-full bg-current animate-pulse-slow" /> Auditing…
            </>
          ) : (
            <>
              <Icon name="troubleshoot" /> Run audit
            </>
          )}
        </button>
      </form>

      {loading && (
        <div className="bg-white rounded-xl diffused-shadow p-8 animate-pulse text-center text-nomatic-navy/40">
          Crawling the page and scoring on-page SEO…
        </div>
      )}

      {report && (
        <div className="bg-white rounded-xl diffused-shadow p-6 sm:p-8">
          <div className="flex justify-end mb-4">
            <CopyButton text={report} />
          </div>
          <Markdown>{report}</Markdown>
          {signals && (
            <details className="mt-6">
              <summary className="cursor-pointer font-geist font-semibold text-nomatic-navy">
                View raw extracted signals
              </summary>
              <pre className="mt-3 bg-nomatic-navy text-white text-xs rounded-lg p-4 overflow-x-auto">
                {JSON.stringify(signals, null, 2)}
              </pre>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
