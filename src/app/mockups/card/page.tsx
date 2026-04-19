import Link from "next/link";

type GradientTheme = {
  slug: string;
  label: string;
  start: string;
  end: string;
  accent: string;
};

const QUOTE =
  "Maya started with where I was. We tracked everything, and the numbers actually changed.";

const EDITORIAL_HEADLINE =
  "Gained 110 lb on her deadlift and lost 19 lb in 16 weeks.";

const COACH_TAGLINE = "Strength coaching for women returning to training.";

// Per-theme accent colors — matched to the Quote Card per-theme quote marks
// so the two assets read as a family. On this card the accent is used on a
// single element: the arrow in the hero metric ("95 → 205"), where the
// before-to-after change actually happens.
const THEMES: GradientTheme[] = [
  {
    slug: "sage",
    label: "Sage → Mist",
    start: "oklch(96% 0.018 160)",
    end: "oklch(92% 0.022 200)",
    accent: "oklch(48% 0.12 160)", // emerald
  },
  {
    slug: "butter",
    label: "Butter → Champagne",
    start: "oklch(97% 0.025 95)",
    end: "oklch(93% 0.03 75)",
    accent: "oklch(60% 0.14 80)", // rich gold
  },
  {
    slug: "ice",
    label: "Ice → Sky",
    start: "oklch(97% 0.018 225)",
    end: "oklch(92% 0.028 245)",
    accent: "oklch(45% 0.17 240)", // deep royal blue
  },
  {
    slug: "rose",
    label: "Rose → Petal",
    start: "oklch(96% 0.022 350)",
    end: "oklch(93% 0.03 340)",
    accent: "oklch(48% 0.18 345)", // deep berry-rose
  },
];

export default function CardMockupPage() {
  return (
    <main className="sg-mockup-page">
      {/* Top chrome — identifier above the asset, not part of it */}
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
          Asset 1 of 5 · Transformation Card · Instagram Square 1080 × 1080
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
          <TransformationCard theme={theme} />
        </div>
      ))}
    </main>
  );
}

function TransformationCard({ theme }: { theme: GradientTheme }) {
  // All four variants use the coach tagline instead of name + location.
  // Sage, Butter, and Ice additionally get the editorial treatment:
  // a headline above the photos, with the photo pair reduced to 420px.
  // Rose keeps the full-size 540px photo pair and no headline.
  const editorial = theme.slug !== "rose";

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
          ["--sg-accent" as string]: theme.accent,
        } as React.CSSProperties
      }
    >
      {/* Top bar — coach brand */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: editorial ? 22 : 28,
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

      {/* Editorial headline — Sage, Butter, Ice variants. Sits above the photo pair. */}
      {editorial && (
        <h1
          style={{
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: "-0.025em",
            lineHeight: 1.08,
            color: "var(--sg-graphite)",
            margin: 0,
            marginBottom: 22,
            maxWidth: "96%",
          }}
        >
          {EDITORIAL_HEADLINE}
        </h1>
      )}

      {/* Photo pair — white glass frame. Shrinks in editorial variant to make room. */}
      <div
        className="sg-glass sg-glass-lg"
        style={{
          flex: `0 0 ${editorial ? 420 : 540}px`,
          padding: 12,
          display: "flex",
          gap: 10,
        }}
      >
        <div
          className="sg-photo-placeholder"
          data-label="Jess M.&#10;16 weeks earlier"
          style={{ flex: 1, borderRadius: 14 }}
        />
        <div
          className="sg-photo-placeholder"
          data-label="Jess M.&#10;today"
          style={{ flex: 1, borderRadius: 14 }}
        />
      </div>

      {/* Two-column: name + hero metric (left) · pull quote (right) */}
      <div
        style={{
          marginTop: editorial ? 20 : 24,
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 40,
          alignItems: "flex-start",
        }}
      >
        <div>
          <NameProgram />
          <HeroMetric />
        </div>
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
            In her words
          </span>
          <p
            style={{
              fontSize: 20,
              fontStyle: "italic",
              color: "var(--sg-graphite)",
              lineHeight: 1.4,
              fontWeight: 400,
              margin: 0,
              letterSpacing: "-0.005em",
            }}
          >
            &ldquo;{QUOTE}&rdquo;
          </p>
        </div>
      </div>

      {/* Supporting metrics — thin glass strip */}
      <div
        className="sg-glass"
        style={{
          marginTop: editorial ? 20 : 26,
          padding: "18px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <SupportMetric label="Weight" value="−19 lb" />
        <div className="sg-hairline-v" />
        <SupportMetric label="Body fat" value="31% → 23%" />
        <div className="sg-hairline-v" />
        <SupportMetric label="Waist" value="−5 in" />
      </div>

      {/* Footer */}
      <footer
        style={{
          marginTop: "auto",
          paddingTop: 20,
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
    </div>
  );
}

function NameProgram() {
  return (
    <div>
      <div
        style={{
          fontSize: 24,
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
        16-Week Return to Strong Program
      </div>
    </div>
  );
}

function HeroMetric() {
  return (
    <div style={{ marginTop: 14 }}>
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--sg-graphite-subtle)",
          marginBottom: 6,
        }}
      >
        Deadlift
      </div>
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
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 0.95,
            color: "var(--sg-graphite)",
          }}
        >
          95 → 205
        </span>
        <span
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: "var(--sg-graphite-muted)",
            letterSpacing: "-0.01em",
          }}
        >
          lb
        </span>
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
