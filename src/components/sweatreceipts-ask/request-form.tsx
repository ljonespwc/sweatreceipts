"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Check, Copy, Link as LinkIcon, Send } from "lucide-react";
import ClientExperiencePreviewLink from "@/components/sweatreceipts-ask/client-experience-preview-link";
import {
  defaultProofJobId,
  proofJobs,
  type ProofJobId,
} from "@/lib/sweatreceipts-ask/questions";

type CreatedRequest = {
  clientUrl: string;
};

type SendMessageOption = {
  id: string;
  label: string;
  angle: string;
  message: string;
};

type RequestFormProps = {
  defaultCoachName: string;
  defaultBusinessName: string;
};

type RequestFormDraft = {
  coachName: string;
  coachBusinessName: string;
  clientFirstName: string;
  resultOrWin: string;
  introNote: string;
  proofJobId: ProofJobId;
  selectedQuestionIds: string[];
  createdRequest: CreatedRequest | null;
  selectedMessageId: string;
};

const draftStorageKey = "sweatreceipts-ask-request-draft";

function createSendMessageOptions({
  clientFirstName,
  clientUrl,
}: {
  clientFirstName: string;
  clientUrl: string;
}): SendMessageOption[] {
  const clientName = clientFirstName.trim() || "there";

  return [
    {
      id: "fresh-win",
      label: "Fresh win",
      angle: "Best right after a milestone.",
      message: `That was a huge win today. If you're open to it, I'd love to capture a little of what changed while it's fresh. The link opens a short guided chat with my AI assistant, so you can answer naturally and skip anything you want. Most people find it easier than trying to write a testimonial from scratch.\n\n${clientUrl}`,
    },
    {
      id: "low-pressure",
      label: "Low pressure",
      angle: "Best when they may feel unsure.",
      message: `Hey ${clientName}, no pressure at all, but I'd love to capture a little of your experience. The link opens a short guided chat with my AI assistant. It's not a call, and you don't need to make anything sound polished. Most people find it easier than trying to write a testimonial from scratch.\n\n${clientUrl}`,
    },
    {
      id: "help-others",
      label: "Help others",
      angle: "Best when their story may encourage someone.",
      message: `Hey ${clientName}, would you be open to sharing a little about your experience? It could help someone else who's wondering if this kind of coaching is right for them. The link opens a short guided chat with my AI assistant, and you can answer naturally. Most people find it easier than trying to write a testimonial from scratch.\n\n${clientUrl}`,
    },
    {
      id: "specific-result",
      label: "Specific result",
      angle: "Best when the win is clear.",
      message: `Hey ${clientName}, I'd love to capture the story behind the progress you made. The link opens a short guided chat with my AI assistant, so you can answer a few questions naturally and skip anything you want. Most people find it easier than trying to write a testimonial from scratch.\n\n${clientUrl}`,
    },
  ];
}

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
  const [requestChangedAfterCreate, setRequestChangedAfterCreate] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState("fresh-win");
  const [copiedMessageId, setCopiedMessageId] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const loadedDraftRef = useRef(false);

  useEffect(() => {
    const savedDraft = window.sessionStorage.getItem(draftStorageKey);
    if (!savedDraft) {
      loadedDraftRef.current = true;
      return;
    }

    try {
      const draft = JSON.parse(savedDraft) as Partial<RequestFormDraft>;
      const draftProofJobId =
        draft.proofJobId &&
        proofJobs.some((proofJob) => proofJob.id === draft.proofJobId)
          ? draft.proofJobId
          : defaultProofJobId;
      const draftProofJob =
        proofJobs.find((proofJob) => proofJob.id === draftProofJobId) ||
        proofJobs[0];
      const draftQuestionIds = Array.isArray(draft.selectedQuestionIds)
        ? draft.selectedQuestionIds.filter((questionId) =>
            draftProofJob.suggestedQuestions.some(
              (question) => question.id === questionId
            )
          )
        : [];

      setCoachName(draft.coachName || defaultCoachName);
      setCoachBusinessName(draft.coachBusinessName || defaultBusinessName);
      setClientFirstName(draft.clientFirstName || "");
      setResultOrWin(draft.resultOrWin || "");
      setIntroNote(draft.introNote || "");
      setProofJobId(draftProofJobId);
      setSelectedQuestionIds(
        draftQuestionIds.length
          ? draftQuestionIds
          : draftProofJob.suggestedQuestions.map((question) => question.id)
      );
      setCreatedRequest(draft.createdRequest?.clientUrl ? draft.createdRequest : null);
      setSelectedMessageId(draft.selectedMessageId || "fresh-win");
    } catch {
      window.sessionStorage.removeItem(draftStorageKey);
    } finally {
      loadedDraftRef.current = true;
    }
  }, [defaultBusinessName, defaultCoachName]);

  useEffect(() => {
    if (!loadedDraftRef.current) return;

    const draft: RequestFormDraft = {
      coachName,
      coachBusinessName,
      clientFirstName,
      resultOrWin,
      introNote,
      proofJobId,
      selectedQuestionIds,
      createdRequest,
      selectedMessageId,
    };

    window.sessionStorage.setItem(draftStorageKey, JSON.stringify(draft));
  }, [
    coachName,
    coachBusinessName,
    clientFirstName,
    resultOrWin,
    introNote,
    proofJobId,
    selectedQuestionIds,
    createdRequest,
    selectedMessageId,
  ]);

  const selectedCount = useMemo(
    () =>
      activeProofJob.suggestedQuestions.filter((question) =>
        selectedQuestionIds.includes(question.id)
      ).length,
    [activeProofJob.suggestedQuestions, selectedQuestionIds]
  );

  const sendMessageOptions = useMemo(
    () =>
      createdRequest
        ? createSendMessageOptions({
            clientFirstName,
            clientUrl: createdRequest.clientUrl,
          })
        : [],
    [clientFirstName, createdRequest]
  );

  const selectedMessage =
    sendMessageOptions.find((option) => option.id === selectedMessageId) ||
    sendMessageOptions[0];
  const clientQuestionLabel = clientFirstName.trim() || "the client";
  const clientInterviewLabel = clientFirstName.trim()
    ? `${clientFirstName.trim()}'s interview`
    : "the client interview";
  const askClientLabel = clientFirstName.trim() || "your client";

  function clearCreatedRequestForChange() {
    setCreatedRequest((current) => {
      if (current) setRequestChangedAfterCreate(true);
      return null;
    });
    setCopied(false);
    setError("");
  }

  function changeProofJob(nextProofJobId: ProofJobId) {
    const nextProofJob = proofJobs.find((proofJob) => proofJob.id === nextProofJobId) || proofJobs[0];
    setProofJobId(nextProofJob.id);
    setSelectedQuestionIds(nextProofJob.suggestedQuestions.map((question) => question.id));
    clearCreatedRequestForChange();
  }

  function toggleQuestion(questionId: string) {
    setSelectedQuestionIds((current) =>
      current.includes(questionId)
        ? current.filter((id) => id !== questionId)
        : [...current, questionId]
    );
    clearCreatedRequestForChange();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setCreatedRequest(null);
    setCopied(false);
    setRequestChangedAfterCreate(false);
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
      setSelectedMessageId("fresh-win");
      setRequestChangedAfterCreate(false);
    } catch {
      setError("Could not create the request.");
    } finally {
      setLoading(false);
    }
  }

  async function copyText(text: string) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "true");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.left = "0";
    textarea.style.width = "1px";
    textarea.style.height = "1px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    let didCopy = document.execCommand("copy");
    document.body.removeChild(textarea);

    try {
      if (!didCopy && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        didCopy = true;
      }
    } catch {
      didCopy = false;
    }

    return didCopy;
  }

  async function copyClientUrl() {
    if (!createdRequest) return;
    if (await copyText(createdRequest.clientUrl)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  }

  async function copyMessage(option: SendMessageOption) {
    if (await copyText(option.message)) {
      setCopiedMessageId(option.id);
      window.setTimeout(() => setCopiedMessageId(""), 1600);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="relative grid gap-5 rounded-[8px] border border-border bg-surface/60 p-4 sm:p-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-7 md:p-6">
        <div className="flex h-full flex-col justify-center pt-10 md:pt-0">
          <p className="absolute left-3 top-3 flex h-7 w-7 flex-none items-center justify-center rounded-full border border-text-muted/80 bg-text-muted/70 text-xs font-medium text-text-on-dark shadow-sm sm:left-4 sm:top-4">
            1
          </p>
          <h2 className="font-display text-2xl font-bold leading-tight text-text">
            Who is this for?
          </h2>
          <p className="mt-2 text-sm leading-6 text-text-muted">
            Name the client and the win that prompted the ask.
          </p>
        </div>

        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-semibold text-text">Your full name</span>
              <input
                value={coachName}
                onChange={(event) => {
                  setCoachName(event.target.value);
                  clearCreatedRequestForChange();
                }}
                className="mt-2 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
                placeholder="So your client knows it's you."
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-text">Business name (optional)</span>
              <input
                value={coachBusinessName}
                onChange={(event) => {
                  setCoachBusinessName(event.target.value);
                  clearCreatedRequestForChange();
                }}
                className="mt-2 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-sm font-semibold text-text">Your client&apos;s first name</span>
            <input
              value={clientFirstName}
              onChange={(event) => {
                setClientFirstName(event.target.value);
                clearCreatedRequestForChange();
              }}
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
              onChange={(event) => {
                setResultOrWin(event.target.value);
                clearCreatedRequestForChange();
              }}
              className="mt-2 min-h-28 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
              placeholder="Morgan hit a 100-pound deadlift for the first time after months of consistent training."
              required
            />
          </label>
        </div>
      </section>

      <section className="relative grid gap-5 rounded-[8px] border border-border bg-surface/60 p-4 sm:p-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-7 md:p-6">
        <div className="flex h-full flex-col justify-center pt-10 md:pt-0">
          <p className="absolute left-3 top-3 flex h-7 w-7 flex-none items-center justify-center rounded-full border border-text-muted/80 bg-text-muted/70 text-xs font-medium text-text-on-dark shadow-sm sm:left-4 sm:top-4">
            2
          </p>
          <h2 className="font-display text-2xl font-bold leading-tight text-text">
            Choose the story angle
          </h2>
          <p className="mt-2 text-sm leading-6 text-text-muted">
            Choose the angle that best matches this client&apos;s story.
          </p>
        </div>

        <fieldset>
          <legend className="text-sm font-semibold text-text">
            What kind of client story are you trying to capture?
          </legend>
          <p className="mt-1 text-sm leading-6 text-text-muted">
            The questions will adapt from there.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {proofJobs.map((proofJob) => {
              const selected = proofJob.id === proofJobId;

              return (
                <label
                  key={proofJob.id}
                  className={`group rounded-[8px] border p-4 shadow-sm transition-colors ${
                    selected
                      ? "border-sage/45 bg-sage-light"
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

      <section className="relative grid gap-5 rounded-[8px] border border-border bg-surface/60 p-4 sm:p-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-7 md:p-6">
        <div className="flex h-full flex-col justify-center pt-10 md:pt-0">
          <p className="absolute left-3 top-3 flex h-7 w-7 flex-none items-center justify-center rounded-full border border-text-muted/80 bg-text-muted/70 text-xs font-medium text-text-on-dark shadow-sm sm:left-4 sm:top-4">
            3
          </p>
          <h2 className="font-display text-2xl font-bold leading-tight text-text">
            Shape the interview
          </h2>
          <p className="mt-2 text-sm leading-6 text-text-muted">
            Choose the prompts and add a personal note if it helps.
          </p>
        </div>

        <div className="space-y-6">
          <fieldset>
            <legend className="text-sm font-semibold text-text">
              Questions to ask {clientQuestionLabel}
            </legend>
            <p className="mt-1 text-sm leading-6 text-text-muted">
              Your AI assistant will use these prompts in {clientInterviewLabel}.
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
              onChange={(event) => {
                setIntroNote(event.target.value);
                clearCreatedRequestForChange();
              }}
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
        <div className="overflow-hidden rounded-[8px] border border-border bg-bg shadow-[0_18px_54px_rgba(32,24,23,0.10)]">
          <div className="bg-bg-dark px-4 py-4 text-text-on-dark sm:px-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary text-white">
                  <LinkIcon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-2xl font-bold leading-tight">
                    Client link created
                  </p>
                  <p className="mt-1 text-sm leading-6 text-text-muted-on-dark">
                    Copy the secure link, or use one of the ready-to-send
                    messages below.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={copyClientUrl}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
              >
                {copied ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
                {copied ? "Copied" : "Copy link"}
              </button>
            </div>
            <p className="mt-4 break-all rounded-[8px] border border-white/10 bg-white/[0.06] px-3 py-2 text-sm text-text-muted-on-dark">
              {createdRequest.clientUrl}
            </p>
          </div>

          <div className="px-4 py-5 sm:px-5">
            <div className="max-w-2xl">
              <p className="font-display text-2xl font-bold text-text">
                Want help asking {askClientLabel}?
              </p>
              <p className="mt-2 text-sm leading-6 text-text-muted">
                Pick a message that fits the moment. Each one already includes
                the secure link.
              </p>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-4">
              {sendMessageOptions.map((option) => {
                const selected = selectedMessage?.id === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedMessageId(option.id)}
                    className={`rounded-[8px] border p-3 text-left transition-colors ${
                      selected
                        ? "border-sage/45 bg-sage-light shadow-sm"
                        : "border-border bg-surface/55 hover:border-primary/35 hover:bg-bg"
                    }`}
                  >
                    <span className="block font-semibold text-text">
                      {option.label}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-text-muted">
                      {option.angle}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedMessage ? (
              <div className="mt-4 rounded-[8px] border border-border bg-surface/55 p-4">
                <p className="whitespace-pre-line text-sm leading-6 text-text">
                  {selectedMessage.message}
                </p>
                <button
                  type="button"
                  onClick={() => copyMessage(selectedMessage)}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm font-semibold text-text transition-colors hover:border-primary hover:text-primary"
                >
                  {copiedMessageId === selectedMessage.id ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                  {copiedMessageId === selectedMessage.id
                    ? "Copied"
                    : "Copy message"}
                </button>
              </div>
            ) : null}
          </div>

          <ClientExperiencePreviewLink
            coachName={coachName}
            coachBusinessName={coachBusinessName}
            clientFirstName={clientFirstName}
            resultOrWin={resultOrWin}
            introNote={introNote}
            proofJobId={proofJobId}
            selectedQuestionIds={selectedQuestionIds}
          />
        </div>
      ) : null}

      {!createdRequest ? (
        <div className="px-4 pb-2 text-center">
          {requestChangedAfterCreate ? (
            <p className="mx-auto mb-4 max-w-md rounded-[8px] border border-gold-callout-border/30 bg-gold-callout/60 px-4 py-3 text-sm font-medium leading-6 text-text-muted">
              You changed the request. Create a new secure link when you&apos;re ready.
            </p>
          ) : null}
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
      ) : null}
    </form>
  );
}
