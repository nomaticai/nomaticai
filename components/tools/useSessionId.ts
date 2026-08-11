"use client";

import { useEffect, useState } from "react";

/** Stable per-browser session id used for tool usage tracking / rate limiting. */
export function useSessionId() {
  const [id, setId] = useState("");
  useEffect(() => {
    let s = localStorage.getItem("nomatic_session");
    if (!s) {
      s =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem("nomatic_session", s);
    }
    const value = s;
    // Defer the state update out of the effect body (avoids cascading renders).
    queueMicrotask(() => setId(value));
  }, []);
  return id;
}
