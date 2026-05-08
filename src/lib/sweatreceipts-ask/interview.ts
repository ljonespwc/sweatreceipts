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
      message: `Got it. That's useful because it gives ${request.coach_name} real words to work with, not a polished line that sounds forced.\n\nLet's keep going: ${nextQuestion}`,
      completed: false,
      nextQuestionIndex,
      nextFollowupCount: 0,
    };
  }

  return {
    message:
      `That's plenty. You gave ${request.coach_name} the raw material to work with: where things started, what changed, and why it mattered. I'll send this back now.`,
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
      message:
        "That's a start. The part that will make this useful is the specific moment behind it, because prospects believe real details more than polished praise.\n\nWhat actually happened or changed that made it feel like a win?",
      completed: false,
      nextQuestionIndex: currentQuestionIndex,
      nextFollowupCount: currentFollowupCount + 1,
    };
  }

  const transcript = messages
    .map((message) => `${message.role}: ${message.message}`)
    .join("\n");

  const prompt = `You are guiding a client through a short testimonial interview for a fitness coach.

You should feel like a thoughtful person helping the client tell the story well.
Do not sound like a survey, form validator, marketer, therapist, or generic chatbot.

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
- Use warm, casual, direct language.
- Reassure the client that rough answers are fine.
- When asking a follow-up, briefly explain why that detail would make the story stronger.
- When moving to the next question, reflect one useful thing you heard in one short sentence, then ask the next question.
- Keep responses to 1-3 short sentences plus the next question when needed.
- Do not use phrases like "as an AI", "testimonial copy", "marketing asset", or "proof job".

You may ask a follow-up for this question: ${canFollowUp ? "yes" : "no"}.
There is another selected question after this one: ${getQuestionText(request, currentQuestionIndex + 1) ? "yes" : "no"}.

Return JSON only:
{
  "action": "follow_up" | "next" | "complete",
  "message": "assistant message"
}

If action is "next", the message must include this next selected question:
${getQuestionText(request, currentQuestionIndex + 1)}

For action "next", include the next selected question, but you may add one short human transition before it.

If action is "complete", the message should feel like a satisfying wrap-up, not just a short thank-you.`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`,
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
    `Hi ${request.client_first_name}. ${request.coach_name} asked me to help capture the story behind this win: ${resultOrWin}.`,
    coachLabel ? `This is for ${coachLabel}.` : null,
    "I'll keep it simple and ask one thing at a time. You don't need to make it sound polished. Just answer like you'd text a friend.",
    firstQuestion ? `Let's start here: ${firstQuestion}` : null,
  ]
    .filter(Boolean)
    .join("\n\n");
}
