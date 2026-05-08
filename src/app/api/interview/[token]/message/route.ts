import { NextResponse, type NextRequest } from "next/server";
import { processInterviewMessage } from "@/lib/sweatreceipts-ask/interview-message";
import { isClientInterviewToken } from "@/lib/sweatreceipts-ask/tokens";

type RouteParams = {
  token: string;
};

type MessagePayload = {
  sessionId?: unknown;
  message?: unknown;
};

function cleanMessage(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function statusForError(error: Error) {
  if (error.message === "Not found.") return 404;
  if (error.message === "This interview is already complete.") return 400;
  return 500;
}

export async function POST(
  request: NextRequest,
  context: RouteContext<"/api/interview/[token]/message">
) {
  const { token } = (await context.params) as RouteParams;

  if (!isClientInterviewToken(token)) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const body = (await request.json()) as MessagePayload;
  const sessionId = cleanMessage(body.sessionId);
  const userMessage = cleanMessage(body.message);

  if (!sessionId || !userMessage) {
    return NextResponse.json(
      { error: "Please enter an answer before sending." },
      { status: 400 }
    );
  }

  try {
    const result = await processInterviewMessage({
      token,
      sessionId,
      userMessage,
      origin: request.nextUrl.origin,
    });

    return NextResponse.json(result);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not send your answer.";
    return NextResponse.json({ error: message }, { status: statusForError(new Error(message)) });
  }
}
