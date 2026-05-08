"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, MessageCircle, Play, RotateCcw, Send } from "lucide-react";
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
  showDevReset: boolean;
};

function firstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] || fullName;
}

function firstInitial(name: string) {
  return firstName(name).charAt(0).toUpperCase() || "?";
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function lowerFirstLetter(value: string) {
  if (/^I\b/.test(value)) return value;
  return value.charAt(0).toLowerCase() + value.slice(1);
}

function clientFacingWinText({
  coachFirstName,
  clientFirstName,
  resultOrWin,
}: {
  coachFirstName: string;
  clientFirstName: string;
  resultOrWin: string;
}) {
  const escapedClientName = escapeRegExp(clientFirstName.trim());
  let clientWin = resultOrWin.trim();

  if (escapedClientName) {
    clientWin = clientWin
      .replace(new RegExp(`\\b${escapedClientName}'s\\b`, "gi"), "your")
      .replace(new RegExp(`\\b${escapedClientName}\\b`, "gi"), "you");
  }

  return `${coachFirstName} mentioned that ${lowerFirstLetter(clientWin)}`;
}

export default function InterviewShell({
  token,
  initialRequest,
  initialMessages,
  hasActiveSession,
  initialSessionId,
  showDevReset,
}: InterviewShellProps) {
  const latestMessageRef = useRef<HTMLDivElement | null>(null);
  const conversationEndRef = useRef<HTMLDivElement | null>(null);
  const coachFirstName = firstName(initialRequest.coach_name);
  const clientInitial = firstInitial(initialRequest.client_first_name);
  const clientWinText = clientFacingWinText({
    coachFirstName,
    clientFirstName: initialRequest.client_first_name,
    resultOrWin: initialRequest.result_or_win,
  });
  const [consentAcknowledged, setConsentAcknowledged] = useState(hasActiveSession);
  const [messages, setMessages] = useState<ClientInterviewMessage[]>(initialMessages);
  const [started, setStarted] = useState(hasActiveSession || initialMessages.length > 0);
  const [sessionId, setSessionId] = useState(initialSessionId);
  const [answer, setAnswer] = useState("");
  const [completed, setCompleted] = useState(initialRequest.status === "completed");
  const [visibleAssistantText, setVisibleAssistantText] = useState("");
  const [typingAssistantSequence, setTypingAssistantSequence] = useState<number | null>(null);
  const [streamingAssistantMessage, setStreamingAssistantMessage] =
    useState<ClientInterviewMessage | null>(null);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    latestMessageRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, visibleAssistantText, streamingAssistantMessage, sending]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      conversationEndRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [messages.length, started, sending, completed]);

  useEffect(() => {
    if (typingAssistantSequence === null) return;

    const assistantMessage = messages.find(
      (message) =>
        message.role === "assistant" && message.sequence === typingAssistantSequence
    );

    if (!assistantMessage) return;

    setVisibleAssistantText("");
    let currentIndex = 0;
    const interval = window.setInterval(() => {
      currentIndex += 3;
      setVisibleAssistantText(assistantMessage.message.slice(0, currentIndex));

      if (currentIndex >= assistantMessage.message.length) {
        window.clearInterval(interval);
        setTypingAssistantSequence(null);
      }
    }, 18);

    return () => window.clearInterval(interval);
  }, [messages, typingAssistantSequence]);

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
      const firstAssistant = data.messages.findLast(
        (message) => message.role === "assistant"
      );
      setTypingAssistantSequence(firstAssistant?.sequence ?? null);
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
    const optimisticUserMessage: ClientInterviewMessage = {
      role: "user",
      message: answer.trim(),
      sequence: Date.now(),
      created_at: new Date().toISOString(),
    };
    const streamingMessage: ClientInterviewMessage = {
      role: "assistant",
      message: "",
      sequence: optimisticUserMessage.sequence + 1,
      created_at: optimisticUserMessage.created_at,
    };
    setMessages((current) => [...current, optimisticUserMessage]);
    setStreamingAssistantMessage(streamingMessage);
    setAnswer("");

    try {
      const response = await fetch(`/api/interview/${token}/message/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: optimisticUserMessage.message }),
      });

      if (!response.ok || !response.body) {
        setError("Could not send your answer.");
        setMessages((current) => current.filter((message) => message !== optimisticUserMessage));
        setStreamingAssistantMessage(null);
        setAnswer(optimisticUserMessage.message);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let finalMessages: ClientInterviewMessage[] | null = null;
      let finalCompleted = false;

      function handleEvent(eventBlock: string) {
        const eventLine = eventBlock
          .split("\n")
          .find((line) => line.startsWith("event: "));
        const dataLine = eventBlock
          .split("\n")
          .find((line) => line.startsWith("data: "));

        if (!eventLine || !dataLine) return;

        const eventName = eventLine.replace("event: ", "");
        const data = JSON.parse(dataLine.replace("data: ", "")) as {
          text?: string;
          error?: string;
          messages?: ClientInterviewMessage[];
          completed?: boolean;
        };

        if (eventName === "assistant_delta" && data.text) {
          setStreamingAssistantMessage((current) =>
            current ? { ...current, message: current.message + data.text } : current
          );
        }

        if (eventName === "done") {
          finalMessages = data.messages || null;
          finalCompleted = data.completed === true;
        }

        if (eventName === "error") {
          throw new Error(data.error || "Could not send your answer.");
        }
      }

      while (true) {
        const chunk = await reader.read();
        if (chunk.done) break;

        buffer += decoder.decode(chunk.value, { stream: true });
        const eventBlocks = buffer.split("\n\n");
        buffer = eventBlocks.pop() || "";

        for (const eventBlock of eventBlocks) {
          handleEvent(eventBlock);
        }
      }

      if (buffer.trim()) {
        handleEvent(buffer);
      }

      const completedMessages = finalMessages;
      if (!completedMessages) {
        throw new Error("Could not finish the assistant response.");
      }

      setMessages((current) => [
        ...current.filter((message) => message !== optimisticUserMessage),
        ...completedMessages,
      ]);
      setStreamingAssistantMessage(null);
      setCompleted(finalCompleted);
    } catch (streamError) {
      setError(
        streamError instanceof Error
          ? streamError.message
          : "Could not send your answer."
      );
      setMessages((current) => current.filter((message) => message !== optimisticUserMessage));
      setStreamingAssistantMessage(null);
      setAnswer(optimisticUserMessage.message);
    } finally {
      setSending(false);
    }
  }

  async function resetDemoInterview() {
    setError("");
    setResetting(true);

    try {
      const response = await fetch(`/api/interview/${token}/dev-reset`, {
        method: "POST",
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error || "Could not reset the demo conversation.");
        return;
      }

      setConsentAcknowledged(false);
      setMessages([]);
      setStarted(false);
      setSessionId(null);
      setAnswer("");
      setCompleted(false);
      setVisibleAssistantText("");
      setTypingAssistantSequence(null);
      setStreamingAssistantMessage(null);
    } catch {
      setError("Could not reset the demo conversation.");
    } finally {
      setResetting(false);
    }
  }

  function visibleMessageText(message: ClientInterviewMessage) {
    if (
      message.role === "assistant" &&
      message.sequence === typingAssistantSequence
    ) {
      return visibleAssistantText;
    }

    return message.message;
  }

  return (
    <div className="mx-auto max-w-3xl">
      {showDevReset ? (
        <div className="mb-4 flex justify-end">
          <button
            type="button"
            onClick={resetDemoInterview}
            disabled={resetting || loading || sending}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-bg px-4 py-2 text-sm font-semibold text-text-muted transition-colors hover:border-primary hover:text-primary disabled:opacity-60"
          >
            <RotateCcw className="h-4 w-4" />
            {resetting ? "Resetting..." : "Reset demo conversation"}
          </button>
        </div>
      ) : null}

      <section className="rounded-[8px] border border-border bg-bg p-6 md:p-8">
        <h1 className="font-display text-4xl font-bold leading-tight text-text md:text-5xl">
          Your coach, {coachFirstName}, asked about this win 🎉
        </h1>
        <p className="mt-4 text-lg leading-8 text-text-muted">
          {clientWinText}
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
              Answer casually. Rough is fine here. The goal is to capture what actually happened in your own words.
            </p>
          </div>
        </div>

        {!started ? (
          <div className="mt-6 space-y-5">
            <label className="flex gap-3 rounded-[8px] border border-sage/30 bg-sage-light p-4">
              <input
                type="checkbox"
                checked={consentAcknowledged}
                onChange={(event) => setConsentAcknowledged(event.target.checked)}
                className="mt-1 h-4 w-4 accent-primary"
              />
              <span className="text-sm leading-6 text-text-muted">
                I understand my answers will be shared with {initialRequest.coach_name} and may be used to help draft a testimonial.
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
            <div className="flex items-center gap-2 rounded-[8px] border border-sage/30 bg-sage-light px-4 py-3 text-sm font-semibold text-text">
              <CheckCircle2 className="h-4 w-4 text-sage" />
              {completed ? "Interview complete" : "Interview started"}
            </div>
            <div className="space-y-3">
              {[...messages, ...(streamingAssistantMessage ? [streamingAssistantMessage] : [])].map((message, index, visibleMessages) => (
                <div
                  key={`${message.sequence}-${message.created_at}`}
                  ref={index === visibleMessages.length - 1 ? latestMessageRef : null}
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
                      {message.role === "assistant" ? "Coach's assistant" : "You"}
                    </p>
                  </div>
                  <p className="mt-2 whitespace-pre-line leading-7 text-text">
                    {visibleMessageText(message) || (
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted">
                        <span>Thinking</span>
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:120ms]" />
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary [animation-delay:240ms]" />
                      </span>
                    )}
                    {message.role === "assistant" &&
                    visibleMessageText(message) &&
                    (message.sequence === typingAssistantSequence ||
                      message === streamingAssistantMessage) ? (
                      <span className="ml-0.5 inline-block h-4 w-1 animate-pulse rounded-full bg-primary align-middle" />
                    ) : null}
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
              <p className="rounded-[8px] border border-sage/30 bg-sage-light px-4 py-3 text-sm font-semibold text-text">
                All set. {initialRequest.coach_name} will get this conversation now.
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
            <div ref={conversationEndRef} />
          </div>
        )}
      </section>
    </div>
  );
}
