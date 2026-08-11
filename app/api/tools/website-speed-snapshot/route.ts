import { NextResponse } from "next/server";
import { logUsage } from "@/lib/tools/usage";

export const runtime = "nodejs";
export const maxDuration = 30;

function normalizeUrl(input: string): string | null {
  try {
    const u = new URL(input.startsWith("http") ? input : `https://${input}`);
    if (!["http:", "https:"].includes(u.protocol)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const { url, sessionId } = await req.json().catch(() => ({}));
  const target = normalizeUrl(String(url || ""));
  if (!target) {
    return NextResponse.json({ error: "Enter a valid URL." }, { status: 400 });
  }

  const key = process.env.PAGESPEED_API_KEY;
  const api = new URL(
    "https://www.googleapis.com/pagespeedonline/v5/runPagespeed",
  );
  api.searchParams.set("url", target);
  api.searchParams.set("strategy", "mobile");
  ["performance", "seo", "accessibility", "best-practices"].forEach((c) =>
    api.searchParams.append("category", c),
  );
  if (key) api.searchParams.set("key", key);

  try {
    const res = await fetch(api.toString());
    if (!res.ok) {
      const detail = await res.text();
      console.error("pagespeed error", detail);
      return NextResponse.json(
        { error: "Could not analyze that URL. Check it and try again." },
        { status: 502 },
      );
    }
    const data = await res.json();
    const lr = data.lighthouseResult ?? {};
    const cats = lr.categories ?? {};
    const audits = lr.audits ?? {};

    const scores = {
      performance: Math.round((cats.performance?.score ?? 0) * 100),
      seo: Math.round((cats.seo?.score ?? 0) * 100),
      accessibility: Math.round((cats.accessibility?.score ?? 0) * 100),
      bestPractices: Math.round((cats["best-practices"]?.score ?? 0) * 100),
    };

    const metrics = {
      lcp: audits["largest-contentful-paint"]?.displayValue ?? "—",
      cls: audits["cumulative-layout-shift"]?.displayValue ?? "—",
      tbt: audits["total-blocking-time"]?.displayValue ?? "—",
      fcp: audits["first-contentful-paint"]?.displayValue ?? "—",
      speedIndex: audits["speed-index"]?.displayValue ?? "—",
    };

    const opportunities = Object.values(audits)
      .filter(
        (a: unknown): a is { title: string; score: number | null; details?: { overallSavingsMs?: number } } => {
          const audit = a as { score?: number | null; details?: { type?: string } };
          return (
            audit.score !== null &&
            (audit.score ?? 1) < 0.9 &&
            audit.details?.type === "opportunity"
          );
        },
      )
      .sort(
        (a, b) =>
          (b.details?.overallSavingsMs ?? 0) - (a.details?.overallSavingsMs ?? 0),
      )
      .slice(0, 5)
      .map((a) => a.title);

    await logUsage({
      toolSlug: "website-speed-snapshot",
      sessionId: String(sessionId || "anon"),
      inputSummary: target,
    });

    return NextResponse.json({ url: target, scores, metrics, opportunities });
  } catch (err) {
    console.error("speed snapshot error", err);
    return NextResponse.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 },
    );
  }
}
