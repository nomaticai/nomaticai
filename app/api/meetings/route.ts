import { NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase/server";
import { sendNotification, escapeHtml } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const company = String(body.company || "").trim();
    const slot = String(body.selected_slot || "").trim();

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !slot) {
      return NextResponse.json(
        { error: "Please provide your name, a valid email, and pick a slot." },
        { status: 400 },
      );
    }

    const supabase = getServiceSupabase();
    if (supabase) {
      const { error } = await supabase.from("meetings").insert({
        name,
        email,
        company: company || null,
        selected_slot: slot,
        status: "requested",
      });
      if (error) throw error;
    }

    // Notify the team.
    await sendNotification({
      subject: `New meeting request: ${name} — ${slot}`,
      replyTo: email,
      html: `
        <h2>New meeting request</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || "—")}</p>
        <p><strong>Requested slot:</strong> ${escapeHtml(slot)}</p>
      `,
    });

    // Confirmation to the requester (best-effort).
    await sendNotification({
      to: email,
      subject: "Your Nomatic AI meeting request",
      html: `
        <h2>Thanks, ${escapeHtml(name.split(" ")[0] || "there")}!</h2>
        <p>We've received your request for <strong>${escapeHtml(slot)}</strong>.</p>
        <p>A member of our team will confirm shortly. Talk soon,<br/>The Nomatic AI Team</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("meetings error", err);
    return NextResponse.json(
      { error: "Could not book that slot. Please try again." },
      { status: 500 },
    );
  }
}
