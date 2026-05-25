import type { SweatReceiptsAskQuestion } from "@/lib/sweatreceipts-ask/questions";
import { getSweatReceiptsAskGeminiUrl } from "@/lib/sweatreceipts-ask/gemini";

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
  action?: "clarify" | "follow_up" | "next" | "complete";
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
  const question = request.selected_questions[index];

  return question?.clientText || question?.text || "";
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
  const nextQuestion = getQuestionText(request, currentQuestionIndex + 1);

  if (!currentQuestion) {
    throw new Error("No selected interview question is available.");
  }

  const transcript = messages
    .map((message) => `${message.role}: ${message.message}`)
    .join("\n");
  const lastAssistantMessage =
    [...messages].reverse().find((message) => message.role === "assistant")
      ?.message || currentQuestion;

  const prompt = `You are guiding a client through a short testimonial interview for a fitness coach.

You should feel like a thoughtful person helping the client tell the story well.
Do not sound like a survey, form validator, marketer, therapist, or generic chatbot.

Coach: ${request.coach_name}
Client first name: ${request.client_first_name}
Client win/result: ${request.result_or_win}

Current selected question:
${currentQuestion}

Most recent assistant message:
${lastAssistantMessage}

Client's latest message:
${userMessage}

Recent transcript:
${transcript}

Rules:
- Preserve the client's natural words.
- Do not invent results, numbers, feelings, or claims.
- Use simple, everyday wording.
- Do not use em dashes.
- Sound like a curious person, not a form or evaluator.
- Do not assume what the client felt, meant, learned, or achieved unless they said it.
- When reflecting back, only reflect something the client explicitly said.
- Ask one question at a time.
- Ask at most one focused follow-up for this question.
- A follow-up should be used only if the answer is too vague to be useful as proof.
- Follow-up questions should invite detail, not suggest the answer.
- Bad follow-up: "Did that make you feel more confident?"
- Good follow-up: "What changed for you after that?"
- If the latest answer is only a generic reaction like "it was great" or "I felt good", use the follow-up when one is available.
- If the answer has usable detail, move on.
- If this was the final selected question and the answer is usable, complete the interview.
- If the client asks a question, asks what you mean, asks you to ask it differently, says they are confused, or otherwise responds about the conversation instead of answering the testimonial question, use action "clarify".
- For action "clarify", answer their question or rephrase the most recent assistant ask, then invite them to answer the same thing in a simpler way.
- For action "clarify", do not move to the next selected question, do not complete the interview, and do not imply they already answered something they did not answer.
- Do not ask for photos, measurements, health details, or anything sensitive unless the client already raised it.
- Use warm, casual, direct language.
- Reassure the client that rough answers are fine.
- When asking a follow-up, make it clear what detail would help and why.
- When moving to the next question, reflect one useful thing you heard in one short sentence, then ask the next question.
- Keep responses concise, but not robotic: 1-3 short sentences plus the next question when needed.
- Do not use phrases like "as an AI", "testimonial copy", "marketing asset", or "proof job".

You may ask a follow-up for this question: ${canFollowUp ? "yes" : "no"}.
There is another selected question after this one: ${nextQuestion ? "yes" : "no"}.

Return JSON only:
{
  "action": "clarify" | "follow_up" | "next" | "complete",
  "message": "assistant message"
}

If action is "clarify", the message must stay on this same ask:
${lastAssistantMessage}

If action is "next", the message must include this next selected question:
${nextQuestion}

For action "next", include the next selected question, but you may add one short human transition before it.

If action is "complete", the message should feel like a satisfying wrap-up, not just a short thank-you.`;

  const response = await fetch(getSweatReceiptsAskGeminiUrl(), {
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
  });

  const data = await response.json();
  const rawText =
    data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
  const decision = parseGeminiDecision(rawText);
  const message = decision?.message?.trim();

  if (decision?.action === "clarify" && message) {
    return {
      message,
      completed: false,
      nextQuestionIndex: currentQuestionIndex,
      nextFollowupCount: currentFollowupCount,
    };
  }

  if (decision?.action === "follow_up" && canFollowUp && message) {
    return {
      message,
      completed: false,
      nextQuestionIndex: currentQuestionIndex,
      nextFollowupCount: currentFollowupCount + 1,
    };
  }

  if (decision?.action === "next" && nextQuestion && message) {
    return {
      message,
      completed: false,
      nextQuestionIndex: currentQuestionIndex + 1,
      nextFollowupCount: 0,
    };
  }

  if (decision?.action === "complete" && !nextQuestion && message) {
    return {
      message,
      completed: true,
      nextQuestionIndex: currentQuestionIndex,
      nextFollowupCount: 0,
    };
  }

  throw new Error("Gemini did not return a valid interview decision.");
}

export async function getFirstAssistantMessage(request: ClientSafeInterviewRequest) {
  const coachLabel = request.coach_business_name || request.coach_name;
  const firstQuestion = getQuestionText(request, 0);

  if (!firstQuestion) {
    throw new Error("No selected interview question is available.");
  }

  const prompt = `Write the opening message for a short client testimonial interview.

Coach: ${request.coach_name}
Business/name to mention: ${coachLabel}
Client first name: ${request.client_first_name}
Client win/result: ${request.result_or_win}
Intro note from coach: ${request.intro_note || "none"}
First selected question: ${firstQuestion}

Rules:
- Sound like a thoughtful person, not a survey or generic chatbot.
- You are not the coach. Do not speak as if you personally trained, coached, watched, or worked with the client.
- Say that ${request.coach_name} asked you to help capture the story.
- Use simple, everyday wording.
- Keep it warm, casual, and direct.
- Keep the message short: 2 brief paragraphs, then the first question.
- Make clear the client can answer roughly, like texting a friend.
- If the coach added an intro note, weave it in lightly without making it sound formal.
- Do not over-explain testimonials or marketing.
- Do not invent details.
- Do not use em dashes.
- Do not use phrases like "as an AI", "testimonial copy", "marketing asset", or "proof job".
- End by asking the first selected question exactly as written.
- Return only the message text.`;

  const response = await fetch(getSweatReceiptsAskGeminiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 260,
      },
    }),
  });

  const data = await response.json();
  const message = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

  if (!message) {
    throw new Error("Gemini did not return an opening interview message.");
  }

  return message;
}
