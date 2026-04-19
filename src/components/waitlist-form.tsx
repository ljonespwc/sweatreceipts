"use client";

import { useState, type FormEvent } from "react";

export default function WaitlistForm({
  variant = "light",
  compact = false,
}: {
  variant?: "light" | "dark";
  compact?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error("Server error");
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Try again.");
    }
  }

  if (status === "success") {
    if (compact) {
      return (
        <p className="animate-[fadeIn_400ms_ease-out] text-sm font-semibold text-primary">
          Spot saved. We&apos;ll be in touch soon.
        </p>
      );
    }
    return (
      <div
        className={`animate-[successPulse_800ms_ease-out_forwards] rounded-2xl px-6 py-5 text-center ${
          variant === "dark"
            ? "bg-surface-dark text-text-on-dark"
            : "bg-primary-light text-text"
        }`}
      >
        <p className="text-lg font-semibold">Spot saved.</p>
        <p
          className={`mt-1 text-sm ${
            variant === "dark" ? "text-text-muted-on-dark" : "text-text-muted"
          }`}
        >
          We&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  const isDark = variant === "dark";

  return (
    <form onSubmit={handleSubmit} className={compact ? "relative flex items-center gap-2" : "w-full max-w-md"}>
      {compact ? (
        <>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="Enter your email"
            className={`w-48 rounded-full border border-border bg-white px-4 py-1.5 text-sm text-text outline-none placeholder:text-text-muted focus:ring-2 focus:ring-primary/40 ${
              status === "error" ? "ring-2 ring-red-400/60" : ""
            }`}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="rounded-full bg-primary px-5 py-1.5 text-sm font-semibold text-white transition-all hover:bg-primary-hover active:scale-[0.97] disabled:opacity-60 whitespace-nowrap"
          >
            {status === "loading" ? (
              <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              "Get Early Access"
            )}
          </button>
          {status === "error" && (
            <p className="absolute -bottom-4 left-0 text-xs text-red-500">{errorMsg}</p>
          )}
        </>
      ) : (
        <>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Enter your email"
              className={`w-full rounded-full px-5 py-3 text-base outline-none transition-shadow focus:ring-2 focus:ring-primary/40 sm:flex-1 ${
                isDark
                  ? "bg-surface-dark text-text-on-dark placeholder:text-text-muted-on-dark border border-border-dark"
                  : "bg-white text-text placeholder:text-text-muted border border-border"
              } ${status === "error" ? "ring-2 ring-red-400/60" : ""}`}
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-full bg-primary px-6 py-3 text-base font-semibold text-white transition-all hover:bg-primary-hover active:scale-[0.97] disabled:opacity-60 sm:w-auto whitespace-nowrap"
            >
              {status === "loading" ? (
                <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                "Get Early Access"
              )}
            </button>
          </div>
          {status === "error" && (
            <p className="mt-2 text-sm text-red-500">{errorMsg}</p>
          )}
        </>
      )}
    </form>
  );
}
