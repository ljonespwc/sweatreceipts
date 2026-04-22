import Image from "next/image";
import type { Coach } from "./fixtures";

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

/* ============================================
   Mode palettes — mirror Quote Card's approach.
   Light mode uses the existing Sage Glass graphite
   tokens; dark mode uses near-white variants so
   outside-glass copy (editorial headline, coach
   header, name + program, hero metric, pull quote,
   footer) reads against the saturated gradient.
   Content inside the white glass panels (photo
   frame, supporting-metrics strip) stays graphite
   in both modes — those panels are bright islands.
   ============================================ */
type Palette = {
  primary: string;
  muted: string;
  subtle: string;
  subtleSoft: string;
  edgeInset: string;
};

function palette(mode: "light" | "dark"): Palette {
  if (mode === "dark") {
    return {
      primary: "oklch(96% 0.005 270)",
      muted: "oklch(75% 0.008 270)",
      subtle: "oklch(65% 0.008 270)",
      subtleSoft: "oklch(60% 0.008 270 / 0.7)",
      edgeInset: "inset 0 0 0 1px oklch(95% 0.005 240 / 0.2)",
    };
  }
  return {
    primary: "var(--sg-graphite)",
    muted: "var(--sg-graphite-muted)",
    subtle: "var(--sg-graphite-subtle)",
    subtleSoft: "oklch(55% 0.01 270 / 0.5)",
    edgeInset: "inset 0 0 0 1px oklch(78% 0.01 240 / 0.45)",
  };
}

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
          ["--sg-accent" as string]: theme.accent,
        } as React.CSSProperties
      }
    >
      {/* Coach brand header */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 22,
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

      {/* Editorial headline — rendered on every theme */}
      <h1
        style={{
          fontSize: 44,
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

      {/* Photo pair — white glass frame */}
      <div
        className="sg-glass sg-glass-lg"
        style={{
          flex: "0 0 420px",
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
          marginTop: 20,
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 40,
          alignItems: "flex-start",
        }}
      >
        <div>
          <NameProgram name={client.name} program={client.programLong} p={p} />
          <HeroMetric
            before={client.metrics.deadliftBefore}
            after={client.metrics.deadliftAfter}
            unit={client.metrics.deadliftUnit}
            p={p}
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
      </div>

      {/* Supporting metrics — thin glass strip */}
      <div
        className="sg-glass"
        style={{
          marginTop: 20,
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
  p: Palette;
}) {
  return (
    <div>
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
      <div
        style={{
          fontSize: 14,
          color: p.muted,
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
  p,
}: {
  before: string;
  after: string;
  unit: string;
  p: Palette;
}) {
  return (
    <div style={{ marginTop: 14 }}>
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
            color: p.primary,
          }}
        >
          {before} → {after}
        </span>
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
