"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Play, Send } from "lucide-react";
import type { ClientInterviewMessage } from "@/lib/sweatreceipts-ask/interview";
import type { ProofJobId } from "@/lib/sweatreceipts-ask/questions";

type PreviewPageProps = {
  coachName: string;
  coachBusinessName: string;
  clientFirstName: string;
  resultOrWin: string;
  introNote: string;
  proofJobId: ProofJobId;
  selectedQuestionIds: string[];
};

type PreviewResponse = {
  error?: string;
  messages?: ClientInterviewMessage[];
  currentQuestionIndex?: number;
  currentFollowupCount?: number;
  completed?: boolean;
};

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || name;
}

function firstInitial(name: string) {
  return firstName(name).charAt(0).toUpperCase() || "?";
}

export default function ClientExperiencePreviewPage({
  coachName,
  coachBusinessName,
  clientFirstName,
  resultOrWin,
  introNote,
  proofJobId,
  selectedQuestionIds,
}: PreviewPageProps) {
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<ClientInterviewMessage[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentFollowupCount, setCurrentFollowupCount] = useState(0);
  const [answer, setAnswer] = useState("");
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const coachFirstName = firstName(coachName);
  const clientInitial = firstInitial(clientFirstName);

  function previewPayload(extra: Record<string, unknown> = {}) {
    return {
      coachName,
      coachBusinessName,
      clientFirstName,
      resultOrWin,
      introNote,
      proofJob: proofJobId,
      selectedQuestionIds,
      ...extra,
    };
  }

  async function startPreview() {
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/coach/testimonial-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(previewPayload({ mode: "start" })),
      });
      const data = (await response.json()) as PreviewResponse;

      if (!response.ok || !data.messages) {
        setError(data.error || "Could not start the preview.");
        return;
      }

      setMessages(data.messages);
      setCurrentQuestionIndex(data.currentQuestionIndex || 0);
      setCurrentFollowupCount(data.currentFollowupCount || 0);
      setCompleted(data.completed === true);
      setStarted(true);
    } catch {
      setError("Could not start the preview.");
    } finally {
      setLoading(false);
    }
  }

  async function sendPreviewAnswer() {
    if (!answer.trim()) return;

    setError("");
    setLoading(true);
    const answerText = answer.trim();
    setAnswer("");

    try {
      const response = await fetch("/api/coach/testimonial-preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          previewPayload({
            mode: "message",
            messages,
            currentQuestionIndex,
            currentFollowupCount,
            userMessage: answerText,
          })
        ),
      });
      const data = (await response.json()) as PreviewResponse;

      if (!response.ok || !data.messages) {
        setError(data.error || "Could not send the preview answer.");
        setAnswer(answerText);
        return;
      }

      setMessages((current) => [...current, ...data.messages!]);
      setCurrentQuestionIndex(data.currentQuestionIndex || 0);
      setCurrentFollowupCount(data.currentFollowupCount || 0);
      setCompleted(data.completed === true);
    } catch {
      setError("Could not send the preview answer.");
      setAnswer(answerText);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 rounded-[8px] border border-white/10 bg-bg-dark px-4 py-3 text-sm font-semibold text-text-on-dark shadow-sm">
        Preview only. Nothing is sent, saved, or shared with your client.
      </div>

      <section className="rounded-[8px] border border-border bg-bg p-6 md:p-8">
        <h1 className="font-display text-4xl font-bold leading-tight text-text md:text-5xl">
          Your coach {coachFirstName} asked about this win 🎉
        </h1>
        <p className="mt-4 border-l-4 border-sage pl-4 text-lg leading-8 text-text-muted">
          &ldquo;{resultOrWin.trim()}&rdquo;
        </p>
      </section>

      <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 md:p-6">
        <div className="flex items-start gap-3">
          <MessageCircle className="mt-1 h-5 w-5 flex-none text-primary" />
          <div>
            <h2 className="font-display text-2xl font-bold text-text">
              A few quick questions about your win
            </h2>
            <p className="mt-2 leading-7 text-text-muted">
              Answer casually. Rough is fine here. The goal is to capture what
              actually happened in your own words.
            </p>
          </div>
        </div>

        {!started ? (
          <div className="mt-6">
            <button
              type="button"
              onClick={startPreview}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
            >
              <Play className="h-4 w-4" />
              {loading ? "Starting..." : "Start preview"}
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2 rounded-[8px] border border-sage/30 bg-sage-light px-4 py-3 text-sm font-semibold text-text">
              <CheckCircle2 className="h-4 w-4 text-sage" />
              {completed ? "Preview complete" : "Preview started"}
            </div>

            <div className="space-y-3">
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
                      {message.role === "assistant"
                        ? "Coach's assistant"
                        : "Client"}
                    </p>
                  </div>
                  <p className="mt-2 whitespace-pre-line leading-7 text-text">
                    {message.message}
                  </p>
                </div>
              ))}
            </div>

            {!completed ? (
              <div className="space-y-3">
                <label className="block">
                  <span className="text-sm font-semibold text-text">
                    Preview answer
                  </span>
                  <textarea
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    className="mt-2 min-h-28 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
                    placeholder="Type a sample answer..."
                  />
                </label>
                <button
                  type="button"
                  onClick={sendPreviewAnswer}
                  disabled={loading || !answer.trim()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {loading ? "Sending..." : "Send preview answer"}
                </button>
              </div>
            ) : null}
          </div>
        )}

        {error ? (
          <p className="mt-4 rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        ) : null}
      </section>
    </div>
  );
}
