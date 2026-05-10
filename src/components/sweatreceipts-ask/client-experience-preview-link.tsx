"use client";

import { MessageCircle } from "lucide-react";
import type { ProofJobId } from "@/lib/sweatreceipts-ask/questions";

type PreviewLinkProps = {
  coachName: string;
  coachBusinessName: string;
  clientFirstName: string;
  resultOrWin: string;
  introNote: string;
  proofJobId: ProofJobId;
  selectedQuestionIds: string[];
};

export default function ClientExperiencePreviewLink({
  coachName,
  coachBusinessName,
  clientFirstName,
  resultOrWin,
  introNote,
  proofJobId,
  selectedQuestionIds,
}: PreviewLinkProps) {
  const clientName = clientFirstName.trim() || "your client";
  const params = new URLSearchParams({
    coachName,
    coachBusinessName,
    clientFirstName,
    resultOrWin,
    introNote,
    proofJob: proofJobId,
    questions: selectedQuestionIds.join(","),
  });

  return (
    <div className="bg-gold-callout/70 px-4 py-4 sm:px-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl font-bold text-text">
            Want to see what {clientName} will experience?
          </p>
          <p className="mt-1 text-sm leading-6 text-text-muted">
            Opens a safe preview in a new tab. Nothing is sent, saved, or shared
            with your client.
          </p>
        </div>
        <a
          href={`/coach/requests/preview?${params.toString()}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          <MessageCircle className="h-4 w-4" />
          Preview in a new tab
        </a>
      </div>
    </div>
  );
}
