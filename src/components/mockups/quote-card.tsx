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
};

export const quoteThemes: QuoteTheme[] = [
  {
    slug: "sage",
    label: "Mist",
    start: "oklch(96% 0.018 160)",
    end: "oklch(92% 0.022 200)",
    quoteMark: "oklch(48% 0.12 160)", // emerald
  },
  {
    slug: "butter",
    label: "Champagne",
    start: "oklch(97% 0.025 95)",
    end: "oklch(93% 0.03 75)",
    quoteMark: "oklch(60% 0.14 80)", // rich gold
  },
  {
    slug: "ice",
    label: "Sky",
    start: "oklch(97% 0.018 225)",
    end: "oklch(92% 0.028 245)",
    quoteMark: "oklch(45% 0.17 240)", // deep royal blue
  },
  {
    slug: "rose",
    label: "Petal",
    start: "oklch(96% 0.022 350)",
    end: "oklch(93% 0.03 340)",
    quoteMark: "oklch(48% 0.18 345)", // deep berry-rose
  },
];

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
          // Outer drop shadow for lift off the page; inset 1px hairline
          // ring crisps the card edge against light backgrounds.
          boxShadow:
            "0 24px 80px oklch(30% 0.02 240 / 0.12), inset 0 0 0 1px oklch(78% 0.01 240 / 0.45)",
          ["--sg-gradient-start" as string]: theme.start,
          ["--sg-gradient-end" as string]: theme.end,
          ["--sg-quote-mark" as string]: theme.quoteMark,
        } as React.CSSProperties
      }
    >
      <CoachHeader coach={coach} />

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
        />
      </div>

      <Attribution client={client} />
      <Footer domain={coach.domain} />
    </div>
  );
}

function CoachHeader({ coach }: { coach: Coach }) {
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
              color: "var(--sg-graphite)",
            }}
          >
            {coach.brand}
          </div>
          <div
            style={{
              fontSize: 12,
              color: "var(--sg-graphite-subtle)",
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
}: {
  before: string;
  emphasis: string;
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
          opacity: 0.2,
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

function Attribution({ client }: { client: QuoteCardClient }) {
  return (
    <div style={{ marginTop: 32 }}>
      <div
        style={{
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--sg-graphite)",
        }}
      >
        {client.name}
      </div>
      <div
        style={{
          fontSize: 14,
          color: "var(--sg-graphite-muted)",
          marginTop: 2,
        }}
      >
        {client.attributionMeta}
      </div>
      <div
        className="sg-tnum"
        style={{
          fontSize: 14,
          color: "var(--sg-graphite-subtle)",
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

function Footer({ domain }: { domain: string }) {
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
          color: "var(--sg-graphite-subtle)",
          letterSpacing: "0.04em",
        }}
      >
        {domain}
      </span>
      <span
        style={{
          fontSize: 10,
          color: "oklch(55% 0.01 270 / 0.5)",
          letterSpacing: "0.04em",
        }}
      >
        Powered by SweatReceipts
      </span>
    </footer>
  );
}
