"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { SIGNED_UP_KEY } from "@/lib/use-signed-up";

const clientCountOptions = [
  { value: "0-2", label: "Just getting started", detail: "0-2 active clients" },
  { value: "3-10", label: "Building momentum", detail: "3-10 active clients" },
  { value: "11-25", label: "Steady roster", detail: "11-25 active clients" },
  { value: "26+", label: "Full practice", detail: "26+ active clients" },
];

const destinationOptions = [
  { value: "folder", label: "A folder I never open" },
  { value: "google_reviews", label: "Google reviews" },
  { value: "instagram", label: "Instagram" },
  { value: "texts_dms", label: "Texts or DMs" },
  { value: "website", label: "My website" },
  { value: "not_collecting", label: "I do not really collect them yet" },
];

const painOptions = [
  { value: "asking_awkward", label: "Asking feels awkward" },
  { value: "clients_dont_follow_through", label: "Clients say yes but do not follow through" },
  { value: "dont_know_what_to_ask", label: "I do not know what to ask" },
  { value: "forget_to_ask", label: "I forget to ask" },
  { value: "takes_too_long", label: "Making them look good takes too long" },
];

const askPromptOptions = [
  { value: "better_questions", label: "Better questions to ask" },
  { value: "right_timing", label: "Knowing the right timing" },
  { value: "ready_message", label: "A ready-to-send message" },
  { value: "simple_client_form", label: "A simple client form" },
  { value: "usage_clarity", label: "Seeing exactly how the testimonial would be used" },
];

function optionClass(active: boolean) {
  return `rounded-[8px] border px-4 py-3 text-left transition-all ${
    active
      ? "border-primary bg-primary-light text-text shadow-[0_8px_20px_rgba(239,68,68,0.12)]"
      : "border-border bg-white text-text hover:border-primary/40 hover:bg-primary-light/35"
  }`;
}

type ApplicationFormVariant = "first100" | "pn";

type First100ApplicationFormProps = {
  variant?: ApplicationFormVariant;
  /** Called after a successful submit. The Receipt Printer uses this to fire
      the card download the moment the survey clears. */
  onSuccess?: () => void;
  /** Override the submit button label (e.g. "Get my card" in the Printer). */
  submitLabel?: string;
  /** Override the recorded source path. The Printer passes the card + format
      as a query (e.g. "/receipt-printer?card=transformation&format=square")
      so the lead carries that context without a schema change. */
  sourcePath?: string;
};

const formCopyByVariant: Record<
  ApplicationFormVariant,
  {
    incompleteError: string;
    emailId: string;
    successCopy: string;
    footerCopy: string;
  }
> = {
  first100: {
    incompleteError: "Please answer each question to get free access.",
    emailId: "first-100-email",
    successCopy:
      "Check your email for a secure sign-in link. It should land you right inside your coach home.",
    footerCopy: "We'll email your secure sign-in link right away.",
  },
  pn: {
    incompleteError: "Please answer each question before requesting access.",
    emailId: "pn-coach-email",
    successCopy:
      "Check your email for a secure sign-in link. It should land you right inside your coach home.",
    footerCopy: "We'll email your secure PN coach access link right away.",
  },
};

export default function First100ApplicationForm({
  variant = "first100",
  onSuccess,
  submitLabel,
  sourcePath,
}: First100ApplicationFormProps) {
  const formCopy = formCopyByVariant[variant];
  const [email, setEmail] = useState("");
  const [clientCount, setClientCount] = useState("");
  const [testimonialDestinations, setTestimonialDestinations] = useState<
    string[]
  >([]);
  const [testimonialPains, setTestimonialPains] = useState<string[]>([]);
  const [askPromptSignals, setAskPromptSignals] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  function toggleDestination(value: string) {
    setTestimonialDestinations((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  }

  function toggleTestimonialPain(value: string) {
    setTestimonialPains((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  }

  function toggleAskPromptSignal(value: string) {
    setAskPromptSignals((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setErrorMsg("");

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (
      !clientCount ||
      testimonialDestinations.length === 0 ||
      testimonialPains.length === 0 ||
      askPromptSignals.length === 0
    ) {
      setStatus("error");
      setErrorMsg(formCopy.incompleteError);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    setStatus("loading");

    try {
      const response = await fetch("/api/first-100-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          clientCount,
          testimonialDestinations,
          testimonialPain: testimonialPains,
          askPromptSignal: askPromptSignals,
          sourcePath: sourcePath ?? window.location.pathname,
          utmSource: params.get("utm_source"),
          utmMedium: params.get("utm_medium"),
          utmCampaign: params.get("utm_campaign"),
          utmContent: params.get("utm_content"),
        }),
      });

      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error || "Server error");
      }

      // Remember on this device so other surfaces stop re-asking the survey
      // (the session itself still only comes from the magic link).
      try {
        localStorage.setItem(SIGNED_UP_KEY, "1");
      } catch {
        // localStorage unavailable — non-fatal.
      }
      setStatus("success");
      onSuccess?.();
    } catch (error) {
      setStatus("error");
      setErrorMsg(
        error instanceof Error
          ? error.message
          : "Something went wrong. Try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[8px] border border-sage/30 bg-sage-light p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage text-white">
          <Check className="h-6 w-6" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold text-text">
          You&apos;re in.
        </h2>
        <p className="mt-2 text-base leading-relaxed text-text-muted">
          {formCopy.successCopy}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[8px] border border-border bg-bg/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.10)] sm:p-6"
    >
      <div>
        <label
          htmlFor={formCopy.emailId}
          className="text-sm font-bold uppercase tracking-[0.08em] text-primary"
        >
          Start with your email
        </label>
        <input
          id={formCopy.emailId}
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="Enter your email"
          className="mt-2 w-full rounded-full border border-border bg-white px-5 py-3 text-base text-text outline-none transition-shadow placeholder:text-text-muted focus:ring-2 focus:ring-primary/40"
        />
      </div>

      <div className="mt-6">
        <p className="font-display text-xl font-bold text-text">
          How many active clients do you have right now?
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {clientCountOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setClientCount(option.value)}
              className={optionClass(clientCount === option.value)}
            >
              <span className="block font-semibold">{option.label}</span>
              <span className="mt-1 block text-sm text-text-muted">
                {option.detail}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="font-display text-xl font-bold text-text">
          Where do your testimonials end up right now?
        </p>
        <p className="mt-1 text-sm text-text-muted">Choose all that apply.</p>
        <div className="mt-3 grid gap-2">
          {destinationOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => toggleDestination(option.value)}
              className={optionClass(
                testimonialDestinations.includes(option.value)
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="font-display text-xl font-bold text-text">
          What makes testimonials hardest to collect?
        </p>
        <p className="mt-1 text-sm text-text-muted">Choose all that apply.</p>
        <div className="mt-3 grid gap-2">
          {painOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => toggleTestimonialPain(option.value)}
              className={optionClass(testimonialPains.includes(option.value))}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <p className="font-display text-xl font-bold text-text">
          What would make you more likely to actually ask?
        </p>
        <p className="mt-1 text-sm text-text-muted">Choose all that apply.</p>
        <div className="mt-3 grid gap-2">
          {askPromptOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => toggleAskPromptSignal(option.value)}
              className={optionClass(askPromptSignals.includes(option.value))}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {status === "error" && (
        <p className="mt-5 rounded-[8px] bg-primary-light px-4 py-3 text-sm font-semibold text-primary">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white transition-all hover:bg-primary-hover active:scale-[0.98] disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending
          </>
        ) : (
          submitLabel ?? "Get free access"
        )}
      </button>
      <p className="mt-3 text-center text-sm font-medium text-text-muted">
        {formCopy.footerCopy}
      </p>
    </form>
  );
}
