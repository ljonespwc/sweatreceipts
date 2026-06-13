import Image from "next/image";
import type { Coach } from "./fixtures";
import { sagePalette, type SagePalette } from "./sg-palette";

/* ============================================
   TRANSFORMATION CARD
   --------------------------------------------
   1080 × 1080 portable asset. Four gradient
   variants (Mist / Champagne / Sky / Petal);
   all four use the editorial headline treatment.
   ============================================ */

export type CardTheme = {
  slug: string;
  label: string;
  start: string;
  end: string;
  accent: string;
  /** light = pastel gradient with dark graphite typography.
      dark  = saturated dark gradient with near-white typography.
      White glass frames (photo pair, supporting-metrics strip)
      stay the same in both modes — the glass islands preserve
      their interior contrast regardless of backdrop. */
  mode: "light" | "dark";
};

export const cardThemes: CardTheme[] = [
  // Light / pastel set — original
  {
    slug: "sage",
    label: "Mist",
    start: "oklch(96% 0.018 160)",
    end: "oklch(92% 0.022 200)",
    accent: "oklch(48% 0.12 160)", // emerald
    mode: "light",
  },
  {
    slug: "butter",
    label: "Champagne",
    start: "oklch(97% 0.025 95)",
    end: "oklch(93% 0.03 75)",
    accent: "oklch(60% 0.14 80)", // rich gold
    mode: "light",
  },
  {
    slug: "ice",
    label: "Sky",
    start: "oklch(97% 0.018 225)",
    end: "oklch(92% 0.028 245)",
    accent: "oklch(45% 0.17 240)", // deep royal blue
    mode: "light",
  },
  {
    slug: "rose",
    label: "Petal",
    start: "oklch(96% 0.022 350)",
    end: "oklch(93% 0.03 340)",
    accent: "oklch(48% 0.18 345)", // deep berry-rose
    mode: "light",
  },
  // Dark / saturated set — matches Quote Card's dark family
  {
    slug: "emerald",
    label: "Emerald",
    start: "oklch(38% 0.08 165)",
    end: "oklch(30% 0.10 180)",
    accent: "oklch(78% 0.12 155)", // bright sage-mint
    mode: "dark",
  },
  {
    slug: "mustard",
    label: "Mustard",
    start: "oklch(45% 0.09 85)",
    end: "oklch(38% 0.11 70)",
    accent: "oklch(82% 0.14 85)", // bright gold
    mode: "dark",
  },
  {
    slug: "royal",
    label: "Royal",
    start: "oklch(32% 0.09 250)",
    end: "oklch(26% 0.12 265)",
    accent: "oklch(78% 0.14 240)", // bright cornflower
    mode: "dark",
  },
  {
    slug: "berry",
    label: "Berry",
    start: "oklch(42% 0.13 350)",
    end: "oklch(34% 0.15 340)",
    accent: "oklch(82% 0.14 345)", // bright rose
    mode: "dark",
  },
];


export type TransformationCardClient = {
  name: string;
  programLong: string;
  cardEditorialHeadline: string;
  transformationCardQuote: string;
  beforePhoto?: string;
  afterPhoto?: string;
  metrics: {
    deadliftBefore: string;
    deadliftAfter: string;
    deadliftUnit: string;
    weightChange: string;
    bodyFatRange: string;
    waistChange: string;
  };
  /* Optional overrides used by the Receipt Printer (free tool).
     Each one defaults to the original mockup string, so existing
     fixture-driven consumers render unchanged. */
  heroMetricLabel?: string; // default "Deadlift"
  quoteLabel?: string; // default "In her words"
  photoBeforeLabel?: string; // default "16 weeks earlier"
  photoAfterLabel?: string; // default "today"
  /** Story format: stack the photo pair vertically. Set by the Receipt
      Printer when both uploaded photos are landscape — wide stacked slots
      fit them; portrait shots keep the side-by-side default. */
  stackPhotos?: boolean;
  supportingMetrics?: { label: string; value: string }[]; // default Weight / Body fat / Waist trio
};

/** Deterministic step-down so long content shrinks instead of overflowing.
    Pure function of character count — the live preview and the server PNG
    render compute identical sizes. */
function fitSize(base: number, length: number, comfortable: number): number {
  if (length <= comfortable) return base;
  if (length <= comfortable * 1.4) return Math.round(base * 0.85);
  return Math.round(base * 0.72);
}

export default function TransformationCard({
  theme,
  coach,
  client,
  format = "square",
  watermark = false,
}: {
  theme: CardTheme;
  coach: Coach;
  client: TransformationCardClient;
  /** "square" = 1080×1080 (default, original layout).
      "story"  = 1080×1920 vertical — same width, photos absorb the
      extra height and the name/metric + quote columns stack. */
  format?: "square" | "story";
  /** Free-tier render: footer becomes the non-removable
      "Made with SweatReceipts" line instead of the coach domain. */
  watermark?: boolean;
}) {
  const p = sagePalette(theme.mode);
  const story = format === "story";

  const beforeLabel = client.photoBeforeLabel ?? "16 weeks earlier";
  const afterLabel = client.photoAfterLabel ?? "today";
  const supporting = client.supportingMetrics ?? [
    { label: "Weight", value: client.metrics.weightChange },
    { label: "Body fat", value: client.metrics.bodyFatRange },
    { label: "Waist", value: client.metrics.waistChange },
  ];

  // Progressive reveal: each element renders only once its source has
  // content, so a freshly cleared form shows a blank card that fills in as
  // the coach types — no placeholder scaffolding, no orphaned arrow. Full
  // data (fixtures, validated exports) renders every element, unchanged.
  const heroLabel = client.heroMetricLabel ?? "Deadlift";
  const hasHeader = Boolean(coach.logo || coach.brand);
  const hasHeadline = Boolean(client.cardEditorialHeadline);
  const hasHero = Boolean(
    heroLabel || client.metrics.deadliftBefore || client.metrics.deadliftAfter
  );
  const hasNameBlock = Boolean(client.name || client.programLong);
  const hasLeftColumn = hasNameBlock || hasHero;
  const hasQuote = Boolean(client.transformationCardQuote);
  const hasGrid = hasLeftColumn || hasQuote;
  // Nothing but the (always-on) photo frame — i.e. a freshly cleared card.
  // In square format the frame is a fixed height, so without this it sits
  // pinned to the top; center it vertically instead.
  const cardEmpty =
    !hasHeader && !hasHeadline && !hasGrid && supporting.length === 0;
  const centerFrame = cardEmpty && !story;

  return (
    <div
      className="sg-gradient sg-body"
      style={
        {
          width: 1080,
          height: story ? 1920 : 1080,
          borderRadius: 0,
          padding: story ? 64 : 56,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: `0 24px 80px oklch(30% 0.02 240 / 0.12), ${p.edgeInset}`,
          ["--sg-gradient-start" as string]: theme.start,
          ["--sg-gradient-end" as string]: theme.end,
          ["--sg-accent" as string]: theme.accent,
          // Dark themes: bump glass fill to near-opaque white so panels
          // stay a bright spotlight and graphite body text keeps contrast.
          // See wall-of-love-page.tsx for matching fix.
          ...(theme.mode === "dark"
            ? { ["--sg-glass-fill" as string]: "oklch(100% 0 0 / 0.9)" }
            : {}),
        } as React.CSSProperties
      }
    >
      {/* Coach brand header */}
      {hasHeader && (
      <header
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 22,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {coach.logo ? (
            // Dark themes seat the logo on a white glass chip so dark
            // logo artwork stays legible against the gradient.
            <div
              style={
                theme.mode === "dark"
                  ? {
                      background: "oklch(100% 0 0 / 0.92)",
                      borderRadius: 10,
                      padding: "6px 10px",
                    }
                  : undefined
              }
            >
              {/* Logo arrives as a data URL from the Receipt Printer — next/image
                  rejects those, so render a plain <img> (same as PhotoSlot). */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coach.logo}
                alt={coach.brand}
                style={{
                  height: theme.mode === "dark" ? 40 : 48,
                  maxWidth: 200,
                  objectFit: "contain",
                  display: "block",
                }}
              />
            </div>
          ) : (
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                background: "var(--sg-graphite)",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 18,
                letterSpacing: "-0.02em",
              }}
            >
              {coach.monogram}
            </div>
          )}
          {(coach.brand || coach.tagline) && (
            <div>
              {coach.brand && (
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    letterSpacing: "-0.01em",
                    color: p.primary,
                  }}
                >
                  {coach.brand}
                </div>
              )}
              {coach.tagline && (
                <div
                  style={{
                    fontSize: 12,
                    color: p.subtle,
                    marginTop: 1,
                  }}
                >
                  {coach.tagline}
                </div>
              )}
            </div>
          )}
        </div>
      </header>
      )}

      {/* Editorial headline */}
      {hasHeadline && (
      <h1
        style={{
          fontSize: fitSize(
            story ? 54 : 44,
            client.cardEditorialHeadline.length,
            60
          ),
          fontWeight: 700,
          letterSpacing: "-0.025em",
          lineHeight: 1.08,
          color: p.primary,
          margin: 0,
          marginBottom: 22,
          maxWidth: "96%",
        }}
      >
        {client.cardEditorialHeadline}
      </h1>
      )}

      {/* Photo pair — white glass frame. Always rendered on the
          transformation card: real photos when present, labeled gray
          placeholders otherwise, so the card keeps its shape while the
          coach fills it in. On story, the pair flexes to absorb the extra
          vertical space, and stacks when the photos are landscape. */}
      <div
        className="sg-glass sg-glass-lg"
        style={{
          flex: story ? "1 1 auto" : "0 0 420px",
          minHeight: story ? 720 : undefined,
          // Empty square card: auto margins center the frame vertically.
          marginTop: centerFrame ? "auto" : undefined,
          marginBottom: centerFrame ? "auto" : undefined,
          padding: 12,
          display: "flex",
          flexDirection: story && client.stackPhotos ? "column" : "row",
          gap: 10,
        }}
      >
        <PhotoSlot
          src={client.beforePhoto}
          alt={`${client.name}, ${beforeLabel}`}
          fallbackLabel={client.name ? `${client.name}\n${beforeLabel}` : beforeLabel}
        />
        <PhotoSlot
          src={client.afterPhoto}
          alt={`${client.name}, ${afterLabel}`}
          fallbackLabel={client.name ? `${client.name}\n${afterLabel}` : afterLabel}
        />
      </div>

      {/* Square: name + hero metric (left) · pull quote (right).
          Story: the two blocks stack full-width. Each side appears only
          when it has content; with one side filled the grid collapses to a
          single column so there's no empty cell. */}
      {hasGrid && (
      <div
        style={{
          marginTop: story ? 28 : 20,
          display: "grid",
          gridTemplateColumns:
            story || !(hasLeftColumn && hasQuote) ? "1fr" : "1.1fr 0.9fr",
          gap: story ? 28 : 40,
          alignItems: "flex-start",
        }}
      >
        {hasLeftColumn && (
          <div>
            {hasNameBlock && (
              <NameProgram
                name={client.name}
                program={client.programLong}
                p={p}
              />
            )}
            {hasHero && (
              <HeroMetric
                label={heroLabel}
                before={client.metrics.deadliftBefore}
                after={client.metrics.deadliftAfter}
                unit={client.metrics.deadliftUnit}
                size={fitSize(
                  story ? 110 : 92,
                  client.metrics.deadliftBefore.length +
                    client.metrics.deadliftAfter.length,
                  7
                )}
                p={p}
              />
            )}
          </div>
        )}
        {hasQuote && (
          <div
            style={{
              paddingTop: 4,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--sg-accent)",
              }}
            >
              {client.quoteLabel ?? "In her words"}
            </span>
            <p
              style={{
                fontSize: fitSize(
                  story ? 24 : 20,
                  client.transformationCardQuote.length,
                  140
                ),
                fontStyle: "italic",
                color: p.primary,
                lineHeight: 1.4,
                fontWeight: 400,
                margin: 0,
                letterSpacing: "-0.005em",
              }}
            >
              &ldquo;{client.transformationCardQuote}&rdquo;
            </p>
          </div>
        )}
      </div>
      )}

      {/* Supporting metrics — thin glass strip */}
      {supporting.length > 0 && (
        <div
          className="sg-glass"
          style={{
            marginTop: story ? 28 : 20,
            padding: "18px 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {supporting.map((m, i) => (
            <span key={m.label} style={{ display: "contents" }}>
              {i > 0 && <div className="sg-hairline-v" />}
              <SupportMetric label={m.label} value={m.value} />
            </span>
          ))}
        </div>
      )}

      {/* Footer. Always anchored to the bottom (lifted off the edge in
          watermark mode) so the mark never floats up on a partial card.
          Watermark mode shows a single right-aligned brand line; coach mode
          keeps the domain + "Powered by" pair. */}
      <footer
        style={{
          // When the frame is centered the footer drops its auto top-margin
          // so the frame's own auto margins do the centering and the footer
          // still rests at the bottom.
          marginTop: centerFrame ? 0 : "auto",
          paddingTop: watermark ? 26 : 20,
          marginBottom: watermark ? 36 : 0,
          display: "flex",
          justifyContent: watermark ? "flex-end" : "space-between",
          alignItems: "center",
        }}
      >
        {watermark ? (
          <span
            style={{
              fontSize: 11,
              color: p.subtle,
              letterSpacing: "0.04em",
            }}
          >
            Made with sweatreceipts.com
          </span>
        ) : (
          <>
            <span
              style={{
                fontSize: 11,
                color: p.subtle,
                letterSpacing: "0.04em",
              }}
            >
              {coach.domain}
            </span>
            <span
              style={{
                fontSize: 10,
                color: p.subtleSoft,
                letterSpacing: "0.04em",
              }}
            >
              Powered by SweatReceipts
            </span>
          </>
        )}
      </footer>
    </div>
  );
}

function NameProgram({
  name,
  program,
  p,
}: {
  name: string;
  program: string;
  p: SagePalette;
}) {
  return (
    <div>
      {name && (
        <div
          style={{
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: p.primary,
          }}
        >
          {name}
        </div>
      )}
      {program && (
        <div
          style={{
            fontSize: 14,
            color: p.muted,
            marginTop: 2,
          }}
        >
          {program}
        </div>
      )}
    </div>
  );
}

function HeroMetric({
  label,
  before,
  after,
  unit,
  size,
  p,
}: {
  label: string;
  before: string;
  after: string;
  unit: string;
  size: number;
  p: SagePalette;
}) {
  // Arrow only joins two present values — never dangles on a half-filled
  // metric during the progressive preview.
  const value = before && after ? `${before} → ${after}` : `${before}${after}`;
  return (
    <div style={{ marginTop: 14 }}>
      {label && (
        <div
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: p.subtle,
            marginBottom: 6,
          }}
        >
          {label}
        </div>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 14,
          flexWrap: "wrap",
        }}
      >
        <span
          className="sg-tnum"
          style={{
            fontSize: size,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            color: p.primary,
          }}
        >
          {value}
        </span>
        {unit && (
          <span
            style={{
              fontSize: 20,
              fontWeight: 500,
              color: p.muted,
              letterSpacing: "-0.01em",
            }}
          >
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}

function SupportMetric({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        flex: 1,
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--sg-graphite-subtle)",
        }}
      >
        {label}
      </span>
      <span
        className="sg-tnum"
        style={{
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: "-0.02em",
          color: "var(--sg-graphite)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

/* ============================================
   PhotoSlot
   --------------------------------------------
   One half of the before/after pair. Renders a
   real image when a src is provided; falls back
   to the gray placeholder (with label) when not.
   The subtle inset outline keeps the photo's
   edge crisp against the white glass mat.
   ============================================ */
function PhotoSlot({
  src,
  alt,
  fallbackLabel,
}: {
  src?: string;
  alt: string;
  fallbackLabel: string;
}) {
  if (!src) {
    return (
      <div
        className="sg-photo-placeholder"
        data-label={fallbackLabel}
        style={{ flex: 1, borderRadius: 14 }}
      />
    );
  }

  // Receipt Printer photos arrive as data:/blob: URLs, which next/image
  // rejects — render those through a plain <img> instead.
  const ephemeral = src.startsWith("data:") || src.startsWith("blob:");

  return (
    <div
      style={{
        flex: 1,
        position: "relative",
        borderRadius: 14,
        overflow: "hidden",
        background: "oklch(88% 0.005 240)", // matches placeholder bg during load
      }}
    >
      {ephemeral ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 600px) 220px, 470px"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
          priority
        />
      )}
      {/* Inset outline — subtle edge against the glass mat */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 14,
          boxShadow: "inset 0 0 0 1px oklch(100% 0 0 / 0.45), inset 0 1px 2px oklch(0% 0 0 / 0.04)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
