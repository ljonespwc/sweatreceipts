import type { Coach } from "./fixtures";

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

/* ============================================
   Mode palettes. Light mode uses the existing
   Sage Glass graphite tokens; dark mode uses
   near-white variants so outside-panel copy
   reads against the saturated gradient. Quote
   text inside the glass panel stays graphite
   in both modes — the panel is white glass, a
   bright spotlight floating on the gradient.
   ============================================ */
type Palette = {
  primary: string;
  muted: string;
  subtle: string;
  subtleSoft: string;
  quoteMarkOpacity: number;
  edgeInset: string;
};

function palette(mode: "light" | "dark"): Palette {
  if (mode === "dark") {
    return {
      primary: "oklch(96% 0.005 270)",
      muted: "oklch(75% 0.008 270)",
      subtle: "oklch(65% 0.008 270)",
      subtleSoft: "oklch(60% 0.008 270 / 0.7)",
      quoteMarkOpacity: 0.35,
      edgeInset: "inset 0 0 0 1px oklch(95% 0.005 240 / 0.2)",
    };
  }
  return {
    primary: "var(--sg-graphite)",
    muted: "var(--sg-graphite-muted)",
    subtle: "var(--sg-graphite-subtle)",
    subtleSoft: "oklch(55% 0.01 270 / 0.5)",
    quoteMarkOpacity: 0.2,
    edgeInset: "inset 0 0 0 1px oklch(78% 0.01 240 / 0.45)",
  };
}

export type QuoteCardClient = {
  name: string;
  attributionMeta: string;
  quoteCardBefore: string;
  quoteCardEmphasis: string;
  metrics: {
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
}: {
  theme: QuoteTheme;
  coach: Coach;
  client: QuoteCardClient;
}) {
  const p = palette(theme.mode);

  return (
    <div
      className="sg-gradient sg-body"
      style={
        {
          width: 1080,
          height: 1080,
          borderRadius: 0,
          padding: 56,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          boxShadow: `0 24px 80px oklch(30% 0.02 240 / 0.12), ${p.edgeInset}`,
          ["--sg-gradient-start" as string]: theme.start,
          ["--sg-gradient-end" as string]: theme.end,
          ["--sg-quote-mark" as string]: theme.quoteMark,
        } as React.CSSProperties
      }
    >
      <CoachHeader coach={coach} p={p} />

      {/* Quote region — fills remaining vertical space, centers quote block */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <QuoteBlock
          before={client.quoteCardBefore}
          emphasis={client.quoteCardEmphasis}
          quoteMarkOpacity={p.quoteMarkOpacity}
        />
      </div>

      <Attribution client={client} p={p} />
      <Footer domain={coach.domain} p={p} />
    </div>
  );
}

function CoachHeader({ coach, p }: { coach: Coach; p: Palette }) {
  return (
    <header style={{ display: "flex", alignItems: "center", marginBottom: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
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
        <div>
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
          <div
            style={{
              fontSize: 12,
              color: p.subtle,
              marginTop: 1,
            }}
          >
            {coach.tagline}
          </div>
        </div>
      </div>
    </header>
  );
}

function QuoteBlock({
  before,
  emphasis,
  quoteMarkOpacity,
}: {
  before: string;
  emphasis: string;
  quoteMarkOpacity: number;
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
            fontSize: 50,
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

function Attribution({ client, p }: { client: QuoteCardClient; p: Palette }) {
  return (
    <div style={{ marginTop: 32 }}>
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
      <div
        style={{
          fontSize: 14,
          color: p.muted,
          marginTop: 2,
        }}
      >
        {client.attributionMeta}
      </div>
      <div
        className="sg-tnum"
        style={{
          fontSize: 14,
          color: p.subtle,
          marginTop: 12,
          letterSpacing: "0.01em",
        }}
      >
        Deadlift {client.metrics.deadliftBefore} → {client.metrics.deadliftAfter}{" "}
        {client.metrics.deadliftUnit}  ·  Weight {client.metrics.weightChange}  ·
        {" "}Body fat {client.metrics.bodyFatRange}
      </div>
    </div>
  );
}

function Footer({ domain, p }: { domain: string; p: Palette }) {
  return (
    <footer
      style={{
        marginTop: "auto",
        paddingTop: 24,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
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
    </footer>
  );
}
