import { type NextRequest } from "next/server";
import { processInterviewMessage } from "@/lib/sweatreceipts-ask/interview-message";
import { isClientInterviewToken } from "@/lib/sweatreceipts-ask/tokens";

type RouteParams = {
  token: string;
};

type MessagePayload = {
  sessionId?: unknown;
  message?: unknown;
};

const ASSISTANT_STREAM_CHUNK_DELAY_MS = 60;

function cleanMessage(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function sse(event: string, data: unknown) {
  return `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
}

function messageChunks(message: string) {
  return message.match(/\S+\s*/g) || [];
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(
  request: NextRequest,
  context: RouteContext<"/api/interview/[token]/message/stream">
) {
  const { token } = (await context.params) as RouteParams;
  const encoder = new TextEncoder();

  if (!isClientInterviewToken(token)) {
    return new Response(encoder.encode(sse("error", { error: "Not found." })), {
      status: 404,
      headers: { "Content-Type": "text/event-stream; charset=utf-8" },
    });
  }

  const body = (await request.json()) as MessagePayload;
  const sessionId = cleanMessage(body.sessionId);
  const userMessage = cleanMessage(body.message);

  if (!sessionId || !userMessage) {
    return new Response(
      encoder.encode(
        sse("error", { error: "Please enter an answer before sending." })
      ),
      {
        status: 400,
        headers: { "Content-Type": "text/event-stream; charset=utf-8" },
      }
    );
  }

  const stream = new ReadableStream({
    async start(controller) {
      try {
        controller.enqueue(encoder.encode(sse("thinking", {})));
        const result = await processInterviewMessage({
          token,
          sessionId,
          userMessage,
          origin: request.nextUrl.origin,
        });
        const assistantMessage = result.messages.find(
          (message) => message.role === "assistant"
        );

        if (!assistantMessage) {
          throw new Error("Could not load assistant response.");
        }

        for (const chunk of messageChunks(assistantMessage.message)) {
          controller.enqueue(encoder.encode(sse("assistant_delta", { text: chunk })));
          await delay(ASSISTANT_STREAM_CHUNK_DELAY_MS);
        }

        controller.enqueue(encoder.encode(sse("done", result)));
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Could not send your answer.";
        controller.enqueue(encoder.encode(sse("error", { error: message })));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "Content-Type": "text/event-stream; charset=utf-8",
      "X-Accel-Buffering": "no",
    },
  });
}
