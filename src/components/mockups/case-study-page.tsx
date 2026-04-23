import Image from "next/image";
import { type Coach } from "./fixtures";
import type { CardTheme } from "./transformation-card";
import { sagePalette, type SagePalette } from "./sg-palette";

/* ============================================
   CASE STUDY PAGE
   --------------------------------------------
   Full desktop web page (up to 1440px). Sits in
   an iframe on the coach's site at
   yourdomain.com/success/[client]. Responsive
   from desktop down through tablet to phone.
   Accepts a controlled `theme` prop — the
   ThemePicker lives at the consumer layer so it
   can sit outside the simulated coach-site chrome.
   ============================================ */

const SECTION_PAD_X = "clamp(20px, 5vw, 80px)";

export type CaseStudyClient = {
  name: string;
  caseStudyHeadline: string;
  caseStudySubhead: string;
  programLong: string;
  program: string;
  programDuration: string;
  programFrequency: string;
  programFormat: string;
  attributionMeta: string;
  metrics: {
    deadliftBefore: string;
    deadliftAfter: string;
    weightBefore: string;
    weightAfter: string;
    bodyFatBefore: string;
    bodyFatAfter: string;
    waistBefore: string;
    waistAfter: string;
    pullUpsBefore: string;
    pullUpsAfter: string;
    consistency: string;
  };
  caseStudyPullQuote: string;
  narrative: {
    startingPoint: string;
    approach: string;
    result: string;
  };
  slug: string;
  caseStudyHeroPhoto?: string;
  caseStudyBeforePhoto?: string;
  caseStudyAfterPhoto?: string;
};

export default function CaseStudyPage({
  coach,
  client,
  theme,
}: {
  coach: Coach;
  client: CaseStudyClient;
  /** Controlled gradient theme. Consumer manages state + picker. */
  theme: CardTheme;
}) {
  const p = sagePalette(theme.mode);

  return (
    <article
      className="sg-gradient sg-body"
      style={
        {
          width: "100%",
          padding: 0,
          position: "relative",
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
      <CoachBand />
      <Hero client={client} p={p} />
      <ProgramBand client={client} />
      <MetricsDashboard client={client} />
      <BeforeAfter
        clientName={client.name}
        beforeSrc={client.caseStudyBeforePhoto}
        afterSrc={client.caseStudyAfterPhoto}
      />
      <Narrative narrative={client.narrative} p={p} />
      <PullQuote
        body={client.caseStudyPullQuote}
        clientName={client.name}
        meta={client.attributionMeta}
      />
      <CTA coachName={coach.coachName} program={client.program} p={p} />
      <Attribution coach={coach} slug={client.slug} p={p} />
    </article>
  );
}

function CoachBand() {
  return (
    <div
      style={{
        padding: `20px ${SECTION_PAD_X}`,
        borderBottom: "1px solid oklch(100% 0 0 / 0.4)",
      }}
    >
      <a
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: "var(--sg-accent)",
          textDecoration: "none",
        }}
      >
        ← Back to all stories
      </a>
    </div>
  );
}

function Hero({ client, p }: { client: CaseStudyClient; p: SagePalette }) {
  return (
    <section
      className="sg-mp-hero-grid"
      style={{
        padding: `clamp(40px, 6vw, 64px) ${SECTION_PAD_X} clamp(36px, 5vw, 48px)`,
      }}
    >
      <div>
        <p
          style={{
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--sg-accent)",
            margin: 0,
            marginBottom: 20,
          }}
        >
          Client Story
        </p>
        <h1
          style={{
            fontSize: "clamp(30px, 4.2vw, 54px)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            lineHeight: 1.08,
            color: p.primary,
            margin: 0,
            marginBottom: 20,
            maxWidth: "95%",
          }}
        >
          {client.caseStudyHeadline}
        </h1>
        <p
          style={{
            fontSize: "clamp(15px, 1.6vw, 19px)",
            lineHeight: 1.5,
            color: p.muted,
            margin: 0,
            maxWidth: "92%",
          }}
        >
          {client.caseStudySubhead}
        </p>
      </div>
      <CaseStudyPhoto
        src={client.caseStudyHeroPhoto}
        alt={`${client.name}, mid-deadlift action shot, post-program`}
        fallbackLabel={`${client.name}\nMid-deadlift action shot, post-program`}
        radius={20}
        sizes="(max-width: 820px) 92vw, 44vw"
      />
    </section>
  );
}

function ProgramBand({ client }: { client: CaseStudyClient }) {
  return (
    <section style={{ padding: `0 ${SECTION_PAD_X} clamp(36px, 5vw, 48px)` }}>
      <SectionHeader eyebrow="Program details" />
      <div
        className="sg-glass sg-mp-program-grid"
        style={{ padding: "20px clamp(20px, 3vw, 32px)" }}
      >
        <ProgramFact label="Program" value={client.program} />
        <ProgramFact label="Duration" value={client.programDuration} />
        <ProgramFact label="Frequency" value={client.programFrequency} />
        <ProgramFact label="Format" value={client.programFormat} />
      </div>
    </section>
  );
}

function ProgramFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: "var(--sg-graphite-subtle)",
          marginBottom: 4,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: "-0.01em",
          color: "var(--sg-graphite)",
        }}
      >
        {value}
      </div>
    </div>
  );
}

function MetricsDashboard({ client }: { client: CaseStudyClient }) {
  const m = client.metrics;
  return (
    <section style={{ padding: `0 ${SECTION_PAD_X} clamp(36px, 5vw, 48px)` }}>
      <SectionHeader eyebrow="The numbers" />

      <div className="sg-glass sg-glass-lg sg-mp-metrics-grid" style={{ padding: 0 }}>
        <MetricCell label="Deadlift" before={m.deadliftBefore + " lb"} after={m.deadliftAfter + " lb"} />
        <MetricCell label="Weight" before={m.weightBefore} after={m.weightAfter} />
        <MetricCell label="Body Fat" before={m.bodyFatBefore} after={m.bodyFatAfter} />
        <MetricCell label="Waist" before={m.waistBefore} after={m.waistAfter} />
        <MetricCell label="Pull-ups" before={m.pullUpsBefore} after={m.pullUpsAfter} />
        <MetricCell label="Consistency" after={m.consistency} />
      </div>
    </section>
  );
}

function MetricCell({
  label,
  before,
  after,
}: {
  label: string;
  before?: string;
  after: string;
}) {
  const hasBefore = Boolean(before);

  return (
    <div className="sg-mp-metric-cell">
      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "var(--sg-graphite-subtle)",
        }}
      >
        {label}
      </span>

      {hasBefore ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1px 1fr",
            alignItems: "stretch",
            gap: 12,
          }}
        >
          <MetricSide label="Before" value={before!} align="left" />
          <div style={{ background: "oklch(85% 0.015 85)", width: 1 }} />
          <MetricSide label="After" value={after} align="right" />
        </div>
      ) : (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <span
            className="sg-tnum"
            style={{
              fontSize: "clamp(28px, 3.2vw, 36px)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "var(--sg-graphite)",
              lineHeight: 1,
            }}
          >
            {after}
          </span>
        </div>
      )}
    </div>
  );
}

function MetricSide({
  label,
  value,
  align,
}: {
  label: string;
  value: string;
  align: "left" | "right";
}) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 4,
        alignItems: align === "left" ? "flex-start" : "flex-end",
      }}
    >
      <span
        style={{
          fontSize: 10,
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--sg-graphite-subtle)",
        }}
      >
        {label}
      </span>
      <span
        className="sg-tnum"
        style={{
          fontSize: "clamp(22px, 2.7vw, 30px)",
          fontWeight: 700,
          letterSpacing: "-0.025em",
          lineHeight: 1,
          color: "var(--sg-graphite)",
        }}
      >
        {value}
      </span>
    </div>
  );
}

function BeforeAfter({
  clientName,
  beforeSrc,
  afterSrc,
}: {
  clientName: string;
  beforeSrc?: string;
  afterSrc?: string;
}) {
  return (
    <section style={{ padding: `0 ${SECTION_PAD_X} clamp(48px, 6vw, 64px)` }}>
      <SectionHeader eyebrow="Then and now" />
      <div className="sg-glass sg-glass-lg sg-mp-before-after-grid" style={{ padding: 14 }}>
        <div>
          <CaseStudyPhoto
            src={beforeSrc}
            alt={`${clientName}, 16 weeks earlier`}
            fallbackLabel={`${clientName}\n16 weeks earlier`}
            radius={14}
            sizes="(max-width: 820px) 92vw, 44vw"
          />
          <p
            style={{
              fontSize: 12,
              color: "var(--sg-graphite-subtle)",
              marginTop: 10,
              marginBottom: 0,
              paddingLeft: 6,
              letterSpacing: "0.02em",
            }}
          >
            16 weeks earlier
          </p>
        </div>
        <div>
          <CaseStudyPhoto
            src={afterSrc}
            alt={`${clientName}, today`}
            fallbackLabel={`${clientName}\ntoday`}
            radius={14}
            sizes="(max-width: 820px) 92vw, 44vw"
          />
          <p
            style={{
              fontSize: 12,
              color: "var(--sg-graphite-subtle)",
              marginTop: 10,
              marginBottom: 0,
              paddingLeft: 6,
              letterSpacing: "0.02em",
            }}
          >
            today
          </p>
        </div>
      </div>
    </section>
  );
}

function CaseStudyPhoto({
  src,
  alt,
  fallbackLabel,
  radius,
  sizes,
}: {
  src?: string;
  alt: string;
  fallbackLabel: string;
  radius: number;
  sizes: string;
}) {
  if (!src) {
    return (
      <div
        className="sg-photo-placeholder"
        data-label={fallbackLabel}
        style={{ aspectRatio: "4/5", borderRadius: radius, width: "100%" }}
      />
    );
  }
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "4/5",
        borderRadius: radius,
        overflow: "hidden",
        background: "oklch(88% 0.005 240)",
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: radius,
          boxShadow:
            "inset 0 0 0 1px oklch(100% 0 0 / 0.45), inset 0 1px 2px oklch(0% 0 0 / 0.04)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

function Narrative({
  narrative,
  p,
}: {
  narrative: { startingPoint: string; approach: string; result: string };
  p: SagePalette;
}) {
  return (
    <section
      style={{
        padding: `0 ${SECTION_PAD_X} clamp(48px, 6vw, 64px)`,
        maxWidth: 920,
        margin: "0 auto",
      }}
    >
      <SectionHeader eyebrow="The story" title="How it went." titleColor={p.primary} />

      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <NarrativeSection heading="The starting point" body={narrative.startingPoint} p={p} />
        <NarrativeSection heading="The approach" body={narrative.approach} p={p} />
        <NarrativeSection heading="The result" body={narrative.result} p={p} />
      </div>
    </section>
  );
}

function NarrativeSection({
  heading,
  body,
  p,
}: {
  heading: string;
  body: string;
  p: SagePalette;
}) {
  return (
    <div>
      <h3
        style={{
          fontSize: "clamp(18px, 2vw, 22px)",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: p.primary,
          margin: 0,
          marginBottom: 10,
        }}
      >
        {heading}
      </h3>
      <p
        style={{
          fontSize: "clamp(15px, 1.5vw, 17px)",
          lineHeight: 1.65,
          color: p.muted,
          margin: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}

function PullQuote({
  body,
  clientName,
  meta,
}: {
  body: string;
  clientName: string;
  meta: string;
}) {
  return (
    <section style={{ padding: `0 ${SECTION_PAD_X} clamp(48px, 6vw, 64px)` }}>
      <div
        className="sg-glass sg-glass-lg"
        style={{
          padding: "clamp(36px, 5vw, 56px) clamp(28px, 4vw, 64px)",
          maxWidth: 960,
          margin: "0 auto",
          position: "relative",
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            top: 8,
            left: 16,
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "clamp(80px, 10vw, 140px)",
            lineHeight: 0.75,
            color: "var(--sg-accent)",
            opacity: 0.18,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          &ldquo;
        </span>
        <p
          style={{
            fontSize: "clamp(20px, 2.8vw, 32px)",
            fontWeight: 500,
            fontStyle: "italic",
            lineHeight: 1.3,
            letterSpacing: "-0.015em",
            color: "var(--sg-graphite)",
            margin: 0,
            marginBottom: 20,
            position: "relative",
          }}
        >
          {body}
        </p>
        <p
          style={{
            fontSize: 14,
            color: "var(--sg-graphite-muted)",
            margin: 0,
            letterSpacing: "0.01em",
          }}
        >
          <strong style={{ fontWeight: 700, color: "var(--sg-graphite)" }}>
            {clientName}
          </strong>
          {"  ·  "}
          {meta}
        </p>
      </div>
    </section>
  );
}

function CTA({
  coachName,
  program,
  p,
}: {
  coachName: string;
  program: string;
  p: SagePalette;
}) {
  return (
    <section style={{ padding: `0 ${SECTION_PAD_X} clamp(56px, 7vw, 72px)` }}>
      <div
        style={{
          maxWidth: 720,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            fontSize: "clamp(22px, 2.6vw, 28px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: p.primary,
            margin: 0,
            marginBottom: 10,
          }}
        >
          Ready to start your transformation?
        </h3>
        <p
          style={{
            fontSize: "clamp(14px, 1.5vw, 16px)",
            color: p.muted,
            margin: 0,
            marginBottom: 28,
          }}
        >
          Book a consult to see if {program} is the right fit for you.
        </p>
        <a
          style={{
            display: "inline-block",
            background: "var(--sg-graphite)",
            color: "white",
            padding: "16px 32px",
            borderRadius: 12,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "-0.01em",
            textDecoration: "none",
          }}
        >
          Book a consult with {coachName}  →
        </a>
      </div>
    </section>
  );
}

function Attribution({
  coach,
  slug,
  p,
}: {
  coach: Coach;
  slug: string;
  p: SagePalette;
}) {
  return (
    <footer
      className="sg-mp-footer-split"
      style={{
        padding: `20px ${SECTION_PAD_X}`,
        borderTop: "1px solid oklch(100% 0 0 / 0.4)",
      }}
    >
      <span
        style={{
          fontSize: 12,
          color: p.subtle,
          letterSpacing: "0.02em",
        }}
      >
        {coach.domain}/success/{slug}
      </span>
      <span
        style={{
          fontSize: 11,
          color: p.subtleSoft,
          letterSpacing: "0.04em",
        }}
      >
        Powered by SweatReceipts
      </span>
    </footer>
  );
}

function SectionHeader({
  eyebrow,
  title,
  titleColor,
}: {
  eyebrow: string;
  title?: string;
  /** Optional title color override for palette-driven Narrative
      header. Other consumers keep the default graphite. */
  titleColor?: string;
}) {
  return (
    <div style={{ marginBottom: title ? 24 : 16 }}>
      <p
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "var(--sg-accent)",
          margin: 0,
          marginBottom: title ? 8 : 0,
        }}
      >
        {eyebrow}
      </p>
      {title && (
        <h2
          style={{
            fontSize: "clamp(22px, 2.6vw, 28px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            color: titleColor ?? "var(--sg-graphite)",
            margin: 0,
          }}
        >
          {title}
        </h2>
      )}
    </div>
  );
}
