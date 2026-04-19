import Link from "next/link";

type GradientTheme = {
  slug: string;
  label: string;
  start: string;
  end: string;
  quoteMark: string;
};

// The emotional extracted quote. The final phrase is rendered italic
// (no color — italic alone carries the emphasis) to avoid over-using accent.
const QUOTE_BEFORE =
  "For the first time I could see my numbers actually changing — not just the scale, but how much I was lifting, how I was sleeping, how I felt when I picked up my son. ";
const QUOTE_EMPHASIS = "My body came with me.";

const COACH_TAGLINE = "Strength coaching for women returning to training.";

// Per-theme quote-mark colors: each is a darker, saturated relative of the
// gradient's hue family. In the real product these would be driven by the
// coach's brand style sheet.
const THEMES: GradientTheme[] = [
  {
    slug: "sage",
    label: "Sage → Mist",
    start: "oklch(96% 0.018 160)",
    end: "oklch(92% 0.022 200)",
    quoteMark: "oklch(48% 0.12 160)", // emerald — unchanged
  },
  {
    slug: "butter",
    label: "Butter → Champagne",
    start: "oklch(97% 0.025 95)",
    end: "oklch(93% 0.03 75)",
    quoteMark: "oklch(60% 0.14 80)", // rich gold
  },
  {
    slug: "ice",
    label: "Ice → Sky",
    start: "oklch(97% 0.018 225)",
    end: "oklch(92% 0.028 245)",
    quoteMark: "oklch(45% 0.17 240)", // deep royal blue
  },
  {
    slug: "rose",
    label: "Rose → Petal",
    start: "oklch(96% 0.022 350)",
    end: "oklch(93% 0.03 340)",
    quoteMark: "oklch(48% 0.18 345)", // deep berry-rose
  },
];

export default function QuoteMockupPage() {
  return (
    <main className="sg-mockup-page">
      {/* Top chrome */}
      <div
        style={{
          width: "100%",
          maxWidth: 1080,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <Link
          href="/mockups"
          className="sg-mockup-chrome"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          ← All mockups
        </Link>
        <span className="sg-mockup-chrome">
          Asset 3 of 5 · Quote Card · Instagram Square 1080 × 1080
        </span>
      </div>

      {THEMES.map((theme) => (
        <div
          key={theme.slug}
          style={{
            width: "100%",
            maxWidth: 1080,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span className="sg-mockup-chrome" style={{ alignSelf: "flex-start" }}>
            Variant · {theme.label}
          </span>
          <QuoteCard theme={theme} />
        </div>
      ))}
    </main>
  );
}

function QuoteCard({ theme }: { theme: GradientTheme }) {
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
          boxShadow: "0 24px 80px oklch(30% 0.02 240 / 0.12)",
          ["--sg-gradient-start" as string]: theme.start,
          ["--sg-gradient-end" as string]: theme.end,
          ["--sg-quote-mark" as string]: theme.quoteMark,
        } as React.CSSProperties
      }
    >
      <CoachHeader />

      {/* Quote region — fills remaining vertical space, centers quote block */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <QuoteBlock />
      </div>

      <Attribution />
      <Footer />
    </div>
  );
}

function CoachHeader() {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        marginBottom: 0,
      }}
    >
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
          RS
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
            Rivera Strength Co.
          </div>
          <div
            style={{
              fontSize: 12,
              color: "var(--sg-graphite-subtle)",
              marginTop: 1,
            }}
          >
            {COACH_TAGLINE}
          </div>
        </div>
      </div>
    </header>
  );
}

function QuoteBlock() {
  return (
    <div style={{ position: "relative", paddingTop: 40 }}>
      {/* Decorative quote mark — hangs over top-left corner of the glass panel.
          Color is driven per-theme via --sg-quote-mark custom property. */}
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
        style={{
          padding: "52px 48px 44px",
          position: "relative",
        }}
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
          {QUOTE_BEFORE}
          <span style={{ fontStyle: "italic", fontWeight: 600 }}>
            {QUOTE_EMPHASIS}
          </span>
        </p>
      </div>
    </div>
  );
}

function Attribution() {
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
        Jess M.
      </div>
      <div
        style={{
          fontSize: 14,
          color: "var(--sg-graphite-muted)",
          marginTop: 2,
        }}
      >
        Age 38 · 16-Week Return to Strong Client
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
        Deadlift 95 → 205 lb  ·  Weight −19 lb  ·  Body fat 31% → 23%
      </div>
    </div>
  );
}

function Footer() {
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
        riverastrength.com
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
