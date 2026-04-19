import Link from "next/link";

/* ============================================
   CASE STUDY PAGE — Butter/Champagne variant
   --------------------------------------------
   Full 1440px desktop web page. Sits in an iframe
   on Coach Rivera's site (yourdomain.com/success/jess-m).
   We render a simple host-site chrome (nav top, footer bottom)
   around the iframe content so the embed context is obvious.
   ============================================ */

const ACCENT = "oklch(60% 0.14 80)"; // rich gold — Butter/Champagne theme accent
const GRADIENT_START = "oklch(97% 0.025 95)";
const GRADIENT_END = "oklch(93% 0.03 75)";

export default function CaseStudyMockupPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        fontFamily: "var(--font-geist), system-ui, sans-serif",
        padding: "48px 32px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 32,
      }}
    >
      {/* Top chrome — identifier above the asset */}
      <div
        style={{
          width: "100%",
          maxWidth: 1440,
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
          Asset 3 of 4 · Case Study Page · Butter/Champagne · 1440px desktop
        </span>
      </div>

      <span className="sg-mockup-chrome" style={{ alignSelf: "flex-start", maxWidth: 1440, width: "100%" }}>
        Shown embedded on a simulated coach website — the iframe region is outlined in the page.
      </span>

      {/* Simulated coach site chrome wrapping the iframe content */}
      <CoachSiteChrome>
        <CaseStudy />
      </CoachSiteChrome>
    </main>
  );
}

/* ============================================
   Simulated host page — coach's own site nav + footer
   ============================================ */
function CoachSiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 1440,
        background: "oklch(97% 0.003 260)", // cool near-white — coach's site bg (neutral, contrasts the butter iframe)
        border: "1px solid oklch(88% 0.005 260)",
        borderRadius: 8,
        overflow: "hidden",
        fontFamily: "var(--font-geist), system-ui, sans-serif",
        color: "oklch(22% 0.01 260)",
      }}
    >
      {/* Host-site nav */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 40px",
          borderBottom: "1px solid oklch(90% 0.005 260)",
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em" }}>
          Rivera Strength Co.
        </div>
        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 14,
            color: "oklch(45% 0.01 260)",
            fontWeight: 500,
          }}
        >
          <span>About</span>
          <span>Programs</span>
          <span style={{ color: "oklch(22% 0.01 260)", fontWeight: 600 }}>Results</span>
          <span>Blog</span>
          <span>Book a Consult</span>
        </div>
      </nav>

      {/* THE CASE STUDY — iframe content */}
      <div>{children}</div>

      {/* Host-site footer */}
      <footer
        style={{
          padding: "24px 40px",
          borderTop: "1px solid oklch(90% 0.005 260)",
          display: "flex",
          justifyContent: "space-between",
          fontSize: 13,
          color: "oklch(48% 0.01 260)",
        }}
      >
        <span>© 2026 Rivera Strength Co.</span>
        <span>Denver, CO · hello@riverastrength.com</span>
      </footer>
    </div>
  );
}

/* ============================================
   THE CASE STUDY (iframe content)
   Sage/Mist gradient, Sage Glass system
   ============================================ */
function CaseStudy() {
  return (
    <article
      className="sg-gradient sg-body"
      style={
        {
          width: "100%",
          padding: 0,
          position: "relative",
          ["--sg-gradient-start" as string]: GRADIENT_START,
          ["--sg-gradient-end" as string]: GRADIENT_END,
          ["--sg-accent" as string]: ACCENT,
        } as React.CSSProperties
      }
    >
      <CoachBand />
      <Hero />
      <ProgramBand />
      <MetricsDashboard />
      <BeforeAfter />
      <Narrative />
      <PullQuote />
      <CTA />
      <Attribution />
    </article>
  );
}

/* ============================================
   Coach band — thin line beneath the host nav,
   inside the iframe, identifying the context
   ============================================ */
function CoachBand() {
  return (
    <div
      style={{
        padding: "20px 80px",
        borderBottom: "1px solid oklch(100% 0 0 / 0.4)",
      }}
    >
      <a
        href="#"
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

/* ============================================
   Hero — headline + subhead + hero action photo
   ============================================ */
function Hero() {
  return (
    <section
      style={{
        padding: "64px 80px 48px",
        display: "grid",
        gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 0.9fr)",
        gap: 56,
        alignItems: "center",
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
            fontSize: 54,
            fontWeight: 700,
            letterSpacing: "-0.025em",
            lineHeight: 1.08,
            color: "var(--sg-graphite)",
            margin: 0,
            marginBottom: 20,
            maxWidth: "95%",
          }}
        >
          From postpartum to personal best: Jess M.&apos;s 16-week return to strong.
        </h1>
        <p
          style={{
            fontSize: 19,
            lineHeight: 1.5,
            color: "var(--sg-graphite-muted)",
            margin: 0,
            maxWidth: "92%",
          }}
        >
          How a new mom went from rebuilding the basics to deadlifting more
          than twice her bodyweight, and why the numbers mattered more than the scale.
        </p>
      </div>
      <div
        className="sg-photo-placeholder"
        data-label="Jess M.&#10;Mid-deadlift action shot, post-program"
        style={{
          aspectRatio: "4/5",
          borderRadius: 20,
          width: "100%",
        }}
      />
    </section>
  );
}

/* ============================================
   Program band — small strip under the hero
   Shows program name, duration, frequency, modality
   ============================================ */
function ProgramBand() {
  return (
    <section style={{ padding: "0 80px 48px" }}>
      <SectionHeader eyebrow="Program details" />
      <div
        className="sg-glass"
        style={{
          padding: "20px 32px",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
          alignItems: "center",
        }}
      >
        <ProgramFact label="Program" value="Return to Strong" />
        <ProgramFact label="Duration" value="16 weeks" />
        <ProgramFact label="Frequency" value="3 sessions / week" />
        <ProgramFact label="Format" value="Hybrid in-person + remote" />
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

/* ============================================
   Metrics dashboard — 6 cells in a 3 × 2 grid
   ============================================ */
function MetricsDashboard() {
  return (
    <section style={{ padding: "0 80px 48px" }}>
      <SectionHeader eyebrow="The numbers" />

      <div
        className="sg-glass sg-glass-lg"
        style={{
          padding: 0,
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "repeat(2, 1fr)",
          gap: 0,
          overflow: "hidden",
        }}
      >
        <MetricCell label="Deadlift" before="95 lb" after="205 lb" borderRight borderBottom />
        <MetricCell label="Weight" before="168 lb" after="149 lb" borderRight borderBottom />
        <MetricCell label="Body Fat" before="31%" after="23%" borderBottom />
        <MetricCell label="Waist" before='34"' after='29"' borderRight />
        <MetricCell label="Pull-ups" before="0" after="4 strict" borderRight />
        <MetricCell label="Consistency" after="94%" />
      </div>
    </section>
  );
}

function MetricCell({
  label,
  before,
  after,
  borderRight = false,
  borderBottom = false,
}: {
  label: string;
  before?: string;
  after: string;
  borderRight?: boolean;
  borderBottom?: boolean;
}) {
  const hairline = "1px solid oklch(85% 0.015 85)";
  const hasBefore = Boolean(before);

  return (
    <div
      style={{
        padding: "28px 32px",
        borderRight: borderRight ? hairline : "none",
        borderBottom: borderBottom ? hairline : "none",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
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
        /* Before / After as equals, split by a vertical hairline */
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
        /* Single-value cells (e.g. Consistency) — centered hero number */
        <div style={{ display: "flex", justifyContent: "center" }}>
          <span
            className="sg-tnum"
            style={{
              fontSize: 36,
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
    <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: align === "left" ? "flex-start" : "flex-end" }}>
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
          fontSize: 30,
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

/* ============================================
   Before/after photo pair
   ============================================ */
function BeforeAfter() {
  return (
    <section style={{ padding: "0 80px 64px" }}>
      <SectionHeader eyebrow="Then and now" />
      <div
        className="sg-glass sg-glass-lg"
        style={{
          padding: 14,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
        }}
      >
        <div>
          <div
            className="sg-photo-placeholder"
            data-label="Jess M.&#10;16 weeks earlier"
            style={{
              aspectRatio: "4/5",
              borderRadius: 14,
            }}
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
          <div
            className="sg-photo-placeholder"
            data-label="Jess M.&#10;today"
            style={{
              aspectRatio: "4/5",
              borderRadius: 14,
            }}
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

/* ============================================
   Narrative — three sections, ~500 words total
   ============================================ */
function Narrative() {
  return (
    <section
      style={{
        padding: "0 80px 64px",
        maxWidth: 920,
        margin: "0 auto",
      }}
    >
      <SectionHeader eyebrow="The story" title="How it went." />

      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <NarrativeSection
          heading="The starting point"
          body="Jess came to Rivera Strength Co. 14 months after the birth of her second child. She&apos;d tried two other trainers and left both feeling like her postpartum body was a problem to manage rather than an athlete to rebuild. Her goal wasn&apos;t weight loss. Her goal was to feel strong again—to pick up her son without thinking about her back, to sleep through the night, to stop negotiating with her own body every morning."
        />
        <NarrativeSection
          heading="The approach"
          body="The first four weeks were foundation work. No PR attempts, no intensity chasing. We tracked five metrics weekly: body composition, waist circumference, a core lift, sleep quality, and energy on a 1-to-10 scale. The rule was simple: the data told us what to do next. When the numbers said recover, we recovered. When they said push, we pushed. Jess didn&apos;t need another program telling her to work harder. She needed one that listened."
        />
        <NarrativeSection
          heading="The result"
          body="By week 8, Jess had doubled her deadlift from 95 to 195 pounds. By week 12, she hit her first strict pull-up. By week 16, she was lifting more than she had before her first pregnancy, with a 94% session consistency rate, a waist circumference five inches smaller, and sleep scores that had moved from a 5/10 to an 8/10. She didn&apos;t just return to strong. She passed herself."
        />
      </div>
    </section>
  );
}

function NarrativeSection({ heading, body }: { heading: string; body: string }) {
  return (
    <div>
      <h3
        style={{
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: "var(--sg-graphite)",
          margin: 0,
          marginBottom: 10,
        }}
      >
        {heading}
      </h3>
      <p
        style={{
          fontSize: 17,
          lineHeight: 1.65,
          color: "var(--sg-graphite-muted)",
          margin: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}

/* ============================================
   Pull quote — glass panel, oversized italic
   ============================================ */
function PullQuote() {
  return (
    <section style={{ padding: "0 80px 64px" }}>
      <div
        className="sg-glass sg-glass-lg"
        style={{
          padding: "56px 64px",
          maxWidth: 960,
          margin: "0 auto",
          position: "relative",
        }}
      >
        {/* Large decorative quote mark, upper-left */}
        <span
          aria-hidden
          style={{
            position: "absolute",
            top: 8,
            left: 16,
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 140,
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
            fontSize: 32,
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
          I finished this program stronger than I was before I got pregnant.
          That&apos;s what I needed someone to prove to me was possible.
        </p>
        <p
          style={{
            fontSize: 14,
            color: "var(--sg-graphite-muted)",
            margin: 0,
            letterSpacing: "0.01em",
          }}
        >
          <strong style={{ fontWeight: 700, color: "var(--sg-graphite)" }}>Jess M.</strong>
          {"  ·  "}Age 38 · 16-Week Return to Strong Client
        </p>
      </div>
    </section>
  );
}

/* ============================================
   CTA — graphite fill button + supporting line
   ============================================ */
function CTA() {
  return (
    <section style={{ padding: "0 80px 72px" }}>
      <div
        style={{
          maxWidth: 720,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "var(--sg-graphite)",
            margin: 0,
            marginBottom: 10,
          }}
        >
          Ready to build your own story?
        </h3>
        <p
          style={{
            fontSize: 16,
            color: "var(--sg-graphite-muted)",
            margin: 0,
            marginBottom: 28,
          }}
        >
          Return to Strong takes 8 new clients per cohort. The next one opens
          for applications later this month.
        </p>
        <a
          href="#"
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
          Book a consult with Coach Maya  →
        </a>
      </div>
    </section>
  );
}

/* ============================================
   Footer attribution — tiny graphite line
   ============================================ */
function Attribution() {
  return (
    <footer
      style={{
        padding: "20px 80px",
        borderTop: "1px solid oklch(100% 0 0 / 0.4)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontSize: 12,
          color: "var(--sg-graphite-subtle)",
          letterSpacing: "0.02em",
        }}
      >
        riverastrength.com/success/jess-m
      </span>
      <span
        style={{
          fontSize: 11,
          color: "oklch(55% 0.01 270 / 0.55)",
          letterSpacing: "0.04em",
        }}
      >
        Powered by SweatReceipts
      </span>
    </footer>
  );
}

/* ============================================
   Reusable section header — eyebrow + title
   ============================================ */
function SectionHeader({ eyebrow, title }: { eyebrow: string; title?: string }) {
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
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            color: "var(--sg-graphite)",
            margin: 0,
          }}
        >
          {title}
        </h2>
      )}
    </div>
  );
}
