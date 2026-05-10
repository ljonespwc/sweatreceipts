"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function TestimonialDraftCard({
  label,
  draft,
  accentClass,
}: {
  label: string;
  draft: string;
  accentClass: string;
}) {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  async function copyDraft() {
    const textarea = document.createElement("textarea");
    textarea.value = draft;
    textarea.setAttribute("readonly", "true");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.width = "1px";
    textarea.style.height = "1px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, draft.length);

    let didCopy = document.execCommand("copy");
    document.body.removeChild(textarea);

    try {
      if (!didCopy && navigator.clipboard) {
        await navigator.clipboard.writeText(draft);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) {
      setCopyFailed(true);
      window.setTimeout(() => setCopyFailed(false), 2200);
      return;
    }

    setCopyFailed(false);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div
      className={`flex flex-col gap-4 rounded-[8px] border border-border bg-surface p-5 shadow-sm sm:flex-row ${accentClass}`}
    >
      <span
        aria-hidden="true"
        className="font-display text-6xl font-bold leading-none text-primary/35"
      >
        &ldquo;
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
            {label}
          </p>
          <button
            type="button"
            onClick={copyDraft}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-bg px-3 py-1.5 text-sm font-bold text-text transition-colors hover:border-primary/30 hover:bg-primary-light hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {copyFailed ? (
              <>Copy failed</>
            ) : copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy
              </>
            )}
          </button>
        </div>
        <p className="mt-3 whitespace-pre-line text-lg leading-8">{draft}</p>
      </div>
    </div>
  );
}
