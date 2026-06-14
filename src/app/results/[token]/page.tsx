import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  MessageSquare,
  Megaphone,
  Quote,
  Sparkles,
} from "lucide-react";
import ResultAssetPreviewGallery from "@/components/sweatreceipts-ask/result-asset-preview-gallery";
import ResultInterestButton from "@/components/sweatreceipts-ask/result-interest-button";
import TestimonialDraftCard from "@/components/sweatreceipts-ask/testimonial-draft-card";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import type { ClientInterviewMessage } from "@/lib/sweatreceipts-ask/interview";
import type { TestimonialResultDraft } from "@/lib/sweatreceipts-ask/results";
import { isResultToken } from "@/lib/sweatreceipts-ask/tokens";

export const metadata: Metadata = {
  title: "Testimonial Result | SweatReceipts",
};

type ResultPageProps = {
  params: Promise<{
    token: string;
  }>;
};

type TestimonialRequestForResult = {
  id: string;
  client_first_name: string;
  result_or_win: string;
  completed_at: string | null;
};

type TestimonialResultRow = {
  proof_summary: TestimonialResultDraft["proof_summary"] | null;
  best_usable_lines: TestimonialResultDraft["best_usable_lines"] | null;
  suggested_uses: TestimonialResultDraft["suggested_uses"] | null;
  draft_variations: TestimonialResultDraft["draft_variations"] | null;
  polished_draft: string | null;
  missing_context: TestimonialResultDraft["missing_context"] | null;
};

export default async function ResultPage({ params }: ResultPageProps) {
  const { token } = await params;

  if (!isResultToken(token)) notFound();

  const supabase = createServiceRoleClient();
  const { data: request } = await supabase
    .from("testimonial_requests")
    .select("id, client_first_name, result_or_win, completed_at")
    .eq("result_token", token)
    .maybeSingle();

  if (!request) notFound();

  const { data: result } = await supabase
    .from("testimonial_results")
    .select(
      "proof_summary, best_usable_lines, suggested_uses, draft_variations, polished_draft, missing_context"
    )
    .eq("testimonial_request_id", request.id)
    .maybeSingle();

  if (!result) notFound();

  const { data: session } = await supabase
    .from("client_interview_sessions")
    .select("session_id")
    .eq("testimonial_request_id", request.id)
    .eq("status", "completed")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  let messages: ClientInterviewMessage[] = [];

  if (session?.session_id) {
    const { data: messageRows } = await supabase
      .from("client_interview_messages")
      .select("role, message, sequence, created_at")
      .eq("session_id", session.session_id)
      .order("sequence", { ascending: true });

    messages = (messageRows || []) as ClientInterviewMessage[];
  }

  const requestRow = request as TestimonialRequestForResult;
  const resultRow = result as TestimonialResultRow;
  const missingContext = resultRow.missing_context || [];
  const clientInitial =
    requestRow.client_first_name.trim().charAt(0).toUpperCase() || "C";
  const proofSummaryItems = resultRow.proof_summary
    ? [
        {
          label: "Client win",
          value: resultRow.proof_summary.client_win,
        },
        {
          label: "Why it feels believable",
          value: resultRow.proof_summary.why_believable,
        },
        {
          label: "Most useful detail",
          value: resultRow.proof_summary.most_useful_detail,
        },
        {
          label: "Best marketing angle",
          value: resultRow.proof_summary.best_marketing_angle,
        },
      ].filter((item) => Boolean(item.value))
    : [];
  const bestUsableLines = resultRow.best_usable_lines || [];
  const suggestedUses = resultRow.suggested_uses || [];

  // Deep-link into The Receipt Printer, pre-filled with the words from this
  // story (client name, the win as a headline, a strong quote). The coach
  // adds their brand and the numbers/photos.
  const printerParams = new URLSearchParams({
    clientName: requestRow.client_first_name,
  });
  if (resultRow.proof_summary?.client_win) {
    printerParams.set("headline", resultRow.proof_summary.client_win);
  }
  if (bestUsableLines[0]?.quote) {
    printerParams.set("quote", bestUsableLines[0].quote);
  }
  const printerHref = `/receipt-printer?${printerParams.toString()}`;
  const draftVariations = resultRow.draft_variations?.length
    ? resultRow.draft_variations
    : resultRow.polished_draft
      ? [
          {
            label: "Website version",
            draft: resultRow.polished_draft,
          },
        ]
      : [];

  return (
    <main className="mesh-blue min-h-screen bg-bg px-4 py-8 text-text sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/coach"
          className="inline-flex items-center gap-2 rounded-full bg-bg/85 px-4 py-2 text-sm font-semibold text-text shadow-sm transition-colors hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Your Dashboard
        </Link>
        <section className="mt-6 rounded-[8px] border border-border bg-bg p-6 shadow-[0_24px_80px_rgba(32,24,23,0.10)] md:p-8">
          <p className="font-hand text-3xl font-bold leading-none text-primary">
            SweatReceipts
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
            {requestRow.client_first_name}&apos;s client story
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-text-muted">
            Turn one client conversation into clearer proof, stronger copy, and
            easier ways to share the story.
          </p>
        </section>

        <section className="mt-6 rounded-[8px] border border-primary/20 bg-primary-light/45 p-5 shadow-sm md:flex md:items-center md:justify-between md:gap-6 md:p-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-text">
              Turn this win into a shareable card
            </h2>
            <p className="mt-2 leading-7 text-text-muted">
              Drop {requestRow.client_first_name}&apos;s win and a strong quote
              straight into The Receipt Printer, then download a polished card.
            </p>
          </div>
          <Link
            href={printerHref}
            className="mt-4 inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover md:mt-0"
          >
            Make a free card
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>

        {proofSummaryItems.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[oklch(82%_0.09_95)] bg-[oklch(96%_0.035_82)] text-text shadow-sm">
                  <Sparkles className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-bold">
                  Proof summary
                </h2>
              </div>
              <p className="text-sm font-semibold text-text-muted">
                The quick read on what makes this useful.
              </p>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {proofSummaryItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[8px] border border-border bg-surface/70 p-4 shadow-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-text">
                    {item.label}
                  </p>
                  <p className="mt-2 leading-7 text-text-muted">{item.value}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {draftVariations.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[oklch(75%_0.1_230)] bg-[oklch(83%_0.09_230)] text-text shadow-sm">
                  <FileText className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-bold">
                  Ready-to-use testimonial drafts
                </h2>
              </div>
              <p className="text-sm font-semibold text-text-muted">
                Ready to use as-is, or lightly edit for your voice.
              </p>
            </div>
            <div className="mt-4 space-y-3">
              {draftVariations.map((item, index) => (
                <TestimonialDraftCard
                  key={`${item.label}-${item.draft}`}
                  label={item.label}
                  draft={item.draft}
                  accentClass={
                    index % 3 === 0
                      ? "border-l-4 border-l-[oklch(75%_0.12_80)]"
                      : index % 3 === 1
                        ? "border-l-4 border-l-[oklch(75%_0.1_230)]"
                        : "border-l-4 border-l-sage"
                  }
                />
              ))}
            </div>
          </section>
        ) : null}

        {suggestedUses.length ? (
          <section className="mt-6 rounded-[8px] border border-sage/35 bg-sage-light/90 p-5 shadow-sm md:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sage/35 bg-[oklch(85%_0.07_150)] text-text shadow-sm">
                  <Megaphone className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-bold">
                  Suggested uses
                </h2>
              </div>
              <p className="text-sm font-semibold text-text-muted">
                Practical places this story can work.
              </p>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {suggestedUses.map((item) => (
                <div
                  key={`${item.label}-${item.suggestion}`}
                  className="rounded-[8px] border border-sage/25 bg-bg p-4 shadow-sm"
                >
                  <p className="font-display text-xl font-bold">
                    {item.label}
                  </p>
                  <p className="mt-2 leading-7 text-text-muted">
                    {item.suggestion}
                  </p>
                  {item.why_it_fits ? (
                    <p className="mt-3 text-sm font-semibold leading-6 text-sage">
                      {item.why_it_fits}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/25 bg-primary-light text-primary shadow-sm">
                <Sparkles className="h-5 w-5" />
              </span>
              <h2 className="font-display text-2xl font-bold">
                See what this story can become
              </h2>
            </div>
            <p className="text-sm font-semibold text-text-muted">
              A mini preview of the full SweatReceipts system.
            </p>
          </div>
          <p className="mt-3 max-w-2xl leading-7 text-text-muted">
            One client conversation can become much more than a testimonial.
            SweatReceipts helps shape it into shareable proof everywhere coaches
            need trust.
          </p>
          <div className="mt-5">
            <ResultAssetPreviewGallery />
          </div>
          <div className="mt-5 rounded-[8px] border border-sage/30 bg-sage-light p-5 md:flex md:items-center md:justify-between md:gap-6">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold text-text">
                Want help turning this story into polished proof?
              </h3>
              <p className="mt-2 leading-7 text-text-muted">
                SweatReceipts can shape this client win into shareable pieces
                for your site, socials, and follow-up conversations.
              </p>
            </div>
            <ResultInterestButton token={token} />
          </div>
        </section>

        {bestUsableLines.length ? (
          <section className="glow-coral mt-6 rounded-[8px] border border-border-dark bg-bg-dark p-5 text-text-on-dark shadow-[0_24px_80px_rgba(32,24,23,0.18)] md:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-primary-light">
                  <Quote className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-bold">
                  Strong client quotes
                </h2>
              </div>
              <p className="text-sm font-semibold text-text-muted-on-dark">
                Client language worth saving.
              </p>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {bestUsableLines.map((item) => (
                <div
                  key={`${item.label}-${item.quote}`}
                  className="rounded-[8px] border border-white/10 bg-white/[0.06] p-4 shadow-sm"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[oklch(87%_0.09_85)]">
                    {item.label}
                  </p>
                  <blockquote className="mt-2 text-lg font-semibold leading-8">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  {item.why_it_works ? (
                    <p className="mt-3 leading-7 text-text-muted-on-dark">
                      {item.why_it_works}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-6 rounded-[8px] border border-border bg-surface/80 p-5 shadow-sm md:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg text-primary shadow-sm">
                <MessageSquare className="h-5 w-5" />
              </span>
              <h2 className="font-display text-2xl font-bold">
                Full transcript
              </h2>
            </div>
            <p className="text-sm font-semibold text-text-muted">
              The source record stays intact.
            </p>
          </div>
          <div className="mt-4 space-y-3">
            {messages.map((message) => (
              <div
                key={`${message.sequence}-${message.created_at}`}
                className={`rounded-[8px] border border-border p-4 ${
                  message.role === "assistant" ? "bg-surface" : "bg-bg"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                      message.role === "assistant"
                        ? "bg-primary text-white"
                        : "bg-sage-light text-text"
                    }`}
                  >
                    {message.role === "assistant" ? "CA" : clientInitial}
                  </span>
                  <p className="text-xs font-semibold text-primary">
                    {message.role === "assistant" ? "Coach's assistant" : "Client"}
                  </p>
                </div>
                <p className="mt-2 whitespace-pre-line leading-7">
                  {message.message}
                </p>
              </div>
            ))}
          </div>
        </section>

        {missingContext.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-primary shadow-sm">
                  <FileText className="h-5 w-5" />
                </span>
                <h2 className="font-display text-2xl font-bold">
                  Helpful context to add if you have it
                </h2>
              </div>
              <p className="text-sm font-semibold text-text-muted">
                Optional notes for light editing.
              </p>
            </div>
            <div className="mt-4 grid gap-3">
              {missingContext.map((item) => (
                <p
                  key={`${item.question_id}-${item.note}`}
                  className="rounded-[8px] border border-border bg-surface/70 p-4 leading-7 text-text-muted"
                >
                  {item.note}
                </p>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </main>
  );
}
