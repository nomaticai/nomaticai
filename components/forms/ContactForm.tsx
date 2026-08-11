"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SERVICES } from "@/lib/constants";

const fieldCls =
  "w-full px-4 py-3 rounded-lg bg-white border border-nomatic-navy/10 text-nomatic-navy placeholder:text-nomatic-navy/30 focus:outline-none focus:border-nomatic-mint focus:ring-2 focus:ring-nomatic-mint/30 transition";

export function ContactForm({ sourcePage = "/contact" }: { sourcePage?: string }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service_interested: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source_page: sourcePage }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("ok");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "ok") {
    return (
      <div className="bg-white rounded-xl diffused-shadow p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-nomatic-mint-light flex items-center justify-center mx-auto mb-6">
          <Icon name="check_circle" filled className="text-4xl text-secondary" />
        </div>
        <h3 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-2">
          Message sent
        </h3>
        <p className="text-nomatic-navy/70">
          Thanks, {form.name.split(" ")[0] || "there"}. We&apos;ll get back to you
          within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="bg-white rounded-xl diffused-shadow p-6 sm:p-8 flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-geist font-semibold text-nomatic-navy">Name *</span>
          <input required value={form.name} onChange={set("name")} className={fieldCls} placeholder="Jane Doe" />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-geist font-semibold text-nomatic-navy">Email *</span>
          <input required type="email" value={form.email} onChange={set("email")} className={fieldCls} placeholder="jane@company.com" />
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-geist font-semibold text-nomatic-navy">Company</span>
          <input value={form.company} onChange={set("company")} className={fieldCls} placeholder="Acme Inc." />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-geist font-semibold text-nomatic-navy">Service of interest</span>
          <select value={form.service_interested} onChange={set("service_interested")} className={fieldCls}>
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
            <option value="Multiple / Not sure">Multiple / Not sure</option>
          </select>
        </label>
      </div>
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-geist font-semibold text-nomatic-navy">How can we help? *</span>
        <textarea required rows={5} value={form.message} onChange={set("message")} className={fieldCls} placeholder="Tell us about your goals…" />
      </label>

      {error && <p role="alert" className="text-error text-sm">{error}</p>}

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex items-center justify-center gap-2 rounded-lg font-geist font-semibold px-8 py-3 bg-nomatic-mint text-nomatic-navy hover:bg-nomatic-navy hover:text-white transition-colors active:scale-[0.98] disabled:opacity-60 self-start"
      >
        {status === "loading" ? "Sending…" : "Send message"}
        {status !== "loading" && <Icon name="send" className="text-base" />}
      </button>
    </form>
  );
}
