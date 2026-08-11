"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Generate the next `count` weekday dates starting tomorrow. */
function nextWeekdays(count: number): Date[] {
  const days: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) days.push(new Date(d));
  }
  return days;
}

const TIMES = ["9:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "4:30 PM"];

export function BookingFlow() {
  const dates = useMemo(() => nextWeekdays(5), []);
  const [dateIdx, setDateIdx] = useState(0);
  const [time, setTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", company: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  const selectedDate = dates[dateIdx];
  const slotLabel =
    time &&
    `${selectedDate.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    })} at ${time}`;

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!slotLabel) return;
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/meetings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, selected_slot: slotLabel }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not book.");
      setStatus("ok");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Could not book.");
    }
  }

  if (status === "ok") {
    return (
      <div className="bg-white rounded-xl diffused-shadow p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-nomatic-mint-light flex items-center justify-center mx-auto mb-6">
          <Icon name="event_available" filled className="text-4xl text-secondary" />
        </div>
        <h3 className="font-headline-lg text-2xl font-bold text-nomatic-navy mb-2">
          Request received
        </h3>
        <p className="text-nomatic-navy/70 mb-1">
          You&apos;re tentatively set for <strong>{slotLabel}</strong>.
        </p>
        <p className="text-nomatic-navy/60 text-sm">
          We&apos;ll email {form.email} to confirm shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl diffused-shadow p-6 sm:p-8">
      {/* Date picker */}
      <p className="font-geist font-semibold text-nomatic-navy mb-3">1. Pick a day</p>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {dates.map((d, i) => (
          <button
            key={i}
            onClick={() => {
              setDateIdx(i);
              setTime(null);
            }}
            className={`flex flex-col items-center px-4 py-3 rounded-lg border min-w-[72px] transition-colors ${
              i === dateIdx
                ? "bg-nomatic-navy text-white border-nomatic-navy"
                : "bg-white text-nomatic-navy border-nomatic-navy/10 hover:border-nomatic-mint"
            }`}
          >
            <span className="text-xs uppercase tracking-wide opacity-70">
              {d.toLocaleDateString("en-US", { weekday: "short" })}
            </span>
            <span className="text-lg font-bold">{d.getDate()}</span>
            <span className="text-xs opacity-70">
              {d.toLocaleDateString("en-US", { month: "short" })}
            </span>
          </button>
        ))}
      </div>

      {/* Time picker */}
      <p className="font-geist font-semibold text-nomatic-navy mb-3">2. Pick a time</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
        {TIMES.map((t) => (
          <button
            key={t}
            onClick={() => setTime(t)}
            className={`py-2.5 rounded-lg border text-sm font-semibold transition-colors ${
              time === t
                ? "bg-nomatic-mint text-nomatic-navy border-nomatic-mint"
                : "bg-white text-nomatic-navy border-nomatic-navy/10 hover:border-nomatic-mint"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Details */}
      <form onSubmit={submit} className="border-t border-nomatic-navy/10 pt-6">
        <p className="font-geist font-semibold text-nomatic-navy mb-3">3. Your details</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <input
            required
            placeholder="Full name"
            value={form.name}
            onChange={set("name")}
            className="px-4 py-3 rounded-lg bg-white border border-nomatic-navy/10 focus:outline-none focus:border-nomatic-mint focus:ring-2 focus:ring-nomatic-mint/30"
          />
          <input
            required
            type="email"
            placeholder="Work email"
            value={form.email}
            onChange={set("email")}
            className="px-4 py-3 rounded-lg bg-white border border-nomatic-navy/10 focus:outline-none focus:border-nomatic-mint focus:ring-2 focus:ring-nomatic-mint/30"
          />
        </div>
        <input
          placeholder="Company (optional)"
          value={form.company}
          onChange={set("company")}
          className="w-full px-4 py-3 rounded-lg bg-white border border-nomatic-navy/10 focus:outline-none focus:border-nomatic-mint focus:ring-2 focus:ring-nomatic-mint/30 mb-4"
        />

        {slotLabel && (
          <p className="text-sm text-nomatic-navy/70 mb-4 flex items-center gap-2">
            <Icon name="event" className="text-nomatic-mint" />
            {slotLabel}
          </p>
        )}
        {error && <p role="alert" className="text-error text-sm mb-4">{error}</p>}

        <button
          type="submit"
          disabled={!time || status === "loading"}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg font-geist font-semibold px-8 py-3 bg-nomatic-mint text-nomatic-navy hover:bg-nomatic-navy hover:text-white transition-colors active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
        >
          {status === "loading" ? "Booking…" : "Confirm meeting"}
          {status !== "loading" && <Icon name="arrow_forward" className="text-base" />}
        </button>
      </form>
    </div>
  );
}
