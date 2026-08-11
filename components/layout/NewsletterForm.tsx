"use client";

import { useState } from "react";

export function NewsletterForm({ source = "footer" }: { source?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("ok");
      setMessage("You're in. Watch your inbox.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-4">
      <label htmlFor={`newsletter-${source}`} className="sr-only">
        Email address
      </label>
      <input
        id={`newsletter-${source}`}
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="flex-grow px-6 py-3 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-nomatic-mint"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="bg-nomatic-mint text-nomatic-navy px-8 py-3 rounded-lg font-bold font-geist hover:bg-white transition-colors disabled:opacity-60"
      >
        {status === "loading" ? "…" : "Subscribe"}
      </button>
      {message && (
        <p
          role="status"
          className={`sm:absolute sm:mt-14 text-sm ${
            status === "error" ? "text-red-300" : "text-nomatic-mint"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
