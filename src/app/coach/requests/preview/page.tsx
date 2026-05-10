import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ClientExperiencePreviewPage from "@/components/sweatreceipts-ask/client-experience-preview-page";
import { createClient } from "@/lib/supabase/server";
import {
  getAcceptedCoachForUser,
  getAuthenticatedUser,
} from "@/lib/sweatreceipts-ask/coach-access";
import {
  defaultProofJobId,
  getProofJob,
  isProofJobId,
} from "@/lib/sweatreceipts-ask/questions";

export const metadata: Metadata = {
  title: "Client Experience Preview | SweatReceipts",
};

type PreviewPageProps = {
  searchParams: Promise<{
    coachName?: string;
    coachBusinessName?: string;
    clientFirstName?: string;
    resultOrWin?: string;
    introNote?: string;
    proofJob?: string;
    questions?: string;
  }>;
};

function valueOrFallback(value: string | undefined, fallback: string) {
  return value?.trim() || fallback;
}

export default async function PreviewPage({ searchParams }: PreviewPageProps) {
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);

  if (!user) redirect("/coach/login");

  const coach = await getAcceptedCoachForUser(supabase, user);
  if (!coach) redirect("/coach/login");

  const params = await searchParams;
  const proofJobId =
    params.proofJob && isProofJobId(params.proofJob)
      ? params.proofJob
      : defaultProofJobId;
  const proofJob = getProofJob(proofJobId)!;
  const selectedQuestionIds =
    params.questions
      ?.split(",")
      .map((questionId) => questionId.trim())
      .filter((questionId) =>
        proofJob.suggestedQuestions.some((question) => question.id === questionId)
      ) || proofJob.suggestedQuestions.map((question) => question.id);

  return (
    <main className="mesh-blue min-h-screen bg-bg px-4 py-8 text-text sm:px-6 sm:py-10">
      <ClientExperiencePreviewPage
        coachName={valueOrFallback(params.coachName, coach.name || "Your coach")}
        coachBusinessName={params.coachBusinessName?.trim() || ""}
        clientFirstName={valueOrFallback(params.clientFirstName, "Client")}
        resultOrWin={valueOrFallback(
          params.resultOrWin,
          "Your recent client win"
        )}
        introNote={params.introNote?.trim() || ""}
        proofJobId={proofJobId}
        selectedQuestionIds={selectedQuestionIds}
      />
    </main>
  );
}
