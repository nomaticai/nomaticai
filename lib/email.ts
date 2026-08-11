import { Resend } from "resend";

let cached: Resend | null = null;

function getResend(): Resend | null {
  if (cached) return cached;
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  cached = new Resend(key);
  return cached;
}

/**
 * Send a transactional notification. No-ops gracefully (returns false) when
 * Resend isn't configured, so forms still succeed in dev.
 */
export async function sendNotification(opts: {
  subject: string;
  html: string;
  to?: string;
  replyTo?: string;
}): Promise<boolean> {
  const resend = getResend();
  const to = opts.to || process.env.CONTACT_NOTIFY_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL || "Nomatic AI <onboarding@resend.dev>";
  if (!resend || !to) return false;
  try {
    await resend.emails.send({
      from,
      to,
      subject: opts.subject,
      html: opts.html,
      replyTo: opts.replyTo,
    });
    return true;
  } catch (err) {
    console.error("email send error", err);
    return false;
  }
}

export function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
