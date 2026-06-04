import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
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
        <div className="flex flex-col gap-5 rounded-[8px] border border-border bg-bg p-6 md:flex-row md:items-end md:justify-between md:p-8">
          <div>
            <p className="font-hand text-3xl font-bold leading-none text-primary">
              SweatReceipts
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold text-text">
              Your Dashboard
            </h1>
            <p className="mt-2 text-text-muted">
              Signed in as {coach.email}
            </p>
          </div>
          <Link
            href="/coach/requests/new?fresh=1"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            <Plus className="h-4 w-4" />
            New Client Story Request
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
      </div>
    </main>
  );
}
