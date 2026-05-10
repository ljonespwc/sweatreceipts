"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

export default function ResultInterestButton({ token }: { token: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function recordInterest() {
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`/api/results/${token}/interest`, {
        method: "POST",
      });

      if (!response.ok) {
        setError("Could not save that yet.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Could not save that yet.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-sage/35 bg-bg px-4 py-2 text-sm font-semibold text-text md:mt-0">
        <Check className="h-4 w-4 text-sage" />
        Got it. Lance will follow up soon.
      </div>
    );
  }

  return (
    <div className="mt-4 md:mt-0">
      <button
        type="button"
        onClick={recordInterest}
        disabled={loading}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
      >
        <Sparkles className="h-4 w-4" />
        {loading ? "Saving..." : "Tell me more"}
      </button>
      {error ? (
        <p className="mt-2 text-sm font-semibold text-primary">{error}</p>
      ) : null}
    </div>
  );
}
