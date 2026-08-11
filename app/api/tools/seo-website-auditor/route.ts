import { NextResponse } from "next/server";
import { claudeComplete } from "@/lib/anthropic";
import { logUsage } from "@/lib/tools/usage";

export const runtime = "nodejs";
export const maxDuration = 45;

function normalizeUrl(input: string): string | null {
  try {
    const u = new URL(input.startsWith("http") ? input : `https://${input}`);
    if (!["http:", "https:"].includes(u.protocol)) return null;
    return u.toString();
  } catch {
    return null;
  }
}

function extractSignals(html: string) {
  const pick = (re: RegExp) => (html.match(re)?.[1] ?? "").trim();
  const countAll = (re: RegExp) => (html.match(re) || []).length;

  const title = pick(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const metaDesc = pick(
    /<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i,
  );
  const canonical = pick(
    /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']*)["']/i,
  );
  const viewport = /<meta[^>]+name=["']viewport["']/i.test(html);
  const ogTags = countAll(/<meta[^>]+property=["']og:/gi);
  const h1s = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || []).map((h) =>
    h.replace(/<[^>]+>/g, "").trim(),
  );
  const h2Count = countAll(/<h2[^>]*>/gi);
  const imgTotal = countAll(/<img\b/gi);
  const imgNoAlt = countAll(/<img\b(?![^>]*\balt=)[^>]*>/gi);
  const jsonLd = countAll(/application\/ld\+json/gi);
  const wordCount = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    title,
    titleLength: title.length,
    metaDesc,
    metaDescLength: metaDesc.length,
    canonical: canonical || null,
    hasViewport: viewport,
    ogTagCount: ogTags,
    h1s,
    h1Count: h1s.length,
    h2Count,
    imgTotal,
    imgMissingAlt: imgNoAlt,
    jsonLdBlocks: jsonLd,
    approxWordCount: wordCount,
  };
}

export async function POST(req: Request) {
  const { url, sessionId, email } = await req.json().catch(() => ({}));

  if (!email || !/^\S+@\S+\.\S+$/.test(String(email))) {
    return NextResponse.json(
      { requiresEmail: true, error: "Enter your email to run the full audit — free." },
      { status: 403 },
    );
  }

  const target = normalizeUrl(String(url || ""));
  if (!target) {
    return NextResponse.json({ error: "Enter a valid URL." }, { status: 400 });
  }

  let html = "";
  try {
    const res = await fetch(target, {
      headers: { "User-Agent": "NomaticAI-SEO-Auditor/1.0" },
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) {
      return NextResponse.json(
        { error: `The page returned ${res.status}. Check the URL.` },
        { status: 502 },
      );
    }
    html = await res.text();
  } catch {
    return NextResponse.json(
      { error: "Couldn't fetch that URL (timeout or blocked). Try another." },
      { status: 502 },
    );
  }

  const signals = extractSignals(html);

  if (!process.env.ANTHROPIC_API_KEY) {
    // Still return the raw signals if Claude isn't configured.
    return NextResponse.json({ url: target, signals, report: null });
  }

  try {
    const report = await claudeComplete({
      system:
        "You are a senior technical SEO auditor. Given extracted on-page signals, produce a concise Markdown report with: an overall score out of 100 (with a one-line rationale), a '## Top issues' list (most impactful first, each with why it matters + the fix), and a '## Quick wins' list. Be specific and reference the actual values.",
      user: `Audit this page: ${target}\n\nExtracted signals (JSON):\n${JSON.stringify(
        signals,
        null,
        2,
      )}`,
      maxTokens: 1400,
      temperature: 0.3,
    });

    await logUsage({
      toolSlug: "seo-website-auditor",
      sessionId: String(sessionId || "anon"),
      email: String(email),
      inputSummary: target,
    });

    return NextResponse.json({ url: target, signals, report });
  } catch (err) {
    console.error("seo auditor error", err);
    return NextResponse.json(
      { error: "Audit failed. Please try again." },
      { status: 500 },
    );
  }
}
