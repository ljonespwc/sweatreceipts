import type {
  ClientInterviewMessage,
  ClientSafeInterviewRequest,
} from "@/lib/sweatreceipts-ask/interview";

export type RawAnswer = {
  question_id: string;
  question: string;
  answer: string;
  supporting_quotes: string[];
};

export type TestimonialResultDraft = {
  raw_answers: RawAnswer[];
  notable_quotes: string[];
  missing_context: Array<{
    question_id: string;
    note: string;
  }>;
  polished_draft: string;
};

function fallbackResultDraft(
  request: ClientSafeInterviewRequest,
  messages: ClientInterviewMessage[]
): TestimonialResultDraft {
  const userAnswers = messages.filter((message) => message.role === "user");
  const raw_answers = request.selected_questions.map((question, index) => {
    const answer = userAnswers[index]?.message || "";

    return {
      question_id: question.id,
      question: question.text,
      answer,
      supporting_quotes: answer ? [answer] : [],
    };
  });
  const answerText = userAnswers.map((message) => message.message).join(" ");

  return {
    raw_answers,
    notable_quotes: userAnswers.map((message) => message.message).filter(Boolean),
    missing_context: raw_answers
      .filter((answer) => !answer.answer)
      .map((answer) => ({
        question_id: answer.question_id,
        note: "No clear client answer was captured for this question.",
      })),
    polished_draft: answerText
      ? `${request.client_first_name} shared: "${answerText}"`
      : "",
  };
}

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

function cleanResultDraft(
  result: TestimonialResultDraft,
  request: ClientSafeInterviewRequest
): TestimonialResultDraft {
  return {
    raw_answers: request.selected_questions.map((question) => {
      const answer = result.raw_answers?.find(
        (item) => item.question_id === question.id
      );

      return {
        question_id: question.id,
        question: question.text,
        answer: answer?.answer?.trim() || "",
        supporting_quotes: Array.isArray(answer?.supporting_quotes)
          ? answer.supporting_quotes.filter(Boolean)
          : [],
      };
    }),
    notable_quotes: Array.isArray(result.notable_quotes)
      ? result.notable_quotes.filter(Boolean)
      : [],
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
  const fallback = fallbackResultDraft(request, messages);

  if (!process.env.GEMINI_API_KEY) return fallback;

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
- Raw answers should stay close to the client's wording.
- The polished draft can lightly organize the client's words, but it must not add facts.
- If an answer is thin, note the missing context instead of pretending it is strong.

Return JSON only:
{
  "raw_answers": [
    {
      "question_id": "string",
      "question": "string",
      "answer": "verbatim or lightly stitched client answer",
      "supporting_quotes": ["short verbatim client quote"]
    }
  ],
  "notable_quotes": ["short verbatim client quote"],
  "missing_context": [
    {
      "question_id": "string",
      "note": "what is thin or missing"
    }
  ],
  "polished_draft": "display-only testimonial draft"
}`;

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
            maxOutputTokens: 1200,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    const data = await response.json();
    const rawText =
      data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
    const result = parseResultDraft(rawText);

    return result ? cleanResultDraft(result, request) : fallback;
  } catch (error) {
    console.error("[testimonial result] generation failed:", error);
    return fallback;
  }
}
