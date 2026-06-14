"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import First100ApplicationForm from "@/components/first-100/first-100-application-form";
import TransformationCard, {
  cardThemes,
} from "@/components/mockups/transformation-card";
import QuoteCard, { quoteThemes } from "@/components/mockups/quote-card";
import {
  toCoach,
  toQuoteClient,
  toTransformationClient,
} from "@/lib/receipt-printer/map";
import {
  FIELD_MAX,
  type ReceiptCardType,
  type ReceiptFormat,
  type ReceiptPayload,
} from "@/lib/receipt-printer/schema";
import ScaledCardPreview from "./scaled-card-preview";
import { downscalePhoto } from "./downscale";
import { useCoachSession } from "@/lib/use-coach-session";
import { useSignedUpThisDevice } from "@/lib/use-signed-up";

/* ============================================
   THE RECEIPT PRINTER
   --------------------------------------------
   Free public card maker: one form drives a live
   (deliberately down-scaled) preview of both
   portable cards; downloads are watermarked,
   server-rendered PNGs behind the four-question
   survey gate (email + signup, shared with The
   Receipt Request). Nothing the coach types is
   stored.
   ============================================ */

const UNLOCK_KEY = "sr-receipt-printer-unlocked";

type SupportingRow = { label: string; value: string };

type FormState = {
  brand: string;
  tagline: string;
  logo?: string;
  clientName: string;
  program: string;
  duration: string;
  headline: string;
  heroLabel: string;
  heroBefore: string;
  heroAfter: string;
  heroUnit: string;
  supporting: SupportingRow[];
  quote: string;
  beforePhoto?: string;
  afterPhoto?: string;
  beforePhotoLandscape?: boolean;
  afterPhotoLandscape?: boolean;
};

// Demo data (the landing-page Jess fixture) so the first paint is the
// finished product, not an empty template.
const DEMO: FormState = {
  brand: "Rivera Strength Co.",
  tagline: "Strength coaching for women returning to training.",
  clientName: "Jess M.",
  program: "Return to Strong",
  duration: "16 weeks",
  headline: "Gained 110 lb on her deadlift and lost 19 lb in 16 weeks.",
  heroLabel: "Deadlift",
  heroBefore: "95",
  heroAfter: "205",
  heroUnit: "lb",
  supporting: [
    { label: "Weight", value: "−19 lb" },
    { label: "Body fat", value: "31% → 23%" },
    { label: "Waist", value: "−5 in" },
  ],
  quote:
    "Maya started with where I was. We tracked everything, and the numbers actually changed.",
  // Bundled sample before/after (same shots the landing-page mockup uses) so
  // first load is a complete, polished card. Both portrait → side by side.
  beforePhoto: "/images/mockups/before-deadlift.png",
  afterPhoto: "/images/mockups/after-deadlift.png",
  beforePhotoLandscape: false,
  afterPhotoLandscape: false,
};

const EMPTY: FormState = {
  brand: "",
  tagline: "",
  clientName: "",
  program: "",
  duration: "",
  headline: "",
  heroLabel: "",
  heroBefore: "",
  heroAfter: "",
  heroUnit: "",
  supporting: [
    { label: "", value: "" },
    { label: "", value: "" },
    { label: "", value: "" },
  ],
  quote: "",
};

// Starred fields, in page order — drives the "what's missing" message
// and the field highlights when a download is attempted too early.
const REQUIRED: { key: keyof FormState; label: string }[] = [
  { key: "brand", label: "your business name" },
  { key: "clientName", label: "the client's first name" },
  { key: "duration", label: "how long it took" },
  { key: "headline", label: "a headline" },
  { key: "heroLabel", label: "the hero metric name" },
  { key: "heroBefore", label: "the hero metric's before value" },
  { key: "heroAfter", label: "the hero metric's after value" },
  { key: "quote", label: "the client quote" },
];

const NATIVE = {
  square: { width: 1080, height: 1080, maxPreview: 480 },
  story: { width: 1080, height: 1920, maxPreview: 330 },
} as const;

// Distinct placeholder examples per proof-point row — varied so they read
// as suggestions ("Weight / Body fat / Waist") rather than the same word
// three times.
const PROOF_EXAMPLES = [
  { label: "Weight", value: "−19 lb" },
  { label: "Body fat", value: "31% → 23%" },
  { label: "Waist", value: "−5 in" },
] as const;

const inputClass =
  "w-full rounded-[10px] border border-border bg-white px-4 py-2.5 text-sm text-text outline-none transition-shadow placeholder:text-text-muted/60 focus:ring-2 focus:ring-primary/40";
const labelClass = "mb-1.5 block text-sm font-semibold text-text";
const sectionLabelClass =
  "text-sm font-bold uppercase tracking-[0.08em] text-primary";
// Soft shaded panel per form group, so the form scans as a few short
// steps instead of one long column of fields.
const sectionClass =
  "rounded-[8px] border border-border/60 bg-white/50 p-5 sm:p-6";

function toPayload(form: FormState): ReceiptPayload {
  return {
    brand: form.brand.trim(),
    tagline: form.tagline.trim() || undefined,
    logo: form.logo,
    clientName: form.clientName.trim(),
    program: form.program.trim() || undefined,
    duration: form.duration.trim(),
    headline: form.headline.trim(),
    heroLabel: form.heroLabel.trim(),
    heroBefore: form.heroBefore.trim(),
    heroAfter: form.heroAfter.trim(),
    heroUnit: form.heroUnit.trim() || undefined,
    supporting: form.supporting
      .map((m) => ({ label: m.label.trim(), value: m.value.trim() }))
      .filter((m) => m.label && m.value),
    quote: form.quote.trim(),
    beforePhoto: form.beforePhoto,
    afterPhoto: form.afterPhoto,
    // Stack the story-format photo pair only when both photos are landscape —
    // portrait shots keep the side-by-side slots that fit them.
    stackPhotos:
      form.beforePhoto &&
      form.afterPhoto &&
      form.beforePhotoLandscape &&
      form.afterPhotoLandscape
        ? true
        : undefined,
  };
}

export default function ReceiptPrinter({
  initialForm,
}: {
  /** Seed the form (e.g. deep-linked from a Receipt Request result). When
      present, start from a blank card with these fields filled, not the demo. */
  initialForm?: Partial<FormState>;
} = {}) {
  const [form, setForm] = useState<FormState>(
    initialForm ? { ...EMPTY, ...initialForm } : DEMO
  );
  const [card, setCard] = useState<ReceiptCardType>("transformation");
  const [format, setFormat] = useState<ReceiptFormat>("square");
  const [themeSlug, setThemeSlug] = useState(cardThemes[0].slug);

  const [unlocked, setUnlocked] = useState(false);
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);
  // Set on a too-early download attempt; empty starred fields get a ring
  // until they're filled.
  const [showMissing, setShowMissing] = useState(false);

  const ringIfMissing = (value: string) =>
    showMissing && !value.trim()
      ? " border-primary ring-2 ring-primary/40"
      : "";

  // Photos are required only on the transformation card, so they only flag
  // red there — never on the quote card.
  const photoMissing = (value?: string) =>
    showMissing && card === "transformation" && !value;

  function startFresh() {
    setForm(EMPTY);
    setShowMissing(false);
    setError(null);
    setPhotoError(null);
    setLogoError(null);
  }

  // Anyone who already signed up on this device (the survey, on any surface)
  // or who is logged in skips the download survey gate — we already have their
  // email. useSignedUpThisDevice covers both the shared signup flag and the
  // Printer's own legacy unlock flag.
  const signedUp = useSignedUpThisDevice();
  const loggedIn = useCoachSession();
  useEffect(() => {
    if (signedUp || loggedIn) setUnlocked(true);
  }, [signedUp, loggedIn]);

  // Lock body scroll + close on Escape while the survey modal is open.
  useEffect(() => {
    if (!surveyOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSurveyOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [surveyOpen]);

  // Any edit dismisses a stale download error (e.g. "add before and after
  // photos") so it can't linger after the coach has fixed the gap.
  const set = (field: keyof FormState) => (value: string) => {
    setError(null);
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const setSupporting = (index: number, key: keyof SupportingRow, value: string) => {
    setError(null);
    setForm((prev) => ({
      ...prev,
      supporting: prev.supporting.map((row, i) =>
        i === index ? { ...row, [key]: value } : row
      ),
    }));
  };

  async function handlePhoto(field: "beforePhoto" | "afterPhoto", file: File | undefined) {
    setPhotoError(null);
    if (!file) return;
    try {
      const { dataUrl, landscape } = await downscalePhoto(file);
      setError(null);
      setForm((prev) => ({
        ...prev,
        [field]: dataUrl,
        [`${field}Landscape`]: landscape,
      }));
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : "Couldn't read that image.");
    }
  }

  async function handleLogo(file: File | undefined) {
    setLogoError(null);
    if (!file) return;
    try {
      // Logos render at ~48px in the card header — 320px is plenty.
      const { dataUrl } = await downscalePhoto(file, 320);
      setForm((prev) => ({ ...prev, logo: dataUrl }));
    } catch (err) {
      setLogoError(err instanceof Error ? err.message : "Couldn't read that image.");
    }
  }

  const payload = toPayload(form);
  const coach = toCoach(payload);
  const native = NATIVE[format];
  const theme = cardThemes.find((t) => t.slug === themeSlug) ?? cardThemes[0];
  const quoteTheme =
    quoteThemes.find((t) => t.slug === themeSlug) ?? quoteThemes[0];

  async function runExport() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/print/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload, card, format, theme: themeSlug }),
      });
      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        setError(data?.error ?? "The printer jammed. Please try again.");
        return;
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      // The server names the file after the client + card + theme;
      // a.download overrides Content-Disposition, so read it back out.
      const disposition = response.headers.get("Content-Disposition") ?? "";
      a.download =
        /filename="([^"]+)"/.exec(disposition)?.[1] ??
        `receipt-${card}-${format}.png`;
      a.click();
      URL.revokeObjectURL(url);
      setDownloaded(true);
    } catch {
      setError("The printer jammed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function handleDownloadClick() {
    setError(null);
    const missingField = REQUIRED.find((r) => !(form[r.key] as string).trim());
    const photosMissing =
      card === "transformation" &&
      (!payload.beforePhoto || !payload.afterPhoto);

    // Flag every gap at once — required text fields and (on the
    // transformation card) the before/after photos all light up together.
    if (missingField || photosMissing) {
      setShowMissing(true);
      setError(
        missingField
          ? `Add ${missingField.label} first.`
          : "Add before and after photos for the transformation card."
      );
      return;
    }
    if (!unlocked) {
      setSurveyOpen(true);
      return;
    }
    void runExport();
  }

  // The survey (email + four questions) cleared: the coach now has free
  // access to both tools and a magic link is on its way. Remember this device,
  // close the modal, and print the card right away — no waiting on the email.
  function handleSurveySuccess() {
    localStorage.setItem(UNLOCK_KEY, "1");
    setUnlocked(true);
    setSurveyOpen(false);
    void runExport();
  }

  return (
    <div>
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-start">
        {/* ---------------- Form ---------------- */}
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            handleDownloadClick();
          }}
        >
          <section className={sectionClass}>
            <div className="flex items-center justify-between gap-3">
              <h2 className={sectionLabelClass}>Your business</h2>
              <button
                type="button"
                onClick={startFresh}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-text-muted shadow-sm transition-colors hover:border-primary/40 hover:bg-primary-light hover:text-primary"
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                Clear the example
              </button>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Business name *">
                <input
                  className={inputClass + ringIfMissing(form.brand)}
                  value={form.brand}
                  onChange={(e) => set("brand")(e.target.value)}
                  maxLength={FIELD_MAX.brand}
                />
                <CharCount value={form.brand} max={FIELD_MAX.brand} />
              </Field>
              <Field label="Tagline">
                <input
                  className={inputClass}
                  value={form.tagline}
                  onChange={(e) => set("tagline")(e.target.value)}
                  maxLength={FIELD_MAX.tagline}
                />
                <CharCount value={form.tagline} max={FIELD_MAX.tagline} />
              </Field>
            </div>
            <div className="mt-4">
              <PhotoInput
                label="Logo"
                compact
                value={form.logo}
                onSelect={handleLogo}
                onClear={() =>
                  setForm((prev) => ({ ...prev, logo: undefined }))
                }
              />
              {logoError ? (
                <p className="mt-2 text-sm font-medium text-primary">
                  {logoError}
                </p>
              ) : null}
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className={sectionLabelClass}>The client</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <Field label="First name *">
                <input
                  className={inputClass + ringIfMissing(form.clientName)}
                  value={form.clientName}
                  onChange={(e) => set("clientName")(e.target.value)}
                  placeholder="Jess M."
                  maxLength={FIELD_MAX.clientName}
                />
              </Field>
              <Field label="Program">
                <input
                  className={inputClass}
                  value={form.program}
                  onChange={(e) => set("program")(e.target.value)}
                  placeholder="Return to Strong"
                  maxLength={FIELD_MAX.program}
                />
              </Field>
              <Field label="How long? *">
                <input
                  className={inputClass + ringIfMissing(form.duration)}
                  value={form.duration}
                  onChange={(e) => set("duration")(e.target.value)}
                  placeholder="16 weeks"
                  maxLength={FIELD_MAX.duration}
                />
              </Field>
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className={sectionLabelClass}>The result</h2>
            <div className="mt-4 space-y-4">
              <Field
                label="Headline *"
                hint="One sentence. Lead with the most impressive number."
              >
                <input
                  className={inputClass + ringIfMissing(form.headline)}
                  value={form.headline}
                  onChange={(e) => set("headline")(e.target.value)}
                  placeholder="Lost 19 lb and doubled her deadlift"
                  maxLength={FIELD_MAX.headline}
                />
                <CharCount value={form.headline} max={FIELD_MAX.headline} />
              </Field>
              <div>
                <span className={labelClass}>Hero metric *</span>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <input
                    className={inputClass + ringIfMissing(form.heroLabel)}
                    value={form.heroLabel}
                    onChange={(e) => set("heroLabel")(e.target.value)}
                    placeholder="Deadlift"
                    aria-label="Hero metric name"
                    maxLength={FIELD_MAX.heroLabel}
                  />
                  <input
                    className={inputClass + ringIfMissing(form.heroBefore)}
                    value={form.heroBefore}
                    onChange={(e) => set("heroBefore")(e.target.value)}
                    placeholder="95"
                    aria-label="Hero metric before"
                    maxLength={FIELD_MAX.heroValue}
                  />
                  <input
                    className={inputClass + ringIfMissing(form.heroAfter)}
                    value={form.heroAfter}
                    onChange={(e) => set("heroAfter")(e.target.value)}
                    placeholder="205"
                    aria-label="Hero metric after"
                    maxLength={FIELD_MAX.heroValue}
                  />
                  <input
                    className={inputClass}
                    value={form.heroUnit}
                    onChange={(e) => set("heroUnit")(e.target.value)}
                    placeholder="lb"
                    aria-label="Hero metric unit"
                    maxLength={FIELD_MAX.heroUnit}
                  />
                </div>
              </div>
              <div>
                <span className={labelClass}>Proof points</span>
                <p className="mb-2 text-sm text-text-muted">
                  Up to three numbers or short notes. Leave any blank to drop
                  them from the card.
                </p>
                <div className="space-y-2">
                  {form.supporting.map((row, i) => (
                    <div key={i} className="grid grid-cols-2 gap-3">
                      <input
                        className={inputClass}
                        value={row.label}
                        onChange={(e) => setSupporting(i, "label", e.target.value)}
                        placeholder={PROOF_EXAMPLES[i]?.label ?? "Metric"}
                        aria-label={`Proof point ${i + 1} name`}
                        maxLength={FIELD_MAX.supporting}
                      />
                      <input
                        className={inputClass}
                        value={row.value}
                        onChange={(e) => setSupporting(i, "value", e.target.value)}
                        placeholder={PROOF_EXAMPLES[i]?.value ?? "Result"}
                        aria-label={`Proof point ${i + 1} value`}
                        maxLength={FIELD_MAX.supporting}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className={sectionLabelClass}>In their words</h2>
            <div className="mt-4 space-y-4">
              <Field label="Client quote *" hint="One or two sentences, in their voice.">
                <textarea
                  className={`${inputClass} min-h-24${ringIfMissing(form.quote)}`}
                  value={form.quote}
                  onChange={(e) => set("quote")(e.target.value)}
                  maxLength={FIELD_MAX.quote}
                />
                <CharCount value={form.quote} max={FIELD_MAX.quote} />
              </Field>
            </div>
          </section>

          <section className={sectionClass}>
            <h2 className={sectionLabelClass}>Photos</h2>
            <p className="mt-2 text-sm text-text-muted">
              Before and after, required for the transformation card. The quote
              card doesn&rsquo;t use them. Two portrait or two landscape shots
              work best, and the layout adapts automatically.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <PhotoInput
                label="Before photo *"
                missing={photoMissing(form.beforePhoto)}
                value={form.beforePhoto}
                onSelect={(file) => handlePhoto("beforePhoto", file)}
                onClear={() =>
                  setForm((prev) => ({
                    ...prev,
                    beforePhoto: undefined,
                    beforePhotoLandscape: undefined,
                  }))
                }
              />
              <PhotoInput
                label="After photo *"
                missing={photoMissing(form.afterPhoto)}
                value={form.afterPhoto}
                onSelect={(file) => handlePhoto("afterPhoto", file)}
                onClear={() =>
                  setForm((prev) => ({
                    ...prev,
                    afterPhoto: undefined,
                    afterPhotoLandscape: undefined,
                  }))
                }
              />
            </div>
            {photoError ? (
              <p className="mt-3 text-sm font-medium text-primary">{photoError}</p>
            ) : null}
            <div className="mt-4 rounded-[8px] border border-gold-callout-border bg-gold-callout px-4 py-3 text-sm text-text">
              Photos are resized on your device and rendered straight onto the
              card. We don&rsquo;t store your client&rsquo;s data or photos.
              Close the tab and it&rsquo;s gone.
            </div>
          </section>
        </form>

        {/* ---------------- Preview + download ---------------- */}
        <div className="flex flex-col items-center gap-5 lg:sticky lg:top-24">
          {/* Preview card — the hero of the column, leads the layout */}
          <ScaledCardPreview
            nativeWidth={native.width}
            nativeHeight={native.height}
            maxWidth={native.maxPreview}
          >
            {card === "transformation" ? (
              <TransformationCard
                theme={theme}
                coach={coach}
                client={toTransformationClient(payload)}
                format={format}
                watermark
              />
            ) : (
              <QuoteCard
                theme={quoteTheme}
                coach={coach}
                client={toQuoteClient(payload)}
                format={format}
                watermark
              />
            )}
          </ScaledCardPreview>

          {/* Theme swatches */}
          <div className="flex items-center gap-2.5">
            {cardThemes.map((t) => {
              const isActive = t.slug === themeSlug;
              return (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => setThemeSlug(t.slug)}
                  aria-label={t.label}
                  aria-pressed={isActive}
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition-transform duration-200 ${
                    isActive ? "scale-110" : "hover:scale-105"
                  }`}
                >
                  <span
                    className={`block h-7 w-7 rounded-full transition-all duration-200 ${
                      isActive ? "ring-2 ring-text/30 ring-offset-2 ring-offset-bg" : ""
                    }`}
                    style={{
                      background: `linear-gradient(135deg, ${t.start} 0%, ${t.end} 100%)`,
                    }}
                  />
                </button>
              );
            })}
          </div>
          <p className="text-sm font-semibold text-text">{theme.label}</p>

          {/* Card type + format — one unified control */}
          <CardControls
            card={card}
            format={format}
            onCard={setCard}
            onFormat={setFormat}
          />

          <button
            type="button"
            onClick={handleDownloadClick}
            disabled={busy}
            className="inline-flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-semibold text-white transition-all hover:bg-primary-hover active:scale-[0.98] disabled:opacity-70"
          >
            {busy ? "Printing…" : "Download PNG"}
          </button>
          <p className="text-xs text-text-muted">
            {format === "square" ? "Square · 1080×1080" : "Story · 1080×1920"} ·
            watermarked PNG · yours to post forever
          </p>

          {error ? (
            <p className="max-w-sm text-center text-sm font-medium text-primary">
              {error}
            </p>
          ) : null}

          {downloaded ? (
            <div className="w-full max-w-sm rounded-[8px] border border-gold-callout-border bg-gold-callout p-5">
              <p className="font-display text-lg font-bold text-text">
                Got the numbers. Need the words?
              </p>
              <p className="mt-1 text-sm leading-relaxed text-text-muted">
                The Receipt Request sends your client one link and an AI
                assistant draws out a testimonial worth quoting. Free.
              </p>
              <Link
                href="/receipt-request"
                className="mt-3 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                Get free access
              </Link>
            </div>
          ) : null}
        </div>
      </div>

      {surveyOpen ? (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-[oklch(20%_0.02_30/0.55)] p-4 backdrop-blur-sm"
          onClick={() => setSurveyOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Get free access and download your card"
            onClick={(event) => event.stopPropagation()}
            className="relative my-4 w-full max-w-lg rounded-[12px] border border-border bg-bg p-6 shadow-[0_30px_80px_oklch(20%_0.02_30/0.35)] sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSurveyOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-primary-light hover:text-primary"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="font-hand text-2xl font-bold text-primary">
              One last step, then it&apos;s yours
            </p>
            <p className="mt-2 text-sm leading-6 text-text-muted">
              Answer four quick questions and your card downloads right away.
              We&apos;ll email your secure sign-in link too, so The Receipt
              Printer and The Receipt Request are both yours.
            </p>

            <div className="mt-5">
              <First100ApplicationForm
                onSuccess={handleSurveySuccess}
                submitLabel="Get my card"
                sourcePath={`/receipt-printer?card=${card}&format=${format}`}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Quiet character counter — only appears once the field is 80% full. */
function CharCount({ value, max }: { value: string; max: number }) {
  if (value.length < max * 0.8) return null;
  return (
    <span className="mt-1 block text-right text-xs text-text-muted">
      {value.length}/{max}
    </span>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block">
        <span className="block text-sm font-semibold text-text">{label}</span>
        {hint ? (
          <span className="mt-0.5 block text-xs font-normal text-text-muted">
            {hint}
          </span>
        ) : null}
      </span>
      {children}
    </label>
  );
}

/** Card type + format in one control. Card type is a labeled segment;
    format is a pair of shape icons (square / tall rectangle). Exact pixel
    dimensions live in the caption under the Download button. */
function CardControls({
  card,
  format,
  onCard,
  onFormat,
}: {
  card: ReceiptCardType;
  format: ReceiptFormat;
  onCard: (value: ReceiptCardType) => void;
  onFormat: (value: ReceiptFormat) => void;
}) {
  const seg = (active: boolean) =>
    `rounded-[7px] px-3.5 py-1.5 text-sm font-semibold transition-colors ${
      active ? "bg-primary text-white" : "text-text-muted hover:text-text"
    }`;
  const iconBtn = (active: boolean) =>
    `flex items-center justify-center rounded-[7px] p-2 transition-colors ${
      active ? "bg-primary text-white" : "text-text-muted hover:text-text"
    }`;

  return (
    <div className="flex items-center gap-1 rounded-[10px] border border-border bg-white p-1 shadow-sm">
      <button
        type="button"
        aria-pressed={card === "transformation"}
        onClick={() => onCard("transformation")}
        className={seg(card === "transformation")}
      >
        Transformation
      </button>
      <button
        type="button"
        aria-pressed={card === "quote"}
        onClick={() => onCard("quote")}
        className={seg(card === "quote")}
      >
        Quote
      </button>

      <span aria-hidden className="mx-0.5 h-5 w-px bg-border" />

      <button
        type="button"
        aria-label="Square format · 1080×1080"
        title="Square · 1080×1080"
        aria-pressed={format === "square"}
        onClick={() => onFormat("square")}
        className={iconBtn(format === "square")}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="4" y="4" width="16" height="16" rx="2.5" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Story format · 1080×1920"
        title="Story · 1080×1920"
        aria-pressed={format === "story"}
        onClick={() => onFormat("story")}
        className={iconBtn(format === "story")}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="7" y="3" width="10" height="18" rx="2.5" />
        </svg>
      </button>
    </div>
  );
}

function PhotoInput({
  label,
  hint,
  compact = false,
  missing = false,
  value,
  onSelect,
  onClear,
}: {
  label: string;
  hint?: string;
  /** Shorter drop zone, image shown contained — for logos. */
  compact?: boolean;
  /** Outline the empty drop zone red (required photo flagged on download). */
  missing?: boolean;
  value?: string;
  onSelect: (file: File | undefined) => void;
  onClear: () => void;
}) {
  const height = compact ? "h-20" : "h-32";
  return (
    <div>
      <span className={labelClass}>{label}</span>
      {value ? (
        <div
          className={`relative ${height} overflow-hidden rounded-[8px] border border-border ${
            compact ? "bg-white p-2" : ""
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt=""
            className={`h-full w-full ${compact ? "object-contain" : "object-cover"}`}
          />
          <button
            type="button"
            onClick={onClear}
            className="absolute right-2 top-2 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-text shadow hover:bg-white"
          >
            Remove
          </button>
        </div>
      ) : (
        <label
          className={`flex ${height} cursor-pointer items-center justify-center rounded-[8px] border border-dashed bg-white text-sm transition-colors hover:border-primary/50 hover:text-text ${
            missing
              ? "border-primary text-primary ring-2 ring-primary/40"
              : "border-border text-text-muted"
          }`}
        >
          {compact ? "Tap to add a logo" : "Tap to add a photo"}
          <input
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => onSelect(e.target.files?.[0])}
          />
        </label>
      )}
      {hint ? (
        <span className="mt-1 block text-xs text-text-muted">{hint}</span>
      ) : null}
    </div>
  );
}
