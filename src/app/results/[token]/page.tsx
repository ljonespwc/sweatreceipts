import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, FileText, MessageSquare, Quote } from "lucide-react";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import type { ClientInterviewMessage } from "@/lib/sweatreceipts-ask/interview";
import type {
  RawAnswer,
  TestimonialResultDraft,
} from "@/lib/sweatreceipts-ask/results";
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
  coach_name: string;
  coach_business_name: string | null;
  client_first_name: string;
  result_or_win: string;
  proof_job: string;
  completed_at: string | null;
};

type TestimonialResultRow = {
  raw_answers: RawAnswer[];
  polished_draft: string | null;
  notable_quotes: string[] | null;
  missing_context: TestimonialResultDraft["missing_context"] | null;
};

export default async function ResultPage({ params }: ResultPageProps) {
  const { token } = await params;

  if (!isResultToken(token)) notFound();

  const supabase = createServiceRoleClient();
  const { data: request } = await supabase
    .from("testimonial_requests")
    .select(
      "id, coach_name, coach_business_name, client_first_name, result_or_win, proof_job, completed_at"
    )
    .eq("result_token", token)
    .maybeSingle();

  if (!request) notFound();

  const { data: result } = await supabase
    .from("testimonial_results")
    .select("raw_answers, polished_draft, notable_quotes, missing_context")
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
  const rawAnswers = resultRow.raw_answers || [];
  const notableQuotes = resultRow.notable_quotes || [];
  const missingContext = resultRow.missing_context || [];

  return (
    <main className="mesh-blue min-h-screen bg-bg px-6 py-8 text-text md:py-12">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/coach"
          className="inline-flex text-sm font-semibold text-primary hover:text-primary-hover"
        >
          Back to coach home
        </Link>
        <section className="mt-6 rounded-[8px] border border-border bg-bg p-6 md:p-8">
          <p className="text-sm font-semibold text-primary">
            SweatReceipts Ask result
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
            {requestRow.client_first_name}&apos;s testimonial draft
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-text-muted">
            {requestRow.result_or_win}
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-text-muted">
            <span>{requestRow.coach_business_name || requestRow.coach_name}</span>
            <span>Proof job: {requestRow.proof_job}</span>
          </div>
        </section>

        <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 md:p-6">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-primary" />
            <h2 className="font-display text-2xl font-bold">
              Polished draft
            </h2>
          </div>
          <div className="mt-4 rounded-[8px] border border-border bg-surface p-5">
            <p className="whitespace-pre-line text-lg leading-8">
              {resultRow.polished_draft ||
                "No polished draft was generated for this result."}
            </p>
          </div>
        </section>

        <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 md:p-6">
          <div className="flex items-center gap-3">
            <Quote className="h-5 w-5 text-primary" />
            <h2 className="font-display text-2xl font-bold">
              Raw answers
            </h2>
          </div>
          <div className="mt-4 grid gap-4">
            {rawAnswers.map((answer) => (
              <article
                key={answer.question_id}
                className="rounded-[8px] border border-border bg-bg p-5"
              >
                <p className="text-sm font-semibold text-primary">
                  {answer.question}
                </p>
                <p className="mt-3 whitespace-pre-line leading-7">
                  {answer.answer || "No answer captured."}
                </p>
              </article>
            ))}
          </div>
        </section>

        {notableQuotes.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 md:p-6">
            <div className="flex items-center gap-3">
              <Quote className="h-5 w-5 text-primary" />
              <h2 className="font-display text-2xl font-bold">
                Notable quotes
              </h2>
            </div>
            <div className="mt-4 grid gap-3">
              {notableQuotes.map((quote) => (
                <blockquote
                  key={quote}
                  className="rounded-[8px] border border-sage/30 bg-sage-light p-4 leading-7"
                >
                  &ldquo;{quote}&rdquo;
                </blockquote>
              ))}
            </div>
          </section>
        ) : null}

        {missingContext.length ? (
          <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 md:p-6">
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

        <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 md:p-6">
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
                className="rounded-[8px] border border-border bg-surface p-4"
              >
                <p className="text-xs font-semibold text-primary">
                  {message.role === "assistant" ? "SweatReceipts" : "Client"}
                </p>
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
