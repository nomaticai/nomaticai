"use client";

import { useState } from "react";
import type { AiToolDef, ToolField } from "@/lib/tools/ai-tools";
import { useSessionId } from "./useSessionId";
import { CopyButton, DownloadButton } from "./CopyButton";
import { Markdown } from "./Markdown";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

function Field({
  field,
  value,
  onChange,
}: {
  field: ToolField;
  value: string;
  onChange: (v: string) => void;
}) {
  const base =
    "w-full px-4 py-3 rounded-lg bg-white border border-nomatic-navy/10 text-nomatic-navy placeholder:text-nomatic-navy/30 focus:outline-none focus:border-nomatic-mint focus:ring-2 focus:ring-nomatic-mint/30 transition";
  const id = `f-${field.name}`;
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-geist font-semibold text-nomatic-navy">
        {field.label}
        {field.required && <span className="text-error"> *</span>}
      </label>
      {field.type === "textarea" ? (
        <textarea
          id={id}
          rows={4}
          value={value}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      ) : field.type === "select" ? (
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={base}>
          {field.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={field.type === "number" ? "number" : "text"}
          value={value}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      )}
      {field.helper && <p className="text-xs text-nomatic-navy/50">{field.helper}</p>}
    </div>
  );
}

export function AiToolForm({ def, cta }: { def: AiToolDef; cta?: string }) {
  const sessionId = useSessionId();
  const initial = Object.fromEntries(
    def.fields.map((f) => [f.name, f.defaultValue ?? ""]),
  );
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [output, setOutput] = useState("");
  const [kind, setKind] = useState(def.output);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [needEmail, setNeedEmail] = useState(false);
  const [email, setEmail] = useState("");

  async function submit(withEmail?: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/tools/${def.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ values, sessionId, email: withEmail || undefined }),
      });
      const data = await res.json();
      if (res.status === 403 || res.status === 429 || data.requiresEmail) {
        setNeedEmail(true);
        setError(data.error || "Enter your email to continue.");
        return;
      }
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setOutput(data.output);
      setKind(data.kind || def.output);
      setNeedEmail(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Input panel */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(email || undefined);
        }}
        className="bg-white rounded-xl diffused-shadow p-6 sm:p-8 flex flex-col gap-5 h-fit"
      >
        {def.fields.map((f) => (
          <Field
            key={f.name}
            field={f}
            value={values[f.name] ?? ""}
            onChange={(v) => setValues((prev) => ({ ...prev, [f.name]: v }))}
          />
        ))}

        {needEmail && (
          <div className="rounded-lg bg-nomatic-mint-light border border-nomatic-mint/40 p-4 flex flex-col gap-2">
            <label htmlFor="gate-email" className="text-sm font-geist font-semibold text-nomatic-navy">
              Enter your email to continue — free
            </label>
            <input
              id="gate-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className="w-full px-4 py-3 rounded-lg bg-white border border-nomatic-navy/10 focus:outline-none focus:border-nomatic-mint"
            />
          </div>
        )}

        {error && (
          <p role="alert" className="text-sm text-error font-medium">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-lg font-geist font-semibold px-8 py-3 bg-nomatic-mint text-nomatic-navy hover:bg-nomatic-navy hover:text-white transition-colors active:scale-[0.98] disabled:opacity-60",
          )}
        >
          {loading ? (
            <>
              <span className="w-2 h-2 rounded-full bg-current animate-pulse-slow" />
              Generating…
            </>
          ) : (
            <>
              <Icon name="auto_awesome" className="text-lg" />
              {cta || def.cta || "Generate"}
            </>
          )}
        </button>
      </form>

      {/* Output panel */}
      <div className="bg-white rounded-xl diffused-shadow p-6 sm:p-8 min-h-[20rem] flex flex-col">
        <div className="flex items-center justify-between mb-4 gap-2">
          <h3 className="font-geist font-semibold text-nomatic-navy flex items-center gap-2">
            <Icon name="output" className="text-nomatic-mint" /> Result
          </h3>
          {output && (
            <div className="flex gap-2">
              <CopyButton text={output} />
              <DownloadButton
                text={output}
                filename={`${def.slug}.${kind === "code" ? "html" : "md"}`}
              />
            </div>
          )}
        </div>

        {loading && (
          <div className="flex-grow flex flex-col gap-3 animate-pulse">
            <div className="h-4 bg-nomatic-mint-light rounded w-3/4" />
            <div className="h-4 bg-nomatic-mint-light rounded w-full" />
            <div className="h-4 bg-nomatic-mint-light rounded w-5/6" />
            <div className="h-4 bg-nomatic-mint-light rounded w-2/3" />
          </div>
        )}

        {!loading && !output && (
          <div className="flex-grow flex flex-col items-center justify-center text-center text-nomatic-navy/40">
            <Icon name="auto_awesome" className="text-4xl mb-2" />
            <p className="text-sm">Your generated result will appear here.</p>
          </div>
        )}

        {!loading && output && (
          <div className="flex-grow overflow-auto">
            {kind === "code" ? (
              <pre className="bg-nomatic-navy text-white text-sm rounded-lg p-4 overflow-x-auto whitespace-pre-wrap break-words">
                <code>{output}</code>
              </pre>
            ) : (
              <Markdown>{output}</Markdown>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
