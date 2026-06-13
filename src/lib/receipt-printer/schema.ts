/* ============================================
   RECEIPT PRINTER — payload schema + validation
   --------------------------------------------
   One payload feeds both card types. Validation
   is hand-rolled (matching the repo's existing
   API-route style) and caps every field so the
   render job stays small enough for Redis.
   ============================================ */

export type ReceiptCardType = "transformation" | "quote";
export type ReceiptFormat = "square" | "story";

export type ReceiptPayload = {
  /* Coach */
  brand: string;
  tagline?: string;
  /** Optional logo — data URL, downscaled client-side like the photos. */
  logo?: string;
  /* Client */
  clientName: string;
  program?: string;
  /** Free text, e.g. "16 weeks" — drives "16 weeks earlier" photo labels. */
  duration: string;
  /* Result */
  headline: string;
  heroLabel: string;
  heroBefore: string;
  heroAfter: string;
  heroUnit?: string;
  supporting: { label: string; value: string }[];
  /* Words */
  quote: string;
  /* Photos — data URLs, downscaled client-side before upload */
  beforePhoto?: string;
  afterPhoto?: string;
  /** Story format: stack the photo pair (set when both photos are landscape). */
  stackPhotos?: boolean;
};

export type RenderJob = {
  payload: ReceiptPayload;
  card: ReceiptCardType;
  format: ReceiptFormat;
  theme: string;
};

/** Per-field caps, sized to what the fixed 1080px cards can visually absorb
    (derived from worst-case test renders — see PR #6). The form mirrors these
    in its maxLength attributes. */
export const FIELD_MAX = {
  brand: 50,
  tagline: 60,
  clientName: 24,
  program: 40,
  duration: 20,
  headline: 110,
  heroLabel: 24,
  heroValue: 8,
  heroUnit: 12,
  supporting: 30,
  quote: 240,
} as const;

// ~480KB of base64 ≈ 360KB of JPEG — generous for an 800px photo, and two
// photos plus text stay under Upstash's 1MB request cap.
const MAX_PHOTO = 480_000;

function str(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed && trimmed.length <= max ? trimmed : null;
}

function optionalStr(value: unknown, max: number): string | undefined {
  if (value === undefined || value === null || value === "") return undefined;
  return str(value, max) ?? undefined;
}

function photo(value: unknown): string | undefined | null {
  if (value === undefined || value === null || value === "") return undefined;
  if (typeof value !== "string") return null;
  // Bundled sample photos shown on first load are referenced by path (same
  // origin, served statically) rather than uploaded as data URLs.
  if (/^\/images\/mockups\/[\w-]+\.(png|jpe?g|webp)$/.test(value)) return value;
  if (
    value.length > MAX_PHOTO ||
    !/^data:image\/(jpeg|png|webp);base64,/.test(value)
  ) {
    return null; // present but invalid
  }
  return value;
}

/** Returns a clean payload, or null when anything required is missing/oversized. */
export function parsePayload(input: unknown): ReceiptPayload | null {
  if (typeof input !== "object" || input === null) return null;
  const raw = input as Record<string, unknown>;

  const brand = str(raw.brand, FIELD_MAX.brand);
  const clientName = str(raw.clientName, FIELD_MAX.clientName);
  const duration = str(raw.duration, FIELD_MAX.duration);
  const headline = str(raw.headline, FIELD_MAX.headline);
  const heroLabel = str(raw.heroLabel, FIELD_MAX.heroLabel);
  const heroBefore = str(raw.heroBefore, FIELD_MAX.heroValue);
  const heroAfter = str(raw.heroAfter, FIELD_MAX.heroValue);
  const quote = str(raw.quote, FIELD_MAX.quote);

  if (
    !brand || !clientName || !duration ||
    !headline || !heroLabel || !heroBefore || !heroAfter || !quote
  ) {
    return null;
  }

  const supporting = Array.isArray(raw.supporting)
    ? raw.supporting
        .slice(0, 3)
        .map((m) => {
          const item = m as Record<string, unknown>;
          const label = str(item?.label, FIELD_MAX.supporting);
          const value = str(item?.value, FIELD_MAX.supporting);
          return label && value ? { label, value } : null;
        })
        .filter((m): m is { label: string; value: string } => m !== null)
    : [];

  const beforePhoto = photo(raw.beforePhoto);
  const afterPhoto = photo(raw.afterPhoto);
  const logo = photo(raw.logo);
  if (beforePhoto === null || afterPhoto === null || logo === null) return null;

  return {
    brand,
    tagline: optionalStr(raw.tagline, FIELD_MAX.tagline),
    logo,
    clientName,
    program: optionalStr(raw.program, FIELD_MAX.program),
    duration,
    headline,
    heroLabel,
    heroBefore,
    heroAfter,
    heroUnit: optionalStr(raw.heroUnit, FIELD_MAX.heroUnit),
    supporting,
    quote,
    beforePhoto,
    afterPhoto,
    stackPhotos: raw.stackPhotos === true ? true : undefined,
  };
}

export function parseCardType(value: unknown): ReceiptCardType | null {
  return value === "transformation" || value === "quote" ? value : null;
}

export function parseFormat(value: unknown): ReceiptFormat | null {
  return value === "square" || value === "story" ? value : null;
}
