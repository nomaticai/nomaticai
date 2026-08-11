"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export function CopyButton({
  text,
  className,
  label = "Copy",
}: {
  text: string;
  className?: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-geist font-semibold px-3 py-1.5 rounded-lg border border-nomatic-mint/40 text-nomatic-navy hover:bg-nomatic-mint-light transition-colors",
        className,
      )}
    >
      <Icon name={copied ? "check" : "content_copy"} className="text-base" />
      {copied ? "Copied" : label}
    </button>
  );
}

export function DownloadButton({
  text,
  filename,
  className,
  label = "Download",
}: {
  text: string;
  filename: string;
  className?: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
      }}
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-geist font-semibold px-3 py-1.5 rounded-lg border border-nomatic-mint/40 text-nomatic-navy hover:bg-nomatic-mint-light transition-colors",
        className,
      )}
    >
      <Icon name="download" className="text-base" />
      {label}
    </button>
  );
}
