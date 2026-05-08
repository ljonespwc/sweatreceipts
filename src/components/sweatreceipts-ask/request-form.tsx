"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Check, Copy, Link as LinkIcon, Send } from "lucide-react";
import {
  defaultProofJobId,
  proofJobs,
  type ProofJobId,
} from "@/lib/sweatreceipts-ask/questions";

type CreatedRequest = {
  clientUrl: string;
};

type RequestFormProps = {
  defaultCoachName: string;
  defaultBusinessName: string;
};

export default function RequestForm({
  defaultCoachName,
  defaultBusinessName,
}: RequestFormProps) {
  const [coachName, setCoachName] = useState(defaultCoachName);
  const [coachBusinessName, setCoachBusinessName] = useState(defaultBusinessName);
  const [clientFirstName, setClientFirstName] = useState("");
  const [resultOrWin, setResultOrWin] = useState("");
  const [introNote, setIntroNote] = useState("");
  const [proofJobId, setProofJobId] = useState<ProofJobId>(defaultProofJobId);
  const activeProofJob = proofJobs.find((proofJob) => proofJob.id === proofJobId) || proofJobs[0];
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<string[]>(
    activeProofJob.suggestedQuestions.map((question) => question.id)
  );
  const [createdRequest, setCreatedRequest] = useState<CreatedRequest | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedCount = useMemo(
    () =>
      activeProofJob.suggestedQuestions.filter((question) =>
        selectedQuestionIds.includes(question.id)
      ).length,
    [activeProofJob.suggestedQuestions, selectedQuestionIds]
  );

  function changeProofJob(nextProofJobId: ProofJobId) {
    const nextProofJob = proofJobs.find((proofJob) => proofJob.id === nextProofJobId) || proofJobs[0];
    setProofJobId(nextProofJob.id);
    setSelectedQuestionIds(nextProofJob.suggestedQuestions.map((question) => question.id));
    setCreatedRequest(null);
    setError("");
  }

  function toggleQuestion(questionId: string) {
    setSelectedQuestionIds((current) =>
      current.includes(questionId)
        ? current.filter((id) => id !== questionId)
        : [...current, questionId]
    );
    setCreatedRequest(null);
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setCreatedRequest(null);
    setCopied(false);
    setLoading(true);

    try {
      const response = await fetch("/api/coach/testimonial-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          coachName,
          coachBusinessName,
          clientFirstName,
          resultOrWin,
          proofJob: proofJobId,
          selectedQuestionIds,
          introNote,
        }),
      });
      const data = (await response.json()) as { error?: string; clientUrl?: string };

      if (!response.ok || !data.clientUrl) {
        setError(data.error || "Could not create the request.");
        return;
      }

      setCreatedRequest({ clientUrl: data.clientUrl });
    } catch {
      setError("Could not create the request.");
    } finally {
      setLoading(false);
    }
  }

  async function copyClientUrl() {
    if (!createdRequest) return;
    await navigator.clipboard.writeText(createdRequest.clientUrl);
    setCopied(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold text-text">Your name</span>
          <input
            value={coachName}
            onChange={(event) => setCoachName(event.target.value)}
            className="mt-2 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-text">Business name (optional)</span>
          <input
            value={coachBusinessName}
            onChange={(event) => setCoachBusinessName(event.target.value)}
            className="mt-2 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-semibold text-text">Client first name</span>
        <input
          value={clientFirstName}
          onChange={(event) => setClientFirstName(event.target.value)}
          className="mt-2 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
          required
        />
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-text">Describe the result or win</span>
        <span className="mt-1 block text-sm leading-6 text-text-muted">
          Your client will see this as the context for the questions, so write it in
          plain language.
        </span>
        <textarea
          value={resultOrWin}
          onChange={(event) => setResultOrWin(event.target.value)}
          className="mt-2 min-h-28 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
          placeholder="Morgan hit a 100-pound deadlift for the first time after months of consistent training."
          required
        />
      </label>

      <fieldset>
        <legend className="text-sm font-semibold text-text">
          What should this client story help prove?
        </legend>
        <p className="mt-1 text-sm leading-6 text-text-muted">
          Pick the angle that will make this win useful when you share it later.
        </p>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {proofJobs.map((proofJob) => (
            <label
              key={proofJob.id}
              className={`rounded-[8px] border p-4 transition-colors ${
                proofJob.id === proofJobId
                  ? "border-primary bg-surface"
                  : "border-border bg-bg"
              }`}
            >
              <input
                type="radio"
                name="proofJob"
                value={proofJob.id}
                checked={proofJob.id === proofJobId}
                onChange={() => changeProofJob(proofJob.id)}
                className="sr-only"
              />
              <span className="block font-semibold text-text">{proofJob.label}</span>
              <span className="mt-1 block text-sm leading-6 text-text-muted">
                {proofJob.description}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-semibold text-text">
          Questions to ask the client
        </legend>
        <p className="mt-1 text-sm leading-6 text-text-muted">
          The coach&apos;s AI assistant will use these prompts in the client interview.
        </p>
        <div className="mt-3 space-y-3">
          {activeProofJob.suggestedQuestions.map((question) => (
            <label
              key={question.id}
              className="flex gap-3 rounded-[8px] border border-border bg-bg p-4"
            >
              <input
                type="checkbox"
                checked={selectedQuestionIds.includes(question.id)}
                onChange={() => toggleQuestion(question.id)}
                className="mt-1 h-4 w-4 accent-primary"
              />
              <span>
                <span className="block font-medium text-text">{question.text}</span>
                <span className="mt-1 block text-sm leading-6 text-text-muted">
                  {question.purpose}
                </span>
              </span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-text-muted">
          {selectedCount} selected. Choose at least 2.
        </p>
      </fieldset>

      <label className="block">
        <span className="text-sm font-semibold text-text">Intro note (optional)</span>
        <span className="mt-1 block text-sm leading-6 text-text-muted">
          This appears near the start of the client interview if you want the ask
          to feel more personal.
        </span>
        <textarea
          value={introNote}
          onChange={(event) => setIntroNote(event.target.value)}
          className="mt-2 min-h-24 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
          placeholder="This was such a big milestone. I’d love to capture what changed while it’s still fresh. Just answer like you’re texting me."
        />
      </label>

      {error ? (
        <p className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      {createdRequest ? (
        <div className="rounded-[8px] border border-sage/30 bg-sage-light p-4">
          <div className="flex items-start gap-3">
            <LinkIcon className="mt-1 h-4 w-4 flex-none text-primary" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-text">Client link created</p>
              <p className="mt-1 break-all text-sm text-text-muted">
                {createdRequest.clientUrl}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={copyClientUrl}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-primary"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {loading ? "Creating..." : "Create secure client link"}
      </button>
    </form>
  );
}
