import type {
  ClientInterviewMessage,
  ClientSafeInterviewRequest,
} from "@/lib/sweatreceipts-ask/interview";
import { getSweatReceiptsAskGeminiUrl } from "@/lib/sweatreceipts-ask/gemini";

export type TestimonialResultDraft = {
  proof_summary: {
    client_win: string;
    why_believable: string;
    most_useful_detail: string;
    best_marketing_angle: string;
  };
  best_usable_lines: Array<{
    label: string;
    quote: string;
    why_it_works: string;
  }>;
  suggested_uses: Array<{
    label: string;
    suggestion: string;
    why_it_fits: string;
  }>;
  draft_variations: Array<{
    label: string;
    draft: string;
  }>;
  missing_context: Array<{
    question_id: string;
    note: string;
  }>;
  polished_draft: string;
};

function cleanText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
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

function cleanResultDraft(result: TestimonialResultDraft): TestimonialResultDraft {
  return {
    proof_summary: {
      client_win: cleanText(result.proof_summary?.client_win),
      why_believable: cleanText(result.proof_summary?.why_believable),
      most_useful_detail: cleanText(result.proof_summary?.most_useful_detail),
      best_marketing_angle: cleanText(result.proof_summary?.best_marketing_angle),
    },
    best_usable_lines: Array.isArray(result.best_usable_lines)
      ? result.best_usable_lines
          .map((item) => ({
            label: cleanText(item.label),
            quote: cleanText(item.quote),
            why_it_works: cleanText(item.why_it_works),
          }))
          .filter((item) => item.label && item.quote)
      : [],
    suggested_uses: Array.isArray(result.suggested_uses)
      ? result.suggested_uses
          .map((item) => ({
            label: cleanText(item.label),
            suggestion: cleanText(item.suggestion),
            why_it_fits: cleanText(item.why_it_fits),
          }))
          .filter((item) => item.label && item.suggestion)
      : [],
    draft_variations: Array.isArray(result.draft_variations)
      ? result.draft_variations
          .map((item) => ({
            label: cleanText(item.label),
            draft: cleanText(item.draft),
          }))
          .filter((item) => item.label && item.draft)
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
- Use simple, plain language.
- Do not use em dashes.
- Do not polish away the client's natural voice.
- Do not make the client sound more certain, emotional, or specific than they were.
- Draft variations may tighten wording, but must preserve meaning and must not add facts.
- If an answer is thin, note the missing context instead of pretending it is strong.
- If the transcript does not support a claim, put it in missing_context instead of writing around it.
- Keep drafts simple, human, and easy for a coach to review.
- Make every section useful no matter which testimonial angle the coach selected.
- Best usable lines should stay close to the client's words, but may lightly fix obvious typos, grammar, capitalization, and punctuation.
- Best usable lines must not add details, claims, certainty, emotion, or polish that the client did not provide.
- The full transcript remains the raw verbatim source. Best usable lines are cleaned pull quotes for coach review.
- Best usable lines should prioritize specificity and usefulness, not just emotion.
- Suggested uses should be practical, specific to this story, and easy for a coach to understand. Return 2 to 4 ideas, and pick only what fits this story.
- Draft variations should give the coach different usable versions, not filler.

Return JSON only:
{
  "proof_summary": {
    "client_win": "one-line summary of the client win",
    "why_believable": "why this story feels credible based on concrete details",
    "most_useful_detail": "the strongest specific detail, number, timeline, moment, or contrast",
    "best_marketing_angle": "the most useful way a coach could frame this story"
  },
  "best_usable_lines": [
    {
      "label": "Best short quote",
      "quote": "lightly cleaned client line",
      "why_it_works": "why this line is useful"
    },
    {
      "label": "Best specific-detail quote",
      "quote": "lightly cleaned client line",
      "why_it_works": "why this line is useful"
    },
    {
      "label": "Best emotional quote",
      "quote": "lightly cleaned client line",
      "why_it_works": "why this line is useful"
    },
    {
      "label": "Best before/after quote",
      "quote": "lightly cleaned client line",
      "why_it_works": "why this line is useful"
    }
  ],
  "suggested_uses": [
    {
      "label": "Website proof block",
      "suggestion": "how the coach could use this result",
      "why_it_fits": "why this story fits that use"
    },
    {
      "label": "Social post",
      "suggestion": "how the coach could use this result",
      "why_it_fits": "why this story fits that use"
    },
    {
      "label": "Sales conversation",
      "suggestion": "how the coach could use this result",
      "why_it_fits": "why this story fits that use"
    }
  ],
  "draft_variations": [
    {
      "label": "Short version",
      "draft": "short testimonial draft"
    },
    {
      "label": "Website version",
      "draft": "website-ready testimonial draft"
    },
    {
      "label": "Social caption version",
      "draft": "social-caption style testimonial draft"
    }
  ],
  "missing_context": [
    {
      "question_id": "string",
      "note": "what is thin or missing"
    }
  ],
  "polished_draft": "legacy copy of the strongest general testimonial draft"
}`;

  const response = await fetch(getSweatReceiptsAskGeminiUrl(), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        maxOutputTokens: 2600,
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
