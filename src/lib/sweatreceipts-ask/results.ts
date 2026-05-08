import type {
  ClientInterviewMessage,
  ClientSafeInterviewRequest,
} from "@/lib/sweatreceipts-ask/interview";
import { getSweatReceiptsAskGeminiUrl } from "@/lib/sweatreceipts-ask/gemini";

export type TestimonialResultDraft = {
  missing_context: Array<{
    question_id: string;
    note: string;
  }>;
  polished_draft: string;
};

function parseResultDraft(rawText: string): TestimonialResultDraft | null {
  try {
    return JSON.parse(rawText) as TestimonialResultDraft;
  } catch {
    const match = rawText.match(/\{[\s\S]*\}/);
    if (!match) return null;

    try {
      return JSON.parse(match[0]) as TestimonialResultDraft;
    } catch {
      return null;
    }
  }
}

function cleanResultDraft(result: TestimonialResultDraft): TestimonialResultDraft {
  return {
    missing_context: Array.isArray(result.missing_context)
      ? result.missing_context
          .filter((item) => item.question_id && item.note)
          .map((item) => ({
            question_id: item.question_id,
            note: item.note,
          }))
      : [],
    polished_draft: result.polished_draft?.trim() || "",
  };
}

export async function generateTestimonialResultDraft(
  request: ClientSafeInterviewRequest,
  messages: ClientInterviewMessage[]
): Promise<TestimonialResultDraft> {
  const transcript = messages
    .map((message) => `${message.role}: ${message.message}`)
    .join("\n");
  const questions = request.selected_questions
    .map((question) => `- ${question.id}: ${question.text}`)
    .join("\n");

  const prompt = `Create the first result output from a completed client testimonial interview.

Coach: ${request.coach_name}
Client first name: ${request.client_first_name}
Client win/result: ${request.result_or_win}

Selected questions:
${questions}

Transcript:
${transcript}

Rules:
- Preserve the client's natural words.
- Do not invent details, numbers, outcomes, feelings, or claims.
- The polished draft can lightly organize the client's words, but it must not add facts.
- If an answer is thin, note the missing context instead of pretending it is strong.
- Keep the polished draft simple, human, and easy for a coach to review.

Return JSON only:
{
  "missing_context": [
    {
      "question_id": "string",
      "note": "what is thin or missing"
    }
  ],
  "polished_draft": "display-only testimonial draft"
}`;

  const response = await fetch(getSweatReceiptsAskGeminiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 1200,
        responseMimeType: "application/json",
      },
    }),
  });

  const data = await response.json();
  const rawText =
    data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
  const result = parseResultDraft(rawText);

  if (!result) {
    throw new Error("Gemini did not return a valid testimonial result draft.");
  }

  return cleanResultDraft(result);
}
