import Image from "next/image";
import type { Coach } from "./fixtures";

/* ============================================
   TRANSFORMATION CARD
   --------------------------------------------
   1080 × 1080 portable asset. Four gradient
   variants. Three of them (sage/butter/ice)
   use the editorial headline treatment; rose
   keeps the full-size photo pair.
   ============================================ */

export type CardTheme = {
  slug: string;
  label: string;
  start: string;
  end: string;
  accent: string;
};

export const cardThemes: CardTheme[] = [
  {
    slug: "sage",
    label: "Mist",
    start: "oklch(96% 0.018 160)",
    end: "oklch(92% 0.022 200)",
    accent: "oklch(48% 0.12 160)", // emerald
  },
  {
    slug: "butter",
    label: "Champagne",
    start: "oklch(97% 0.025 95)",
    end: "oklch(93% 0.03 75)",
    accent: "oklch(60% 0.14 80)", // rich gold
  },
  {
    slug: "ice",
    label: "Sky",
    start: "oklch(97% 0.018 225)",
    end: "oklch(92% 0.028 245)",
    accent: "oklch(45% 0.17 240)", // deep royal blue
  },
  {
    slug: "rose",
    label: "Petal",
    start: "oklch(96% 0.022 350)",
    end: "oklch(93% 0.03 340)",
    accent: "oklch(48% 0.18 345)", // deep berry-rose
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
};

export default function TransformationCard({
  theme,
  coach,
  client,
}: {
  theme: CardTheme;
  coach: Coach;
  client: TransformationCardClient;
}) {
  // Rose keeps the full-size photo pair and no headline.
  // Sage, Butter, Ice get the editorial treatment.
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
          // Outer drop shadow for lift off the page; inset 1px hairline
          // ring crisps the card edge against light backgrounds.
          boxShadow:
            "0 24px 80px oklch(30% 0.02 240 / 0.12), inset 0 0 0 1px oklch(78% 0.01 240 / 0.45)",
          ["--sg-gradient-start" as string]: theme.start,
          ["--sg-gradient-end" as string]: theme.end,
          ["--sg-accent" as string]: theme.accent,
        } as React.CSSProperties
      }
    >
      {/* Coach brand header */}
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

      {/* Editorial headline — sage/butter/ice variants only */}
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
          {client.cardEditorialHeadline}
        </h1>
      )}

      {/* Photo pair — white glass frame */}
      <div
        className="sg-glass sg-glass-lg"
        style={{
          flex: `0 0 ${editorial ? 420 : 540}px`,
          padding: 12,
          display: "flex",
          gap: 10,
        }}
      >
        <PhotoSlot
          src={client.beforePhoto}
          alt={`${client.name}, 16 weeks earlier`}
          fallbackLabel={`${client.name}\n16 weeks earlier`}
        />
        <PhotoSlot
          src={client.afterPhoto}
          alt={`${client.name}, today`}
          fallbackLabel={`${client.name}\ntoday`}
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
          <NameProgram name={client.name} program={client.programLong} />
          <HeroMetric
            before={client.metrics.deadliftBefore}
            after={client.metrics.deadliftAfter}
            unit={client.metrics.deadliftUnit}
          />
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
            &ldquo;{client.transformationCardQuote}&rdquo;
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
        <SupportMetric label="Weight" value={client.metrics.weightChange} />
        <div className="sg-hairline-v" />
        <SupportMetric label="Body fat" value={client.metrics.bodyFatRange} />
        <div className="sg-hairline-v" />
        <SupportMetric label="Waist" value={client.metrics.waistChange} />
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
          {coach.domain}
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

function NameProgram({ name, program }: { name: string; program: string }) {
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
        {name}
      </div>
      <div
        style={{
          fontSize: 14,
          color: "var(--sg-graphite-muted)",
          marginTop: 2,
        }}
      >
        {program}
      </div>
    </div>
  );
}

function HeroMetric({
  before,
  after,
  unit,
}: {
  before: string;
  after: string;
  unit: string;
}) {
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
          {before} → {after}
        </span>
        <span
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: "var(--sg-graphite-muted)",
            letterSpacing: "-0.01em",
          }}
        >
          {unit}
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
