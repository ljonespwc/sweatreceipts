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

export type InterviewDecision = {
  message: string;
  completed: boolean;
  nextQuestionIndex: number;
  nextFollowupCount: number;
};

type GeminiDecision = {
  action?: "follow_up" | "next" | "complete";
  message?: string;
};

type GetInterviewDecisionParams = {
  request: ClientSafeInterviewRequest;
  messages: ClientInterviewMessage[];
  currentQuestionIndex: number;
  currentFollowupCount: number;
  userMessage: string;
};

function getQuestionText(request: ClientSafeInterviewRequest, index: number) {
  return request.selected_questions[index]?.text || "";
}

function fallbackInterviewDecision({
  request,
  currentQuestionIndex,
}: Pick<GetInterviewDecisionParams, "request" | "currentQuestionIndex">): InterviewDecision {
  const nextQuestionIndex = currentQuestionIndex + 1;
  const nextQuestion = getQuestionText(request, nextQuestionIndex);

  if (nextQuestion) {
    return {
      message: nextQuestion,
      completed: false,
      nextQuestionIndex,
      nextFollowupCount: 0,
    };
  }

  return {
    message:
      "That's all I need for now. Thanks for sharing the details in your own words.",
    completed: true,
    nextQuestionIndex: currentQuestionIndex,
    nextFollowupCount: 0,
  };
}

function isClearlyVagueAnswer(message: string) {
  const cleanMessage = message.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
  const words = cleanMessage.split(/\s+/).filter(Boolean);
  const genericPhrases = [
    "it was great",
    "it felt great",
    "i felt good",
    "i feel good",
    "it was good",
    "it felt good",
  ];

  return words.length <= 5 && genericPhrases.includes(cleanMessage);
}

function parseGeminiDecision(rawText: string): GeminiDecision | null {
  try {
    return JSON.parse(rawText) as GeminiDecision;
  } catch {
    const match = rawText.match(/\{[\s\S]*\}/);
    if (!match) return null;
    try {
      return JSON.parse(match[0]) as GeminiDecision;
    } catch {
      return null;
    }
  }
}

export async function getInterviewDecision(
  params: GetInterviewDecisionParams
): Promise<InterviewDecision> {
  const {
    request,
    messages,
    currentQuestionIndex,
    currentFollowupCount,
    userMessage,
  } = params;
  const currentQuestion = getQuestionText(request, currentQuestionIndex);
  const canFollowUp = currentFollowupCount < 1;
  const fallback = fallbackInterviewDecision({ request, currentQuestionIndex });

  if (!process.env.GEMINI_API_KEY || !currentQuestion) {
    return fallback;
  }

  if (canFollowUp && isClearlyVagueAnswer(userMessage)) {
    return {
      message: "What actually happened or changed that made it feel like a win?",
      completed: false,
      nextQuestionIndex: currentQuestionIndex,
      nextFollowupCount: currentFollowupCount + 1,
    };
  }

  const transcript = messages
    .map((message) => `${message.role}: ${message.message}`)
    .join("\n");

  const prompt = `You are guiding a client through a short testimonial interview for a fitness coach.

Coach: ${request.coach_name}
Client first name: ${request.client_first_name}
Client win/result: ${request.result_or_win}

Current selected question:
${currentQuestion}

Client's latest answer:
${userMessage}

Recent transcript:
${transcript}

Rules:
- Preserve the client's natural words.
- Do not invent results, numbers, feelings, or claims.
- Ask at most one focused follow-up for this question.
- A follow-up should be used only if the answer is too vague to be useful as proof.
- If the latest answer is only a generic reaction like "it was great" or "I felt good", use the follow-up when one is available.
- If the answer has usable detail, move on.
- If this was the final selected question and the answer is usable, complete the interview.
- Do not ask for photos, measurements, health details, or anything sensitive unless the client already raised it.

You may ask a follow-up for this question: ${canFollowUp ? "yes" : "no"}.
There is another selected question after this one: ${getQuestionText(request, currentQuestionIndex + 1) ? "yes" : "no"}.

Return JSON only:
{
  "action": "follow_up" | "next" | "complete",
  "message": "assistant message"
}

If action is "next", the message should be exactly the next selected question:
${getQuestionText(request, currentQuestionIndex + 1)}

If action is "complete", the message should be a short thank-you.`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 300,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    const data = await response.json();
    const rawText =
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
    const decision = parseGeminiDecision(rawText);

    if (
      decision?.action === "follow_up" &&
      canFollowUp &&
      decision.message?.trim()
    ) {
      return {
        message: decision.message.trim(),
        completed: false,
        nextQuestionIndex: currentQuestionIndex,
        nextFollowupCount: currentFollowupCount + 1,
      };
    }

    if (
      decision?.action === "complete" &&
      !getQuestionText(request, currentQuestionIndex + 1)
    ) {
      return {
        message:
          decision.message?.trim() ||
          "That's all I need for now. Thanks for sharing the details in your own words.",
        completed: true,
        nextQuestionIndex: currentQuestionIndex,
        nextFollowupCount: 0,
      };
    }

    return fallback;
  } catch (error) {
    console.error("[interview] Gemini decision failed:", error);
    return fallback;
  }
}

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
