"use client";

import { useState } from "react";

export function CopyCodeButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = code;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const fallbackSucceeded = document.execCommand("copy");
        textarea.remove();
        if (!fallbackSucceeded) {
          throw new Error("Fallback copy command failed");
        }
      }
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopyError(true);
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Code copied successfully." : copyError ? "Unable to copy code." : ""}
      </span>
      <button
        type="button"
        onClick={copy}
        className="min-h-11 rounded-md border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        aria-label="Copy code example"
      >
        {copied ? "Copied" : copyError ? "Retry" : "Copy"}
      </button>
    </div>
  );
}
