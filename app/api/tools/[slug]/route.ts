import { NextResponse } from "next/server";
import { getAiTool } from "@/lib/tools/ai-tools";
import { getTool } from "@/lib/constants";
import { claudeComplete } from "@/lib/anthropic";
import { checkUsage, logUsage } from "@/lib/tools/usage";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(
  req: Request,
  ctx: { params: Promise<{ slug: string }> },
) {
  const { slug } = await ctx.params;
  const def = getAiTool(slug);
  if (!def) {
    return NextResponse.json({ error: "Unknown tool." }, { status: 404 });
  }

  let body: { values?: Record<string, string>; sessionId?: string; email?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const values = body.values ?? {};
  const sessionId = (body.sessionId || "anon").slice(0, 100);
  const email = body.email?.trim() || null;
  const meta = getTool(slug);
  const isGated = Boolean(meta?.gated);

  // Validate required fields
  for (const f of def.fields) {
    if (f.required && !values[f.name]?.trim()) {
      return NextResponse.json(
        { error: `Please fill in "${f.label}".` },
        { status: 400 },
      );
    }
  }

  // Gated tools require an email up-front.
  if (isGated && !email) {
    return NextResponse.json(
      { requiresEmail: true, error: "This tool requires an email to continue." },
      { status: 403 },
    );
  }

  // Rate limit / email gate after free generations are exhausted.
  const usage = await checkUsage(sessionId, Boolean(email));
  if (!usage.allowed) {
    return NextResponse.json(
      {
        requiresEmail: true,
        error: `You've used your ${usage.limit} free generations. Enter your email to keep going — it's free.`,
      },
      { status: 429 },
    );
  }

  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      {
        error:
          "AI tools are not configured yet (missing ANTHROPIC_API_KEY). Add it to .env.local.",
      },
      { status: 503 },
    );
  }

  try {
    const output = await claudeComplete({
      system: def.system,
      user: def.buildUser(values),
      maxTokens: def.maxTokens ?? 1024,
      temperature: def.temperature ?? 0.7,
    });

    await logUsage({
      toolSlug: slug,
      sessionId,
      email,
      inputSummary: Object.values(values).join(" | "),
    });

    return NextResponse.json({ output, kind: def.output });
  } catch (err) {
    console.error(`tool ${slug} error`, err);
    return NextResponse.json(
      { error: "Generation failed. Please try again in a moment." },
      { status: 500 },
    );
  }
}
