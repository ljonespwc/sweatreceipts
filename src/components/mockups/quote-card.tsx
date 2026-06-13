import type { Coach } from "./fixtures";
import { sagePalette, type SagePalette } from "./sg-palette";

/* ============================================
   QUOTE CARD
   --------------------------------------------
   1080 × 1080 portable asset. The extracted
   emotional quote sits in a white glass panel;
   a decorative quote mark hangs over the top-
   left corner in a per-theme accent color.
   ============================================ */

export type QuoteTheme = {
  slug: string;
  label: string;
  start: string;
  end: string;
  quoteMark: string;
  /** light = pastel gradient with dark graphite typography.
      dark  = saturated dark gradient with near-white typography.
      The white glass quote panel stays the same in both modes. */
  mode: "light" | "dark";
};

export const quoteThemes: QuoteTheme[] = [
  // Light / pastel set — original
  {
    slug: "sage",
    label: "Mist",
    start: "oklch(96% 0.018 160)",
    end: "oklch(92% 0.022 200)",
    quoteMark: "oklch(48% 0.12 160)", // emerald
    mode: "light",
  },
  {
    slug: "butter",
    label: "Champagne",
    start: "oklch(97% 0.025 95)",
    end: "oklch(93% 0.03 75)",
    quoteMark: "oklch(60% 0.14 80)", // rich gold
    mode: "light",
  },
  {
    slug: "ice",
    label: "Sky",
    start: "oklch(97% 0.018 225)",
    end: "oklch(92% 0.028 245)",
    quoteMark: "oklch(45% 0.17 240)", // deep royal blue
    mode: "light",
  },
  {
    slug: "rose",
    label: "Petal",
    start: "oklch(96% 0.022 350)",
    end: "oklch(93% 0.03 340)",
    quoteMark: "oklch(48% 0.18 345)", // deep berry-rose
    mode: "light",
  },
  // Dark / saturated set — Zoom-card aesthetic
  {
    slug: "emerald",
    label: "Emerald",
    start: "oklch(38% 0.08 165)",
    end: "oklch(30% 0.10 180)",
    quoteMark: "oklch(78% 0.12 155)", // bright sage-mint, visible on dark green
    mode: "dark",
  },
  {
    slug: "mustard",
    label: "Mustard",
    start: "oklch(45% 0.09 85)",
    end: "oklch(38% 0.11 70)",
    quoteMark: "oklch(82% 0.14 85)", // bright gold, visible on mustard
    mode: "dark",
  },
  {
    slug: "royal",
    label: "Royal",
    start: "oklch(32% 0.09 250)",
    end: "oklch(26% 0.12 265)",
    quoteMark: "oklch(78% 0.14 240)", // bright cornflower, visible on navy
    mode: "dark",
  },
  {
    slug: "berry",
    label: "Berry",
    start: "oklch(42% 0.13 350)",
    end: "oklch(34% 0.15 340)",
    quoteMark: "oklch(82% 0.14 345)", // bright rose, visible on dark berry
    mode: "dark",
  },
];

/* Quote Card extends the shared SagePalette with a quote-mark
   opacity value — on dark themes the decorative open-quote glyph
   needs to be more visible. Everything else comes from sagePalette. */
type QuotePalette = SagePalette & { quoteMarkOpacity: number };

function quotePalette(mode: "light" | "dark"): QuotePalette {
  return {
    ...sagePalette(mode),
    quoteMarkOpacity: mode === "dark" ? 0.35 : 0.2,
  };
}

export type QuoteCardClient = {
  name: string;
  attributionMeta: string;
  quoteCardBefore: string;
  quoteCardEmphasis: string;
  /** Pre-composed attribution metrics line. When present it replaces
      the deadlift/weight/body-fat string built from `metrics` —
      used by the Receipt Printer, where the hero metric is arbitrary. */
  metricsLine?: string;
  metrics?: {
    deadliftBefore: string;
    deadliftAfter: string;
    deadliftUnit: string;
    weightChange: string;
    bodyFatRange: string;
  };
};

export default function QuoteCard({
  theme,
  coach,
  client,
  format = "square",
  watermark = false,
}: {
  theme: QuoteTheme;
  coach: Coach;
  client: QuoteCardClient;
  /** "square" = 1080×1080 (default). "story" = 1080×1920 vertical —
      same composition with more air and a larger quote. */
  format?: "square" | "story";
  /** Free-tier render: footer becomes the non-removable
      "Made with SweatReceipts" line instead of the coach domain. */
  watermark?: boolean;
}) {
  const p = quotePalette(theme.mode);
  const story = format === "story";

  // Progressive reveal: elements appear only once their source has content,
  // so a cleared form shows a blank card that fills in as the coach types —
  // no empty glass panel, no orphaned attribution. Full data (fixtures,
  // validated exports) renders every element, unchanged.
  const hasHeader = Boolean(coach.logo || coach.brand);
  const hasQuote = Boolean(client.quoteCardBefore || client.quoteCardEmphasis);
  const hasAttribution = Boolean(
    client.name || client.attributionMeta || client.metricsLine
  );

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
          ["--sg-quote-mark" as string]: theme.quoteMark,
          // Dark themes: bump glass fill to near-opaque white so panels
          // stay a bright spotlight and graphite body text keeps contrast.
          // See wall-of-love-page.tsx for matching fix.
          ...(theme.mode === "dark"
            ? { ["--sg-glass-fill" as string]: "oklch(100% 0 0 / 0.9)" }
            : {}),
        } as React.CSSProperties
      }
    >
      {hasHeader && (
        <CoachHeader coach={coach} p={p} dark={theme.mode === "dark"} />
      )}

      {/* Quote region — fills remaining vertical space, centers quote block */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        {hasQuote && (
          <QuoteBlock
            before={client.quoteCardBefore}
            emphasis={client.quoteCardEmphasis}
            quoteMarkOpacity={p.quoteMarkOpacity}
            fontSize={fitSize(
              story ? 58 : 50,
              client.quoteCardBefore.length + client.quoteCardEmphasis.length,
              120
            )}
          />
        )}
      </div>

      {hasAttribution && <Attribution client={client} p={p} />}
      <Footer domain={coach.domain} watermark={watermark} p={p} />
    </div>
  );
}

/** Deterministic step-down so long quotes shrink instead of overflowing.
    Pure function of character count — the live preview and the server PNG
    render compute identical sizes. */
function fitSize(base: number, length: number, comfortable: number): number {
  if (length <= comfortable) return base;
  if (length <= comfortable * 1.4) return Math.round(base * 0.85);
  return Math.round(base * 0.72);
}

function CoachHeader({
  coach,
  p,
  dark = false,
}: {
  coach: Coach;
  p: QuotePalette;
  dark?: boolean;
}) {
  return (
    <header style={{ display: "flex", alignItems: "center", marginBottom: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {coach.logo ? (
          // Dark themes seat the logo on a white glass chip so dark
          // logo artwork stays legible against the gradient.
          <div
            style={
              dark
                ? {
                    background: "oklch(100% 0 0 / 0.92)",
                    borderRadius: 10,
                    padding: "6px 10px",
                  }
                : undefined
            }
          >
            {/* Logo arrives as a data URL from the Receipt Printer — next/image
                rejects those, so render a plain <img>. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={coach.logo}
              alt={coach.brand}
              style={{
                height: dark ? 40 : 48,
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
  );
}

function QuoteBlock({
  before,
  emphasis,
  quoteMarkOpacity,
  fontSize,
}: {
  before: string;
  emphasis: string;
  quoteMarkOpacity: number;
  fontSize: number;
}) {
  return (
    <div style={{ position: "relative", paddingTop: 40 }}>
      {/* Decorative quote mark — hangs over top-left corner of the glass panel */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: -20,
          left: 12,
          zIndex: 2,
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 180,
          lineHeight: 0.65,
          color: "var(--sg-quote-mark)",
          opacity: quoteMarkOpacity,
          pointerEvents: "none",
          userSelect: "none",
          display: "block",
        }}
      >
        &ldquo;
      </span>

      <div
        className="sg-glass sg-glass-lg"
        style={{ padding: "52px 48px 44px", position: "relative" }}
      >
        {/* Quote text stays graphite regardless of theme mode — it
            lives inside the white glass panel, which is the focal
            "bright spot" on the dark gradient backdrop. */}
        <p
          style={{
            fontSize,
            fontWeight: 600,
            lineHeight: 1.22,
            letterSpacing: "-0.02em",
            color: "var(--sg-graphite)",
            margin: 0,
            maxWidth: "100%",
          }}
        >
          {before}
          <span style={{ fontStyle: "italic", fontWeight: 600 }}>{emphasis}</span>
        </p>
      </div>
    </div>
  );
}

function Attribution({ client, p }: { client: QuoteCardClient; p: QuotePalette }) {
  const metricsLine =
    client.metricsLine ??
    (client.metrics
      ? `Deadlift ${client.metrics.deadliftBefore} → ${client.metrics.deadliftAfter} ${client.metrics.deadliftUnit}  ·  Weight ${client.metrics.weightChange}  ·  Body fat ${client.metrics.bodyFatRange}`
      : null);

  return (
    <div style={{ marginTop: 32 }}>
      {client.name && (
        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: p.primary,
          }}
        >
          {client.name}
        </div>
      )}
      {client.attributionMeta && (
        <div
          style={{
            fontSize: 14,
            color: p.muted,
            marginTop: 2,
          }}
        >
          {client.attributionMeta}
        </div>
      )}
      {metricsLine ? (
        <div
          className="sg-tnum"
          style={{
            fontSize: 14,
            color: p.subtle,
            marginTop: 12,
            letterSpacing: "0.01em",
          }}
        >
          {metricsLine}
        </div>
      ) : null}
    </div>
  );
}

function Footer({
  domain,
  watermark,
  p,
}: {
  domain: string;
  watermark: boolean;
  p: QuotePalette;
}) {
  return (
    <footer
      style={{
        marginTop: "auto",
        paddingTop: 24,
        // Lift off the bottom edge in watermark mode.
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
            {domain}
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
  );
}
