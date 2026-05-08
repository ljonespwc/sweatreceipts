import type { SweatReceiptsAskQuestion } from "@/lib/sweatreceipts-ask/questions";

export type ClientSafeInterviewRequest = {
  client_token: string;
  coach_name: string;
  coach_business_name: string | null;
  client_first_name: string;
  result_or_win: string;
  intro_note: string | null;
  selected_questions: SweatReceiptsAskQuestion[];
  status: string;
};

export type ClientInterviewMessage = {
  role: "user" | "assistant";
  message: string;
  sequence: number;
  created_at: string;
};

export function getFirstAssistantMessage(request: ClientSafeInterviewRequest) {
  const coachLabel = request.coach_business_name || request.coach_name;
  const firstQuestion = request.selected_questions[0]?.text;
  const resultOrWin = request.result_or_win.replace(/[.!?]+$/, "");

  return [
    `Hi ${request.client_first_name}. ${request.coach_name} asked me to help capture a few details about this win: ${resultOrWin}.`,
    coachLabel ? `This is for ${coachLabel}.` : null,
    "I'll ask one question at a time. Keep it casual and use your own words.",
    firstQuestion ? `First question: ${firstQuestion}` : null,
  ]
    .filter(Boolean)
    .join("\n\n");
}
