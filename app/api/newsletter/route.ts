import { NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { email, source } = await req.json();
    if (!email || typeof email !== "string" || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    const supabase = getServiceSupabase();
    if (!supabase) {
      // Not configured yet — accept gracefully so the UI still works in dev.
      return NextResponse.json({ ok: true, stored: false });
    }

    const { error } = await supabase
      .from("newsletter_subscribers")
      .upsert(
        { email: email.toLowerCase().trim(), source: source ?? "site" },
        { onConflict: "email", ignoreDuplicates: true },
      );

    if (error) throw error;
    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("newsletter error", err);
    return NextResponse.json(
      { error: "Could not subscribe right now. Please try again." },
      { status: 500 },
    );
  }
}
