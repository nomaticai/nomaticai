import { NextResponse } from "next/server";
import { logUsage } from "@/lib/tools/usage";

export async function POST(req: Request) {
  try {
    const { toolSlug, sessionId } = await req.json();
    if (!toolSlug || !sessionId) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    await logUsage({ toolSlug: String(toolSlug), sessionId: String(sessionId) });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}
