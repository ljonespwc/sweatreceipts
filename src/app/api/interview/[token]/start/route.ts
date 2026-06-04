import { NextResponse, type NextRequest } from "next/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";
import {
  getFirstAssistantMessage,
  type ClientInterviewMessage,
  type ClientSafeInterviewRequest,
} from "@/lib/sweatreceipts-ask/interview";
import {
  generateClientInterviewSessionId,
  isClientInterviewToken,
} from "@/lib/sweatreceipts-ask/tokens";

type RouteParams = {
  token: string;
};

type StartPayload = {
  consentAcknowledged?: unknown;
};

export async function POST(
  request: NextRequest,
  context: RouteContext<"/api/interview/[token]/start">
) {
  const { token } = (await context.params) as RouteParams;

  if (!isClientInterviewToken(token)) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  const body = (await request.json()) as StartPayload;

  if (body.consentAcknowledged !== true) {
    return NextResponse.json(
      { error: "Please acknowledge the testimonial request before starting." },
      { status: 400 }
    );
  }

  const supabase = createServiceRoleClient();
  const { data: requestRow, error: requestError } = await supabase
    .from("testimonial_requests")
    .select(
      "id, client_token, coach_name, coach_business_name, client_first_name, result_or_win, intro_note, selected_questions, status, archived_at"
    )
    .eq("client_token", token)
    .maybeSingle();

  if (requestError) {
    console.error("[interview start] request lookup failed:", requestError);
    return NextResponse.json({ error: "Could not load interview." }, { status: 500 });
  }

  if (!requestRow || requestRow.archived_at) {
    return NextResponse.json({ error: "Not found." }, { status: 404 });
  }

  if (requestRow.status === "completed") {
    return NextResponse.json(
      { error: "This interview is already complete." },
      { status: 400 }
    );
  }

  const { data: existingSession, error: existingSessionError } = await supabase
    .from("client_interview_sessions")
    .select("session_id, status, current_question_index, current_question_followups")
    .eq("testimonial_request_id", requestRow.id)
    .eq("status", "active")
    .maybeSingle();

  if (existingSessionError) {
    console.error("[interview start] session lookup failed:", existingSessionError);
    return NextResponse.json({ error: "Could not start interview." }, { status: 500 });
  }

  const sessionId =
    existingSession?.session_id || generateClientInterviewSessionId();

  if (!existingSession) {
    const { error: insertSessionError } = await supabase
      .from("client_interview_sessions")
      .insert({
        testimonial_request_id: requestRow.id,
        session_id: sessionId,
        client_first_name: requestRow.client_first_name,
        status: "active",
        current_question_index: 0,
        current_question_followups: 0,
      });

    if (insertSessionError) {
      console.error("[interview start] session insert failed:", insertSessionError);
      return NextResponse.json({ error: "Could not start interview." }, { status: 500 });
    }
  }

  const requestUpdate: {
    client_consent_acknowledged_at?: string;
    status: "in_progress";
  } = {
    status: "in_progress",
  };

  if (requestRow.status === "active") {
    requestUpdate.client_consent_acknowledged_at = new Date().toISOString();
  }

  await supabase
    .from("testimonial_requests")
    .update(requestUpdate)
    .eq("id", requestRow.id);

  const { data: existingMessages } = await supabase
    .from("client_interview_messages")
    .select("role, message, sequence, created_at")
    .eq("session_id", sessionId)
    .order("sequence", { ascending: true });

  let messages = (existingMessages || []) as ClientInterviewMessage[];

  if (messages.length === 0) {
    const clientRequest: ClientSafeInterviewRequest = {
      client_token: requestRow.client_token,
      coach_name: requestRow.coach_name,
      coach_business_name: requestRow.coach_business_name,
      client_first_name: requestRow.client_first_name,
      result_or_win: requestRow.result_or_win,
      intro_note: requestRow.intro_note,
      selected_questions: requestRow.selected_questions,
      status: "in_progress",
    };
    let firstAssistantMessage: string;

    try {
      firstAssistantMessage = await getFirstAssistantMessage(clientRequest);
    } catch (error) {
      console.error("[interview start] Gemini opener failed:", error);
      return NextResponse.json({ error: "Could not start interview." }, { status: 500 });
    }

    const { data: firstMessage, error: firstMessageError } = await supabase
      .from("client_interview_messages")
      .insert({
        session_id: sessionId,
        role: "assistant",
        message: firstAssistantMessage,
        sequence: 1,
      })
      .select("role, message, sequence, created_at")
      .single();

    if (firstMessageError) {
      console.error("[interview start] first message insert failed:", firstMessageError);
      return NextResponse.json({ error: "Could not start interview." }, { status: 500 });
    }

    messages = [firstMessage as ClientInterviewMessage];
  }

  return NextResponse.json({
    session: {
      session_id: sessionId,
      status: "active",
    },
    messages,
  });
}
