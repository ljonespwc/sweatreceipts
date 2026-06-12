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

const MAX_SHORT = 80;
const MAX_HEADLINE = 160;
const MAX_QUOTE = 320;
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
  if (
    typeof value !== "string" ||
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

  const brand = str(raw.brand, MAX_SHORT);
  const clientName = str(raw.clientName, MAX_SHORT);
  const duration = str(raw.duration, 40);
  const headline = str(raw.headline, MAX_HEADLINE);
  const heroLabel = str(raw.heroLabel, 40);
  const heroBefore = str(raw.heroBefore, 20);
  const heroAfter = str(raw.heroAfter, 20);
  const quote = str(raw.quote, MAX_QUOTE);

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
          const label = str(item?.label, 40);
          const value = str(item?.value, 40);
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
    tagline: optionalStr(raw.tagline, MAX_SHORT),
    logo,
    clientName,
    program: optionalStr(raw.program, MAX_SHORT),
    duration,
    headline,
    heroLabel,
    heroBefore,
    heroAfter,
    heroUnit: optionalStr(raw.heroUnit, 20),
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
