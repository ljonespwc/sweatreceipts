"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";

export default function CoachMagicLinkForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/coach/magic-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        setError(data.error || "Could not send the sign-in link.");
        return;
      }

      setMessage(data.message || "Check your email for a sign-in link.");
    } catch {
      setError("Could not send the sign-in link.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="coach-email" className="block text-sm font-semibold text-text">
          Email
        </label>
        <input
          id="coach-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
          required
        />
      </div>

      {message ? (
        <p className="rounded-[8px] border border-gold-callout-border bg-gold-callout px-4 py-3 text-sm text-text">
          {message}
        </p>
      ) : null}

      {error ? (
        <p className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
      >
        <Mail className="h-4 w-4" />
        {loading ? "Sending..." : "Send sign-in link"}
      </button>
    </form>
  );
}
