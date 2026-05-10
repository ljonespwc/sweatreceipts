"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyClientLinkButton({ token }: { token: string }) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    const url = `${window.location.origin}/interview/${token}`;
    const textarea = document.createElement("textarea");
    textarea.value = url;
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
    textarea.setSelectionRange(0, url.length);

    let didCopy = document.execCommand("copy");
    document.body.removeChild(textarea);

    try {
      if (!didCopy && navigator.clipboard) {
        await navigator.clipboard.writeText(url);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    if (!didCopy) return;

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      className="inline-flex items-center gap-1.5 font-semibold text-primary hover:text-primary-hover"
    >
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}
