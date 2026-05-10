import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  getAcceptedCoachForUser,
  getAuthenticatedUser,
} from "@/lib/sweatreceipts-ask/coach-access";
import {
  getFirstAssistantMessage,
  getInterviewDecision,
  type ClientInterviewMessage,
  type ClientSafeInterviewRequest,
} from "@/lib/sweatreceipts-ask/interview";
import {
  getProofJob,
  type SweatReceiptsAskQuestion,
} from "@/lib/sweatreceipts-ask/questions";

type PreviewPayload = {
  mode?: unknown;
  coachName?: unknown;
  coachBusinessName?: unknown;
  clientFirstName?: unknown;
  resultOrWin?: unknown;
  introNote?: unknown;
  proofJob?: unknown;
  selectedQuestionIds?: unknown;
  messages?: unknown;
  currentQuestionIndex?: unknown;
  currentFollowupCount?: unknown;
  userMessage?: unknown;
};

function cleanRequiredString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function cleanOptionalString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function selectedQuestionsFromIds(
  allQuestions: SweatReceiptsAskQuestion[],
  selectedQuestionIds: unknown
) {
  if (!Array.isArray(selectedQuestionIds)) return [];

  const selectedIds = new Set(
    selectedQuestionIds.filter((id): id is string => typeof id === "string")
  );

  return allQuestions.filter((question) => selectedIds.has(question.id));
}

function cleanMessages(messages: unknown): ClientInterviewMessage[] {
  if (!Array.isArray(messages)) return [];

  return messages
    .filter(
      (message): message is ClientInterviewMessage =>
        typeof message === "object" &&
        message !== null &&
        ("role" in message &&
          (message.role === "user" || message.role === "assistant")) &&
        "message" in message &&
        typeof message.message === "string" &&
        "sequence" in message &&
        typeof message.sequence === "number" &&
        "created_at" in message &&
        typeof message.created_at === "string"
    )
    .slice(-12);
}

function cleanIndex(value: unknown) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0
    ? value
    : 0;
}

function nextSequence(messages: ClientInterviewMessage[]) {
  return messages.reduce((max, message) => Math.max(max, message.sequence), 0) + 1;
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);

  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const coach = await getAcceptedCoachForUser(supabase, user);

  if (!coach) {
    return NextResponse.json({ error: "Coach access required." }, { status: 403 });
  }

  const body = (await request.json()) as PreviewPayload;
  const mode = body.mode === "message" ? "message" : "start";
  const coachName = cleanRequiredString(body.coachName);
  const clientFirstName = cleanRequiredString(body.clientFirstName);
  const resultOrWin = cleanRequiredString(body.resultOrWin);
  const proofJobId = cleanRequiredString(body.proofJob);
  const proofJob = proofJobId ? getProofJob(proofJobId) : undefined;

  if (!coachName || !clientFirstName || !resultOrWin || !proofJob) {
    return NextResponse.json(
      { error: "Complete the request details before previewing." },
      { status: 400 }
    );
  }

  const selectedQuestions = selectedQuestionsFromIds(
    proofJob.suggestedQuestions,
    body.selectedQuestionIds
  );

  if (selectedQuestions.length < 2) {
    return NextResponse.json(
      { error: "Choose at least two questions before previewing." },
      { status: 400 }
    );
  }

  const previewRequest: ClientSafeInterviewRequest = {
    client_token: "preview",
    coach_name: coachName,
    coach_business_name: cleanOptionalString(body.coachBusinessName),
    client_first_name: clientFirstName,
    result_or_win: resultOrWin,
    intro_note: cleanOptionalString(body.introNote),
    selected_questions: selectedQuestions,
    status: "active",
  };

  if (mode === "start") {
    const message = await getFirstAssistantMessage(previewRequest);

    return NextResponse.json({
      messages: [
        {
          role: "assistant",
          message,
          sequence: 1,
          created_at: new Date().toISOString(),
        },
      ],
      currentQuestionIndex: 0,
      currentFollowupCount: 0,
      completed: false,
    });
  }

  const messages = cleanMessages(body.messages);
  const userMessage = cleanRequiredString(body.userMessage);

  if (!userMessage) {
    return NextResponse.json({ error: "Type a preview answer." }, { status: 400 });
  }

  const userSequence = nextSequence(messages);
  const userPreviewMessage: ClientInterviewMessage = {
    role: "user",
    message: userMessage,
    sequence: userSequence,
    created_at: new Date().toISOString(),
  };
  const messagesWithUser = [...messages, userPreviewMessage];
  const assistant = await getInterviewDecision({
    request: previewRequest,
    messages: messagesWithUser,
    currentQuestionIndex: cleanIndex(body.currentQuestionIndex),
    currentFollowupCount: cleanIndex(body.currentFollowupCount),
    userMessage,
  });

  return NextResponse.json({
    messages: [
      userPreviewMessage,
      {
        role: "assistant",
        message: assistant.message,
        sequence: userSequence + 1,
        created_at: new Date().toISOString(),
      },
    ],
    currentQuestionIndex: assistant.nextQuestionIndex,
    currentFollowupCount: assistant.nextFollowupCount,
    completed: assistant.completed,
  });
}
