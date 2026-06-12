/* ============================================
   RECEIPT PRINTER — payload → card props
   --------------------------------------------
   Maps the free-tool form payload onto the
   existing mockup component prop shapes, so the
   live preview (client) and the PNG render
   (server) compose the exact same elements.
   ============================================ */

import type { Coach } from "@/components/mockups/fixtures";
import type { TransformationCardClient } from "@/components/mockups/transformation-card";
import type { QuoteCardClient } from "@/components/mockups/quote-card";
import type { ReceiptPayload } from "./schema";

/** "Rivera Strength Co." → "RS" */
export function monogram(brand: string): string {
  const words = brand.split(/\s+/).filter(Boolean);
  const letters = words.slice(0, 2).map((w) => w[0]);
  return (letters.join("") || "SR").toUpperCase();
}

export function toCoach(payload: ReceiptPayload): Coach {
  return {
    brand: payload.brand,
    monogram: monogram(payload.brand),
    logo: payload.logo,
    tagline: payload.tagline ?? "",
    // Unused by the two portable cards — required by the shared Coach type.
    domain: "",
    location: "",
    email: "",
    coachName: "",
  };
}

export function toTransformationClient(
  payload: ReceiptPayload
): TransformationCardClient {
  return {
    name: payload.clientName,
    programLong: payload.program
      ? `${payload.duration} · ${payload.program}`
      : payload.duration,
    cardEditorialHeadline: payload.headline,
    transformationCardQuote: payload.quote,
    beforePhoto: payload.beforePhoto,
    afterPhoto: payload.afterPhoto,
    stackPhotos: payload.stackPhotos,
    metrics: {
      deadliftBefore: payload.heroBefore,
      deadliftAfter: payload.heroAfter,
      deadliftUnit: payload.heroUnit ?? "",
      // Unused — supportingMetrics below replaces the fixed trio.
      weightChange: "",
      bodyFatRange: "",
      waistChange: "",
    },
    heroMetricLabel: payload.heroLabel,
    quoteLabel: "In their words",
    photoBeforeLabel: `${payload.duration} earlier`,
    photoAfterLabel: "today",
    supportingMetrics: payload.supporting,
  };
}

export function toQuoteClient(payload: ReceiptPayload): QuoteCardClient {
  const heroPart = `${payload.heroLabel} ${payload.heroBefore} → ${
    payload.heroAfter
  }${payload.heroUnit ? ` ${payload.heroUnit}` : ""}`;
  const supportingParts = payload.supporting
    .slice(0, 2)
    .map((m) => `${m.label} ${m.value}`);

  return {
    name: payload.clientName,
    attributionMeta: payload.program
      ? `${payload.program} · ${payload.duration}`
      : payload.duration,
    quoteCardBefore: payload.quote,
    quoteCardEmphasis: "",
    metricsLine: [heroPart, ...supportingParts].join("  ·  "),
  };
}
