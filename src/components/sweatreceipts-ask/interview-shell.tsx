"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Play, Send } from "lucide-react";
import type {
  ClientInterviewMessage,
  ClientSafeInterviewRequest,
} from "@/lib/sweatreceipts-ask/interview";

type InterviewShellProps = {
  token: string;
  initialRequest: ClientSafeInterviewRequest;
  initialMessages: ClientInterviewMessage[];
  hasActiveSession: boolean;
  initialSessionId: string | null;
};

export default function InterviewShell({
  token,
  initialRequest,
  initialMessages,
  hasActiveSession,
  initialSessionId,
}: InterviewShellProps) {
  const [consentAcknowledged, setConsentAcknowledged] = useState(hasActiveSession);
  const [messages, setMessages] = useState<ClientInterviewMessage[]>(initialMessages);
  const [started, setStarted] = useState(hasActiveSession || initialMessages.length > 0);
  const [sessionId, setSessionId] = useState(initialSessionId);
  const [answer, setAnswer] = useState("");
  const [completed, setCompleted] = useState(initialRequest.status === "completed");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function startInterview() {
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`/api/interview/${token}/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ consentAcknowledged }),
      });
      const data = (await response.json()) as {
        error?: string;
        session?: { session_id: string; status: string };
        messages?: ClientInterviewMessage[];
      };

      if (!response.ok || !data.messages) {
        setError(data.error || "Could not start the interview.");
        return;
      }

      setMessages(data.messages);
      setSessionId(data.session?.session_id || null);
      setStarted(true);
    } catch {
      setError("Could not start the interview.");
    } finally {
      setLoading(false);
    }
  }

  async function sendAnswer() {
    if (!sessionId || !answer.trim()) return;

    setError("");
    setSending(true);

    try {
      const response = await fetch(`/api/interview/${token}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: answer }),
      });
      const data = (await response.json()) as {
        error?: string;
        messages?: ClientInterviewMessage[];
        completed?: boolean;
      };

      if (!response.ok || !data.messages) {
        setError(data.error || "Could not send your answer.");
        return;
      }

      setMessages((current) => [...current, ...data.messages!]);
      setAnswer("");
      setCompleted(data.completed === true);
    } catch {
      setError("Could not send your answer.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      <section className="mesh-gold rounded-[8px] border border-border p-6 md:p-8">
        <p className="text-sm font-semibold text-primary">
          SweatReceipts Ask
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-text md:text-5xl">
          {initialRequest.coach_name} asked about this win
        </h1>
        <p className="mt-4 text-lg leading-8 text-text-muted">
          {initialRequest.result_or_win}
        </p>
        {initialRequest.intro_note ? (
          <div className="mt-5 rounded-[8px] border border-gold-callout-border bg-gold-callout p-4 text-text">
            {initialRequest.intro_note}
          </div>
        ) : null}
      </section>

      <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 md:p-6">
        <div className="flex items-start gap-3">
          <MessageCircle className="mt-1 h-5 w-5 flex-none text-primary" />
          <div>
            <h2 className="font-display text-2xl font-bold text-text">
              A few quick questions for {initialRequest.client_first_name}
            </h2>
            <p className="mt-2 leading-7 text-text-muted">
              Answer casually. The goal is to capture your real words, not make you write a polished testimonial.
            </p>
          </div>
        </div>

        {!started ? (
          <div className="mt-6 space-y-5">
            <label className="flex gap-3 rounded-[8px] border border-border bg-surface p-4">
              <input
                type="checkbox"
                checked={consentAcknowledged}
                onChange={(event) => setConsentAcknowledged(event.target.checked)}
                className="mt-1 h-4 w-4 accent-primary"
              />
              <span className="text-sm leading-6 text-text-muted">
                I understand my answers will be shared with {initialRequest.coach_name} and may be used to draft testimonial copy.
              </span>
            </label>

            {error ? (
              <p className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            ) : null}

            <button
              type="button"
              onClick={startInterview}
              disabled={loading || !consentAcknowledged}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
            >
              <Play className="h-4 w-4" />
              {loading ? "Starting..." : "Start"}
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-2 rounded-[8px] border border-gold-callout-border bg-gold-callout px-4 py-3 text-sm font-semibold text-text">
              <CheckCircle2 className="h-4 w-4 text-sage" />
              {completed ? "Interview complete" : "Interview started"}
            </div>
            <div className="space-y-3">
              {messages.map((message) => (
                <div
                  key={`${message.sequence}-${message.created_at}`}
                  className={`rounded-[8px] border border-border p-4 ${
                    message.role === "assistant" ? "bg-surface" : "bg-bg"
                  }`}
                >
                  <p className="text-xs font-semibold text-primary">
                    {message.role === "assistant" ? "SweatReceipts" : "You"}
                  </p>
                  <p className="mt-2 whitespace-pre-line leading-7 text-text">
                    {message.message}
                  </p>
                </div>
              ))}
            </div>
            {error ? (
              <p className="rounded-[8px] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </p>
            ) : null}
            {completed ? (
              <p className="rounded-[8px] border border-gold-callout-border bg-gold-callout px-4 py-3 text-sm font-semibold text-text">
                Thanks. This interview is complete.
              </p>
            ) : (
              <div className="space-y-3">
                <label htmlFor="client-answer" className="block text-sm font-semibold text-text">
                  Your answer
                </label>
                <textarea
                  id="client-answer"
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  className="min-h-28 w-full rounded-[8px] border border-border bg-bg px-4 py-3 text-text outline-none transition-shadow focus:ring-2 focus:ring-primary/30"
                />
                <button
                  type="button"
                  onClick={sendAnswer}
                  disabled={sending || !answer.trim()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {sending ? "Sending..." : "Send answer"}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
