import { getServiceSupabase } from "@/lib/supabase/server";
import { FREE_GENERATION_LIMIT } from "@/lib/constants";

/**
 * In-memory fallback counter (per server instance) used when Supabase isn't
 * configured yet. Not durable — Supabase is the source of truth in production.
 */
const memory = new Map<string, number>();

export type UsageCheck = {
  allowed: boolean;
  count: number;
  limit: number;
  requiresEmail: boolean;
};

/**
 * Count how many times a session has used tools and decide whether another
 * free generation is allowed. If an email has been captured, usage is
 * effectively unlimited (we still log it).
 */
export async function checkUsage(
  sessionId: string,
  hasEmail: boolean,
): Promise<UsageCheck> {
  if (hasEmail) {
    return {
      allowed: true,
      count: 0,
      limit: FREE_GENERATION_LIMIT,
      requiresEmail: false,
    };
  }

  const supabase = getServiceSupabase();
  let count = 0;

  if (supabase) {
    const { count: dbCount } = await supabase
      .from("tool_usage")
      .select("id", { count: "exact", head: true })
      .eq("session_id", sessionId)
      .is("email", null);
    count = dbCount ?? 0;
  } else {
    count = memory.get(sessionId) ?? 0;
  }

  const allowed = count < FREE_GENERATION_LIMIT;
  return {
    allowed,
    count,
    limit: FREE_GENERATION_LIMIT,
    requiresEmail: !allowed,
  };
}

/** Log a tool use to Supabase (analytics) + bump the in-memory fallback. */
export async function logUsage(params: {
  toolSlug: string;
  sessionId: string;
  email?: string | null;
  inputSummary?: string;
}) {
  const supabase = getServiceSupabase();
  if (supabase) {
    await supabase.from("tool_usage").insert({
      tool_slug: params.toolSlug,
      session_id: params.sessionId,
      email: params.email ?? null,
      input_summary: params.inputSummary?.slice(0, 500) ?? null,
    });
  } else if (!params.email) {
    memory.set(params.sessionId, (memory.get(params.sessionId) ?? 0) + 1);
  }
}
