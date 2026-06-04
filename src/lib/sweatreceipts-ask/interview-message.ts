import { createServiceRoleClient } from "@/lib/supabase/service-role";
import {
  getInterviewDecision,
  type ClientInterviewMessage,
  type ClientSafeInterviewRequest,
} from "@/lib/sweatreceipts-ask/interview";
import { sendCoachResultEmail } from "@/lib/sweatreceipts-ask/result-email";
import { generateTestimonialResultDraft } from "@/lib/sweatreceipts-ask/results";
import { generateResultToken } from "@/lib/sweatreceipts-ask/tokens";

export type ProcessInterviewMessageResult = {
  messages: ClientInterviewMessage[];
  completed: boolean;
  resultUrl: string | null;
  resultEmailSent: boolean;
};

function nextSequence(messages: ClientInterviewMessage[]) {
  return messages.reduce((max, message) => Math.max(max, message.sequence), 0) + 1;
}

export async function processInterviewMessage({
  token,
  sessionId,
  userMessage,
  origin,
}: {
  token: string;
  sessionId: string;
  userMessage: string;
  origin: string;
}): Promise<ProcessInterviewMessageResult> {
  const supabase = createServiceRoleClient();
  const { data: requestRow, error: requestError } = await supabase
    .from("testimonial_requests")
    .select(
      "id, coach_id, client_token, result_token, coach_name, coach_business_name, client_first_name, result_or_win, intro_note, selected_questions, status, archived_at"
    )
    .eq("client_token", token)
    .maybeSingle();

  if (requestError) {
    console.error("[interview message] request lookup failed:", requestError);
    throw new Error("Could not load interview.");
  }

  if (!requestRow) {
    throw new Error("Not found.");
  }

  if (requestRow.archived_at) {
    throw new Error("Not found.");
  }

  const { data: session, error: sessionError } = await supabase
    .from("client_interview_sessions")
    .select("session_id, status, current_question_index, current_question_followups")
    .eq("session_id", sessionId)
    .eq("testimonial_request_id", requestRow.id)
    .maybeSingle();

  if (sessionError) {
    console.error("[interview message] session lookup failed:", sessionError);
    throw new Error("Could not load interview.");
  }

  if (!session) {
    throw new Error("Not found.");
  }

  if (session.status !== "active") {
    throw new Error("This interview is already complete.");
  }

  const { data: existingMessages, error: messagesError } = await supabase
    .from("client_interview_messages")
    .select("role, message, sequence, created_at")
    .eq("session_id", sessionId)
    .order("sequence", { ascending: true });

  if (messagesError) {
    console.error("[interview message] message lookup failed:", messagesError);
    throw new Error("Could not load messages.");
  }

  const messages = (existingMessages || []) as ClientInterviewMessage[];
  const userSequence = nextSequence(messages);
  const { data: insertedUserMessage, error: userInsertError } = await supabase
    .from("client_interview_messages")
    .insert({
      session_id: sessionId,
      role: "user",
      message: userMessage,
      sequence: userSequence,
    })
    .select("role, message, sequence, created_at")
    .single();

  if (userInsertError) {
    console.error("[interview message] user message insert failed:", userInsertError);
    throw new Error("Could not save your answer.");
  }

  const clientRequest: ClientSafeInterviewRequest = {
    client_token: requestRow.client_token,
    coach_name: requestRow.coach_name,
    coach_business_name: requestRow.coach_business_name,
    client_first_name: requestRow.client_first_name,
    result_or_win: requestRow.result_or_win,
    intro_note: requestRow.intro_note,
    selected_questions: requestRow.selected_questions,
    status: requestRow.status,
  };

  const messagesWithUser = [
    ...messages,
    insertedUserMessage as ClientInterviewMessage,
  ];
  const assistant = await getInterviewDecision({
    request: clientRequest,
    messages: messagesWithUser,
    currentQuestionIndex: session.current_question_index || 0,
    currentFollowupCount: session.current_question_followups || 0,
    userMessage,
  });
  const { data: insertedAssistantMessage, error: assistantInsertError } =
    await supabase
      .from("client_interview_messages")
      .insert({
        session_id: sessionId,
        role: "assistant",
        message: assistant.message,
        sequence: userSequence + 1,
      })
      .select("role, message, sequence, created_at")
      .single();

  if (assistantInsertError) {
    console.error(
      "[interview message] assistant message insert failed:",
      assistantInsertError
    );
    throw new Error("Could not save the next question.");
  }

  let resultUrl: string | null = null;
  let resultEmailSent = false;

  if (assistant.completed) {
    const completedAt = new Date().toISOString();
    const resultToken = requestRow.result_token || generateResultToken();
    const resultDraft = await generateTestimonialResultDraft(clientRequest, [
      ...messagesWithUser,
      insertedAssistantMessage as ClientInterviewMessage,
    ]);

    await supabase
      .from("client_interview_sessions")
      .update({
        status: "completed",
        ended_at: completedAt,
        completion_reason: "answered_selected_questions",
        current_question_index: assistant.nextQuestionIndex,
        current_question_followups: assistant.nextFollowupCount,
      })
      .eq("session_id", sessionId);

    await supabase
      .from("testimonial_requests")
      .update({
        status: "completed",
        completed_at: completedAt,
        result_token: resultToken,
      })
      .eq("id", requestRow.id);

    await supabase.from("testimonial_results").upsert(
      {
        testimonial_request_id: requestRow.id,
        proof_summary: resultDraft.proof_summary,
        best_usable_lines: resultDraft.best_usable_lines,
        suggested_uses: resultDraft.suggested_uses,
        draft_variations: resultDraft.draft_variations,
        polished_draft: resultDraft.polished_draft,
        missing_context: resultDraft.missing_context,
      },
      { onConflict: "testimonial_request_id" }
    );

    const { data: coach } = await supabase
      .from("coaches")
      .select("email, name")
      .eq("id", requestRow.coach_id)
      .maybeSingle();

    if (coach?.email) {
      resultUrl = `${origin}/results/${resultToken}`;
      const emailResult = await sendCoachResultEmail({
        coachEmail: coach.email,
        coachName: coach.name || requestRow.coach_name,
        clientFirstName: requestRow.client_first_name,
        resultOrWin: requestRow.result_or_win,
        resultUrl,
      });
      resultEmailSent = emailResult.sent;
    }
  } else {
    await supabase
      .from("client_interview_sessions")
      .update({
        current_question_index: assistant.nextQuestionIndex,
        current_question_followups: assistant.nextFollowupCount,
      })
      .eq("session_id", sessionId);
  }

  return {
    messages: [
      insertedUserMessage as ClientInterviewMessage,
      insertedAssistantMessage as ClientInterviewMessage,
    ],
    completed: assistant.completed,
    resultUrl,
    resultEmailSent,
  };
}
