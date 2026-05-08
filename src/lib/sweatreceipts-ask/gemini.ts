export const SWEATRECEIPTS_ASK_GEMINI_MODEL = "gemini-3.1-flash-lite";

export function getSweatReceiptsAskGeminiUrl() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }

  return `https://generativelanguage.googleapis.com/v1beta/models/${SWEATRECEIPTS_ASK_GEMINI_MODEL}:generateContent?key=${process.env.GEMINI_API_KEY}`;
}
