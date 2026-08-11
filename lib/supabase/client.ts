import { createClient, SupabaseClient } from "@supabase/supabase-js";

/**
 * Browser Supabase client using the public anon key (RLS enforced).
 * Used for public reads of published blog/case-study content.
 */
let cached: SupabaseClient | null = null;

export function getBrowserSupabase(): SupabaseClient | null {
  if (cached) return cached;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  cached = createClient(url, anonKey);
  return cached;
}
