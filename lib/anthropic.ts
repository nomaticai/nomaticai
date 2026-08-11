import Anthropic from "@anthropic-ai/sdk";

let cached: Anthropic | null = null;

/** Server-only Anthropic client. Never import from client components. */
export function getAnthropic(): Anthropic {
  if (cached) return cached;
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY is not set. Add it to .env.local to enable AI tools.",
    );
  }
  cached = new Anthropic({ apiKey });
  return cached;
}

export const CLAUDE_MODEL =
  process.env.ANTHROPIC_MODEL || "claude-sonnet-4-5-20250929";

/**
 * Helper: run a single-turn completion and return the concatenated text.
 * Optionally enforce a system prompt and a max token budget.
 */
export async function claudeComplete(opts: {
  system?: string;
  user: string;
  maxTokens?: number;
  temperature?: number;
}): Promise<string> {
  const client = getAnthropic();
  const msg = await client.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: opts.maxTokens ?? 1024,
    temperature: opts.temperature ?? 0.7,
    system: opts.system,
    messages: [{ role: "user", content: opts.user }],
  });
  return msg.content
    .filter((b): b is Anthropic.TextBlock => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .trim();
}
