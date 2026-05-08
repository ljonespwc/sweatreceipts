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
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="grid gap-5 rounded-[8px] border border-border bg-surface/60 p-4 sm:p-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-7 md:p-6">
        <div className="flex h-full flex-col">
          <div className="flex flex-1 flex-col justify-center">
            <p className="mx-auto mb-5 flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[oklch(75%_0.12_80)] bg-[oklch(87%_0.09_85)] text-lg font-bold text-text shadow-sm">
              1
            </p>
            <h2 className="font-display text-2xl font-bold leading-tight text-text">
              Who is this for?
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-muted">
              Name the client and the win that prompted the ask.
            </p>
          </div>
        </div>

        <div className="space-y-5">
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
        </div>
      </section>

      <section className="grid gap-5 rounded-[8px] border border-border bg-bg p-4 sm:p-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-7 md:p-6">
        <div className="flex h-full flex-col">
          <div className="flex flex-1 flex-col justify-center">
            <p className="mx-auto mb-5 flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[oklch(75%_0.1_230)] bg-[oklch(83%_0.09_230)] text-lg font-bold text-text shadow-sm">
              2
            </p>
            <h2 className="font-display text-2xl font-bold leading-tight text-text">
              Choose the story angle
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-muted">
              Pick the kind of proof this client win should create.
            </p>
          </div>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-text">
            What should this client story help prove?
          </legend>
          <p className="mt-1 text-sm leading-6 text-text-muted">
            Pick the angle that will make this win useful when you share it later.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {proofJobs.map((proofJob) => {
              const selected = proofJob.id === proofJobId;

              return (
                <label
                  key={proofJob.id}
                  className={`group rounded-[8px] border p-4 shadow-sm transition-colors ${
                    selected
                      ? "border-primary/70 bg-primary-light/55"
                      : "border-border bg-bg hover:border-primary/40 hover:bg-surface/60"
                  }`}
                >
                  <input
                    type="radio"
                    name="proofJob"
                    value={proofJob.id}
                    checked={selected}
                    onChange={() => changeProofJob(proofJob.id)}
                    className="sr-only"
                  />
                  <span className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-full border ${
                        selected
                          ? "border-primary bg-primary text-white"
                          : "border-border bg-bg group-hover:border-primary/50"
                      }`}
                    >
                      {selected ? <Check className="h-3.5 w-3.5" /> : null}
                    </span>
                    <span>
                      <span className="block font-semibold text-text">{proofJob.label}</span>
                      <span className="mt-1 block text-sm leading-6 text-text-muted">
                        {proofJob.description}
                      </span>
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </section>

      <section className="grid gap-5 rounded-[8px] border border-border bg-surface/60 p-4 sm:p-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-7 md:p-6">
        <div className="flex h-full flex-col">
          <div className="flex flex-1 flex-col justify-center">
            <p className="mx-auto mb-5 flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[oklch(75%_0.1_150)] bg-[oklch(85%_0.07_150)] text-lg font-bold text-text shadow-sm">
              3
            </p>
            <h2 className="font-display text-2xl font-bold leading-tight text-text">
              Shape the interview
            </h2>
            <p className="mt-2 text-sm leading-6 text-text-muted">
              Choose the prompts and add a personal note if it helps.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <fieldset>
            <legend className="text-sm font-semibold text-text">
              Questions to ask the client
            </legend>
            <p className="mt-1 text-sm leading-6 text-text-muted">
              The coach&apos;s AI assistant will use these prompts in the client interview.
            </p>
            <div className="mt-4 space-y-3">
              {activeProofJob.suggestedQuestions.map((question) => {
                const checked = selectedQuestionIds.includes(question.id);

                return (
                  <label
                    key={question.id}
                    className={`flex gap-3 rounded-[8px] border p-4 shadow-sm transition-colors ${
                      checked
                        ? "border-sage/45 bg-sage-light"
                        : "border-border bg-bg hover:border-sage/35 hover:bg-bg"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleQuestion(question.id)}
                      className="sr-only"
                    />
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 flex-none items-center justify-center rounded-[4px] border ${
                        checked
                          ? "border-primary bg-primary text-white"
                          : "border-border bg-bg"
                      }`}
                    >
                      {checked ? <Check className="h-3.5 w-3.5" /> : null}
                    </span>
                    <span>
                      <span className="block font-semibold leading-6 text-text">
                        {question.text}
                      </span>
                      <span className="mt-1 block text-sm leading-6 text-text-muted">
                        {question.purpose}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
            <p className="mt-3 text-sm font-medium text-text-muted">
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
        </div>
      </section>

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

      <div className="px-4 pb-2 text-center">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-primary-hover disabled:opacity-60 sm:w-auto"
        >
          <Send className="h-4 w-4" />
          {loading ? "Creating..." : "Create secure client link"}
        </button>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-text-muted">
          You&apos;ll get a secure client link you can send by text or email.
        </p>
      </div>
    </form>
  );
}
