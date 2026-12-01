"use client";
import { useEffect, useState } from "react";

type Status = "idle" | "copied" | "failed";

export function CopyEmail({
  email,
  labels,
}: {
  email: string;
  labels: { copy: string; copied: string; failed: string };
}) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const label =
    status === "copied"
      ? labels.copied
      : status === "failed"
        ? labels.failed
        : labels.copy;

  return (
    <button
      className="intro-action copy-email"
      type="button"
      onClick={handleCopy}
    >
      <span aria-live="polite">{label}</span>
      <span aria-hidden="true">⧉</span>
    </button>
  );
}
