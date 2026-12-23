"use client";

import { useState } from "react";
import s from "@/app/consulting.module.css";

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState<"ready" | "copied" | "manual">("ready");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("manual");
    }
  }

  return <div className={s.copy}>
    <button type="button" onClick={copy} className={s.textLink}>{label}</button>
    <span role="status">{state === "copied" ? "Copied." : state === "manual" ? "Select and copy the text below." : ""}</span>
    {state === "manual" && <textarea aria-label="Text to copy" value={text} readOnly onFocus={e => e.target.select()} />}
  </div>;
}
