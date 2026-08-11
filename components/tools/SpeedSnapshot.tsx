"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useSessionId } from "./useSessionId";

type Result = {
  url: string;
  scores: { performance: number; seo: number; accessibility: number; bestPractices: number };
  metrics: { lcp: string; cls: string; tbt: string; fcp: string; speedIndex: string };
  opportunities: string[];
};

function scoreColor(n: number) {
  if (n >= 90) return "text-secondary";
  if (n >= 50) return "text-amber-500";
  return "text-error";
}

function Ring({ label, score }: { label: string; score: number }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20">
        <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
          <circle cx="18" cy="18" r="15.9" fill="none" stroke="#EAF6F3" strokeWidth="3" />
          <circle
            cx="18"
            cy="18"
            r="15.9"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={`${score}, 100`}
            strokeLinecap="round"
            className={scoreColor(score)}
          />
        </svg>
        <span className={`absolute inset-0 flex items-center justify-center font-bold ${scoreColor(score)}`}>
          {score}
        </span>
      </div>
      <span className="text-xs font-geist font-semibold text-nomatic-navy text-center">{label}</span>
    </div>
  );
}

export function SpeedSnapshot() {
  const sessionId = useSessionId();
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/tools/website-speed-snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, sessionId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Analysis failed.");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <form onSubmit={run} className="flex flex-col sm:flex-row gap-3 mb-8">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://yourwebsite.com"
          required
          className="flex-grow px-5 py-3 rounded-lg bg-white border border-nomatic-navy/10 focus:outline-none focus:border-nomatic-mint focus:ring-2 focus:ring-nomatic-mint/30"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-nomatic-mint text-nomatic-navy font-geist font-semibold hover:bg-nomatic-navy hover:text-white transition-colors disabled:opacity-60"
        >
          {loading ? (
            <>
              <span className="w-2 h-2 rounded-full bg-current animate-pulse-slow" /> Analyzing…
            </>
          ) : (
            <>
              <Icon name="speed" /> Analyze
            </>
          )}
        </button>
      </form>

      {error && <p role="alert" className="text-error text-sm mb-6">{error}</p>}

      {loading && (
        <div className="bg-white rounded-xl diffused-shadow p-8 animate-pulse text-center text-nomatic-navy/40">
          Running Lighthouse via Google PageSpeed… this can take ~15s.
        </div>
      )}

      {result && (
        <div className="bg-white rounded-xl diffused-shadow p-6 sm:p-8">
          <p className="text-sm text-nomatic-navy/60 mb-6 break-all">
            <Icon name="link" className="text-base align-middle mr-1" />
            {result.url} · mobile
          </p>
          <div className="grid grid-cols-4 gap-4 mb-8">
            <Ring label="Performance" score={result.scores.performance} />
            <Ring label="SEO" score={result.scores.seo} />
            <Ring label="Accessibility" score={result.scores.accessibility} />
            <Ring label="Best Practices" score={result.scores.bestPractices} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
            {[
              ["LCP", result.metrics.lcp],
              ["CLS", result.metrics.cls],
              ["TBT", result.metrics.tbt],
              ["FCP", result.metrics.fcp],
              ["Speed Index", result.metrics.speedIndex],
            ].map(([k, v]) => (
              <div key={k} className="bg-nomatic-mint-light rounded-lg p-3 text-center">
                <div className="text-xs font-geist font-semibold text-nomatic-navy/60">{k}</div>
                <div className="font-bold text-nomatic-navy">{v}</div>
              </div>
            ))}
          </div>

          {result.opportunities.length > 0 && (
            <div>
              <h3 className="font-geist font-semibold text-nomatic-navy mb-3">Top opportunities</h3>
              <ul className="space-y-2">
                {result.opportunities.map((o) => (
                  <li key={o} className="flex items-start gap-2 text-nomatic-navy/80">
                    <Icon name="bolt" className="text-nomatic-mint text-lg mt-0.5" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
