import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import Nav from "@/components/nav";
import ArchiveRequestButton from "@/components/sweatreceipts-ask/archive-request-button";
import CopyClientLinkButton from "@/components/sweatreceipts-ask/copy-client-link-button";
import { createClient } from "@/lib/supabase/server";
import {
  getAcceptedCoachForUser,
  getAuthenticatedUser,
} from "@/lib/sweatreceipts-ask/coach-access";
import { getProofJob } from "@/lib/sweatreceipts-ask/questions";

export const metadata: Metadata = {
  title: "Coach | SweatReceipts",
};

type TestimonialRequestRow = {
  id: string;
  client_first_name: string;
  result_or_win: string;
  proof_job: string;
  client_token: string;
  result_token: string | null;
  completed_at: string | null;
  created_at: string;
  archived_at: string | null;
};

function formatCompletion(completedAt: string | null) {
  if (!completedAt) return "Pending";

  return formatDate(completedAt);
}

function formatPendingResult(resultOrWin: string) {
  if (resultOrWin.length <= 25) return resultOrWin;

  return `${resultOrWin.slice(0, 25).trimEnd()}...`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

function formatStoryAngle(proofJob: string) {
  return getProofJob(proofJob)?.label || proofJob;
}

export default async function CoachPage() {
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);

  if (!user) redirect("/coach/login");

  const coach = await getAcceptedCoachForUser(supabase, user);
  if (!coach) redirect("/coach/login");

  const { data } = await supabase
    .from("testimonial_requests")
    .select(
      "id, client_first_name, result_or_win, proof_job, client_token, result_token, completed_at, created_at, archived_at"
    )
    .is("archived_at", null)
    .order("created_at", { ascending: false })
    .limit(10);

  const requests = (data || []) as TestimonialRequestRow[];

  return (
    <main className="mesh-blue min-h-screen bg-bg px-6 pb-16 pt-28">
      <Nav />
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
          <h1 className="font-display text-4xl font-bold text-text">
            Your Dashboard
          </h1>
          <p className="text-sm text-text-muted">Signed in as {coach.email}</p>
        </div>

        {/* First-run orientation — only while the coach has no testimonials yet.
            Explains the two tools before dropping them into the actions. */}
        {requests.length === 0 ? (
          <section className="mt-6 rounded-[8px] border border-gold-callout-border/50 bg-gold-callout/40 p-5 md:p-6">
            <p className="font-hand text-2xl font-bold text-primary">
              Welcome to SweatReceipts
            </p>
            <p className="mt-1 font-display text-xl font-bold text-text">
              Two free tools, one job: turn client wins into proof.
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-text-muted">
              Here is how each one works. Start with whichever fits the win you
              have right now.
            </p>

            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {/* Request a testimonial */}
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-sage-light text-sage">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-text">
                      Request a testimonial
                    </p>
                    <p className="text-xs text-text-muted">
                      Get the words from a client, without the awkward ask.
                    </p>
                  </div>
                </div>
                <ol className="mt-3 space-y-2">
                  {[
                    "Pick the angle and questions, then name the win.",
                    "Send your client one secure link, with a ready-to-send message.",
                    "An AI assistant interviews them. You get back the summary, best lines, and ready-to-use copy.",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-sage text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="text-sm leading-6 text-text-muted">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Make a free card */}
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 flex-none items-center justify-center rounded-[10px] bg-gold-callout/70 text-primary">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-text">
                      Make a free card
                    </p>
                    <p className="text-xs text-text-muted">
                      Turn any win into a share-ready card.
                    </p>
                  </div>
                </div>
                <ol className="mt-3 space-y-2">
                  {[
                    "Drop in the win: the numbers, a quote, and before and after photos.",
                    "Pick a look: a theme and the format for any platform.",
                    "Download a polished card. Yours to post anywhere.",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="text-sm leading-6 text-text-muted">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <p className="mt-5 text-sm font-semibold text-text">
              Start with either one below.
            </p>
          </section>
        ) : null}

        {/* Both free tools, one tap away — the dashboard leads with the two actions */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Link
            href="/coach/requests/new?fresh=1"
            className="group flex items-center gap-4 rounded-[8px] border border-border bg-bg p-5 transition-all hover:border-primary/40 hover:shadow-[0_14px_34px_rgba(32,24,23,0.08)]"
          >
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-[10px] bg-sage-light text-sage">
              <MessageCircle className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-xl font-bold text-text">
                Request a testimonial
              </p>
              <p className="mt-1 text-sm leading-6 text-text-muted">
                Send a client one link and get usable proof back.
              </p>
            </div>
            <ArrowRight className="ml-auto h-5 w-5 flex-none text-text-muted transition-colors group-hover:text-primary" />
          </Link>

          <Link
            href="/receipt-printer"
            className="group flex items-center gap-4 rounded-[8px] border border-border bg-bg p-5 transition-all hover:border-primary/40 hover:shadow-[0_14px_34px_rgba(32,24,23,0.08)]"
          >
            <span className="flex h-12 w-12 flex-none items-center justify-center rounded-[10px] bg-gold-callout/70 text-primary">
              <Sparkles className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-xl font-bold text-text">
                Make a free card
              </p>
              <p className="mt-1 text-sm leading-6 text-text-muted">
                Turn a win into a share-ready card with The Receipt Printer.
              </p>
            </div>
            <ArrowRight className="ml-auto h-5 w-5 flex-none text-text-muted transition-colors group-hover:text-primary" />
          </Link>
        </div>

        <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 md:p-6">
          <h2 className="font-display text-2xl font-bold text-text">
            Recent requests
          </h2>
          {requests.length ? (
            <div className="mt-5 overflow-x-auto rounded-[8px] border border-border">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-surface text-text-muted">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Client</th>
                    <th className="px-4 py-3 font-semibold">Testimonial angle</th>
                    <th className="px-4 py-3 font-semibold">Link created</th>
                    <th className="px-4 py-3 font-semibold">Completed</th>
                    <th className="px-4 py-3 font-semibold">Client link</th>
                    <th className="px-4 py-3 font-semibold">Result/win</th>
                    <th className="px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((request) => (
                    <tr key={request.id} className="border-t border-border">
                      <td className="px-4 py-3 font-medium text-text">
                        {request.client_first_name}
                      </td>
                      <td className="px-4 py-3 text-text-muted">
                        {formatStoryAngle(request.proof_job)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-text-muted">
                        {formatDate(request.created_at)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-text-muted">
                        {formatCompletion(request.completed_at)}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-text-muted">
                        <CopyClientLinkButton token={request.client_token} />
                      </td>
                      <td className="max-w-md truncate px-4 py-3 text-text-muted">
                        {request.result_token ? (
                          <Link
                            href={`/results/${request.result_token}`}
                            className="font-semibold text-primary hover:text-primary-hover"
                          >
                            View
                          </Link>
                        ) : (
                          <span title={request.result_or_win}>
                            {formatPendingResult(request.result_or_win)}
                          </span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-text-muted">
                        {request.result_token ? (
                          <span aria-label="No row actions">-</span>
                        ) : (
                          <ArchiveRequestButton requestId={request.id} />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="mt-5 rounded-[8px] border border-border bg-surface p-6">
              <p className="text-text-muted">
                No testimonials yet. Create the first request when you have a
                win to celebrate with your client.
              </p>
            </div>
          )}
        </section>

        <p className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-text-muted">
          <span className="font-semibold text-text">More coming:</span>
          hosted case study pages, a wall of love, and watermark-free cards in
          your own branding. We&apos;ll let you know as it rolls out.
        </p>
      </div>
    </main>
  );
}
