import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  FileText,
  MessageSquare,
  Megaphone,
  Quote,
  Sparkles,
} from "lucide-react";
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
    .select(
      "id, client_first_name, result_or_win, completed_at"
    )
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
  const clientInitial = requestRow.client_first_name.trim().charAt(0).toUpperCase() || "C";
  const proofSummaryItems = resultRow.proof_summary
    ? [
        ["Client win", resultRow.proof_summary.client_win],
        ["Why it feels believable", resultRow.proof_summary.why_believable],
        ["Most useful detail", resultRow.proof_summary.most_useful_detail],
        ["Best marketing angle", resultRow.proof_summary.best_marketing_angle],
      ].filter((item): item is [string, string] => Boolean(item[1]))
    : [];
  const bestUsableLines = resultRow.best_usable_lines || [];
  const suggestedUses = resultRow.suggested_uses || [];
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
          Back to Coach Home
        </Link>
        <section className="mt-6 rounded-[8px] border border-border bg-bg p-6 shadow-[0_24px_80px_rgba(32,24,23,0.10)] md:p-8">
          <p className="font-hand text-3xl font-bold leading-none text-primary">
            SweatReceipts Ask result
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
            {requestRow.client_first_name}&apos;s testimonial draft
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-text-muted">
            {requestRow.result_or_win}
          </p>
        </section>

        {proofSummaryItems.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
            <div className="flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="font-display text-2xl font-bold">
                Proof summary
              </h2>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {proofSummaryItems.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-[8px] border border-border bg-surface p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                    {label}
                  </p>
                  <p className="mt-2 leading-7 text-text-muted">{value}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {bestUsableLines.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
            <div className="flex items-center gap-3">
              <Quote className="h-5 w-5 text-primary" />
              <h2 className="font-display text-2xl font-bold">
                Best usable lines
              </h2>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {bestUsableLines.map((item) => (
                <div
                  key={`${item.label}-${item.quote}`}
                  className="rounded-[8px] border border-border bg-surface p-4"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                    {item.label}
                  </p>
                  <blockquote className="mt-2 text-lg font-semibold leading-8">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  {item.why_it_works ? (
                    <p className="mt-3 leading-7 text-text-muted">
                      {item.why_it_works}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {suggestedUses.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
            <div className="flex items-center gap-3">
              <Megaphone className="h-5 w-5 text-primary" />
              <h2 className="font-display text-2xl font-bold">
                Suggested uses
              </h2>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {suggestedUses.map((item) => (
                <div
                  key={`${item.label}-${item.suggestion}`}
                  className="rounded-[8px] border border-border bg-surface p-4"
                >
                  <p className="font-display text-xl font-bold">
                    {item.label}
                  </p>
                  <p className="mt-2 leading-7 text-text-muted">
                    {item.suggestion}
                  </p>
                  {item.why_it_fits ? (
                    <p className="mt-3 text-sm font-semibold leading-6 text-primary">
                      {item.why_it_fits}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {draftVariations.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-primary" />
              <h2 className="font-display text-2xl font-bold">
                Draft variations
              </h2>
            </div>
            <div className="mt-4 space-y-3">
              {draftVariations.map((item) => (
                <div
                  key={`${item.label}-${item.draft}`}
                  className="rounded-[8px] border border-border bg-surface p-5"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">
                    {item.label}
                  </p>
                  <p className="mt-3 whitespace-pre-line text-lg leading-8">
                    {item.draft}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {missingContext.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-primary" />
              <h2 className="font-display text-2xl font-bold">
                Missing context
              </h2>
            </div>
            <div className="mt-4 grid gap-3">
              {missingContext.map((item) => (
                <p
                  key={`${item.question_id}-${item.note}`}
                  className="rounded-[8px] border border-border bg-surface p-4 leading-7 text-text-muted"
                >
                  {item.note}
                </p>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 shadow-sm md:p-6">
          <div className="flex items-center gap-3">
            <MessageSquare className="h-5 w-5 text-primary" />
            <h2 className="font-display text-2xl font-bold">
              Full transcript
            </h2>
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
      </div>
    </main>
  );
}
