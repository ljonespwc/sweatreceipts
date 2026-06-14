import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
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
    <main className="mesh-blue min-h-screen bg-bg px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-[8px] border border-border bg-bg p-6 md:p-8">
          <p className="font-hand text-3xl font-bold leading-none text-primary">
            SweatReceipts
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-text">
            Your Dashboard
          </h1>
          <p className="mt-2 text-text-muted">Signed in as {coach.email}</p>
        </div>

        {/* Both free tools, one tap away */}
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
                Request a story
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
                Make a card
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
                    <th className="px-4 py-3 font-semibold">Story angle</th>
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

        <section className="mt-6 rounded-[8px] border border-gold-callout-border/50 bg-gold-callout/40 p-5 md:p-6">
          <p className="font-display text-lg font-bold text-text">
            More is coming to SweatReceipts
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-text-muted">
            The full platform turns each client win into a whole library:
            hosted case study pages, a wall of love, and watermark-free cards
            in your own branding. We&apos;ll let you know as it rolls out.
          </p>
        </section>
      </div>
    </main>
  );
}
