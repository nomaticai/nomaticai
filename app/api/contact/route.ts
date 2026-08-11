import { NextResponse } from "next/server";
import { getServiceSupabase } from "@/lib/supabase/server";
import { sendNotification, escapeHtml } from "@/lib/email";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const company = String(body.company || "").trim();
    const service = String(body.service_interested || "").trim();
    const message = String(body.message || "").trim();
    const sourcePage = String(body.source_page || "/contact").trim();

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, a valid email, and a message." },
        { status: 400 },
      );
    }

    const supabase = getServiceSupabase();
    if (supabase) {
      const { error } = await supabase.from("leads").insert({
        name,
        email,
        company: company || null,
        service_interested: service || null,
        message,
        source_page: sourcePage,
      });
      if (error) throw error;
    }

    await sendNotification({
      subject: `New lead: ${name}${company ? ` (${company})` : ""}`,
      replyTo: email,
      html: `
        <h2>New contact form submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || "—")}</p>
        <p><strong>Service:</strong> ${escapeHtml(service || "—")}</p>
        <p><strong>Source:</strong> ${escapeHtml(sourcePage)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("contact error", err);
    return NextResponse.json(
      { error: "Could not send your message. Please try again." },
      { status: 500 },
    );
  }
}
