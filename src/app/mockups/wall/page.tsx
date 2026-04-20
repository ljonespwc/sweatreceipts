import Link from "next/link";

/* ============================================
   WALL OF LOVE — Butter/Champagne variant
   --------------------------------------------
   Full desktop web page. Sits in an iframe on
   the coach's site (yourdomain.com/results).
   Matches the Case Study page's palette so that
   the two hosted assets feel like a family on
   the same coach's domain.
   ============================================ */

const ACCENT = "oklch(60% 0.14 80)"; // rich gold — Butter/Champagne theme accent
const GRADIENT_START = "oklch(97% 0.025 95)";
const GRADIENT_END = "oklch(93% 0.03 75)";

/* ============================================
   CLIENT ROSTER
   Seven visible of the fourteen total. Jess M.
   is featured; the other six fill the grid.
   ============================================ */
type Client = {
  name: string;
  meta: string;
  headline: string;
  secondary?: string;
  quote?: string;
  slug: string;
};

const JESS: Client = {
  name: "Jess M.",
  meta: "Age 38 · Return to Strong · 16 weeks",
  headline: "Deadlift 95 → 205 lb",
  secondary: "−19 lb · Body fat 31% → 23%",
  quote: "My body came with me.",
  slug: "jess-m",
};

const ROSTER: Client[] = [
  {
    name: "Priya S.",
    meta: "Age 42 · Perimenopause Strength · 20 weeks",
    headline: "Deadlift +135 lb",
    secondary: "First rep over bodyweight.",
    slug: "priya-s",
  },
  {
    name: "Kenji T.",
    meta: "Age 29 · Recomp + Pull-up Project · 14 weeks",
    headline: "0 → 6 pull-ups",
    secondary: "−27 lb body weight.",
    slug: "kenji-t",
  },
  {
    name: "Allison R.",
    meta: "Age 35 · Post-ACL Return · 18 weeks",
    headline: "Full squat symmetry",
    secondary: "Both sides equal under load.",
    slug: "allison-r",
  },
  {
    name: "Dana L.",
    meta: "Age 45 · Recomp + Habits · 24 weeks",
    headline: "−4% body fat",
    secondary: "+3 lb of lean mass.",
    slug: "dana-l",
  },
  {
    name: "Rosa M.",
    meta: "Age 50 · Bone Density Protocol · 16 weeks",
    headline: "Back squat +80 lb",
    secondary: "DEXA score moved up.",
    slug: "rosa-m",
  },
  {
    name: "Theo B.",
    meta: "Age 31 · New-dad Strength Reset · 12 weeks",
    headline: "Deadlift 315 lb",
    secondary: "−15 lb, back to pre-kid strength.",
    slug: "theo-b",
  },
];

/* Two pull quotes woven through the grid. Client names shown underneath. */
const SMALL_QUOTE = {
  body: "I stopped flinching at the word \u201Cheavy.\u201D",
  client: "Priya S.",
  meta: "Perimenopause Strength · 20 weeks",
};
const BIG_QUOTE = {
  body: "I felt like myself again. Just stronger.",
  client: "Theo B.",
  meta: "New-dad Strength Reset · 12 weeks",
};

export default function WallMockupPage() {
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
          Asset 4 of 4 · Wall of Love · Butter/Champagne · 1440px desktop
        </span>
      </div>

      <span className="sg-mockup-chrome" style={{ alignSelf: "flex-start", maxWidth: 1440, width: "100%" }}>
        Shown embedded at yourdomain.com/results on a simulated coach website.
      </span>

      <CoachSiteChrome>
        <Wall />
      </CoachSiteChrome>
    </main>
  );
}

/* ============================================
   Simulated host page — coach's own site chrome
   ============================================ */
function CoachSiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 1440,
        background: "oklch(97% 0.003 260)",
        border: "1px solid oklch(88% 0.005 260)",
        borderRadius: 8,
        overflow: "hidden",
        fontFamily: "var(--font-geist), system-ui, sans-serif",
        color: "oklch(22% 0.01 260)",
      }}
    >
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

      <div>{children}</div>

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
   THE WALL (iframe content)
   ============================================ */
function Wall() {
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
      <Hero />
      <StatsBar />
      <Filters />
      <FeaturedRow />
      <GridRow clients={ROSTER.slice(0, 3)} />
      <FullWidthQuote />
      <GridRow clients={ROSTER.slice(3, 6)} />
      <CTA />
      <Attribution />
    </article>
  );
}

/* ============================================
   Hero — eyebrow, headline, subhead (no image)
   ============================================ */
function Hero() {
  return (
    <section style={{ padding: "80px 80px 48px", textAlign: "center" }}>
      <p
        style={{
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "var(--sg-accent)",
          margin: 0,
          marginBottom: 20,
        }}
      >
        Client Results
      </p>
      <h1
        style={{
          fontSize: 64,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          color: "var(--sg-graphite)",
          margin: 0,
          marginBottom: 20,
          maxWidth: 880,
          marginInline: "auto",
        }}
      >
        Results, on the record.
      </h1>
      <p
        style={{
          fontSize: 20,
          lineHeight: 1.5,
          color: "var(--sg-graphite-muted)",
          margin: 0,
          maxWidth: 640,
          marginInline: "auto",
        }}
      >
        Fourteen clients over three years. Their numbers, photos, and
        words. All real, all theirs.
      </p>
    </section>
  );
}

/* ============================================
   Aggregate stats bar — 4 facts across, glass
   ============================================ */
function StatsBar() {
  return (
    <section style={{ padding: "0 80px 40px" }}>
      <div
        className="sg-glass sg-glass-lg"
        style={{
          padding: "32px 40px",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
        }}
      >
        <Stat value="14" label="Clients" />
        <Stat value="+89 lb" label="Avg strength gain" borderLeft />
        <Stat value="91%" label="Avg consistency" borderLeft />
        <Stat value="16 wks" label="Avg program length" borderLeft />
      </div>
    </section>
  );
}

function Stat({
  value,
  label,
  borderLeft = false,
}: {
  value: string;
  label: string;
  borderLeft?: boolean;
}) {
  return (
    <div
      style={{
        paddingLeft: borderLeft ? 32 : 0,
        borderLeft: borderLeft ? "1px solid oklch(85% 0.015 85)" : "none",
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      <span
        className="sg-tnum"
        style={{
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          color: "var(--sg-graphite)",
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontSize: 12,
          color: "var(--sg-graphite-subtle)",
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* ============================================
   Filter pills — non-functional mockup, visual only
   ============================================ */
function Filters() {
  const filters = [
    { label: "All 14", active: true },
    { label: "Strength", active: false },
    { label: "Fat loss", active: false },
    { label: "Postpartum", active: false },
    { label: "Injury return", active: false },
    { label: "Masters (40+)", active: false },
  ];

  return (
    <section style={{ padding: "0 80px 40px" }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {filters.map((f) => (
          <span
            key={f.label}
            style={{
              fontSize: 13,
              fontWeight: 500,
              letterSpacing: "-0.005em",
              padding: "8px 16px",
              borderRadius: 999,
              background: f.active
                ? "var(--sg-accent)"
                : "oklch(100% 0 0 / 0.45)",
              color: f.active ? "white" : "var(--sg-graphite)",
              border: f.active
                ? "1px solid transparent"
                : "1px solid oklch(85% 0.015 85)",
            }}
          >
            {f.label}
          </span>
        ))}
      </div>
    </section>
  );
}

/* ============================================
   Featured row — Jess card (2 cols) + small quote (1 col)
   ============================================ */
function FeaturedRow() {
  return (
    <section style={{ padding: "0 80px 28px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 28,
        }}
      >
        <FeaturedCard />
        <SmallQuote />
      </div>
    </section>
  );
}

function FeaturedCard() {
  return (
    <a
      href="#"
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
      }}
    >
      <div
        className="sg-glass sg-glass-lg"
        style={{
          padding: 16,
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: 20,
          overflow: "hidden",
        }}
      >
        <div
          className="sg-photo-placeholder"
          data-label="Jess M.&#10;post-program action shot"
          style={{
            aspectRatio: "4/5",
            borderRadius: 14,
          }}
        />
        <div
          style={{
            padding: "8px 12px 8px 0",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <div>
            <p
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--sg-accent)",
                margin: 0,
                marginBottom: 8,
              }}
            >
              Featured story
            </p>
            <h3
              style={{
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
                color: "var(--sg-graphite)",
                margin: 0,
                marginBottom: 6,
              }}
            >
              {JESS.name}
            </h3>
            <p
              style={{
                fontSize: 13,
                color: "var(--sg-graphite-muted)",
                margin: 0,
              }}
            >
              {JESS.meta}
            </p>
          </div>

          <div>
            <p
              className="sg-tnum"
              style={{
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--sg-graphite)",
                margin: 0,
                marginBottom: 4,
              }}
            >
              {JESS.headline}
            </p>
            <p
              className="sg-tnum"
              style={{
                fontSize: 13,
                color: "var(--sg-graphite-muted)",
                margin: 0,
                letterSpacing: "0.01em",
              }}
            >
              {JESS.secondary}
            </p>
          </div>

          {JESS.quote && (
            <p
              style={{
                fontSize: 16,
                fontStyle: "italic",
                lineHeight: 1.35,
                color: "var(--sg-graphite)",
                margin: 0,
                paddingLeft: 14,
                borderLeft: "2px solid var(--sg-accent)",
              }}
            >
              &ldquo;{JESS.quote}&rdquo;
            </p>
          )}

          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: "var(--sg-accent)",
              marginTop: "auto",
            }}
          >
            Read Jess&apos;s full story →
          </span>
        </div>
      </div>
    </a>
  );
}

function SmallQuote() {
  return (
    <div
      className="sg-glass sg-glass-lg"
      style={{
        padding: "36px 32px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 20,
        position: "relative",
      }}
    >
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: -8,
          left: 16,
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: 110,
          lineHeight: 0.75,
          color: "var(--sg-accent)",
          opacity: 0.22,
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        &ldquo;
      </span>
      <p
        style={{
          fontSize: 22,
          fontWeight: 500,
          fontStyle: "italic",
          lineHeight: 1.3,
          letterSpacing: "-0.015em",
          color: "var(--sg-graphite)",
          margin: 0,
          position: "relative",
          zIndex: 1,
        }}
      >
        {SMALL_QUOTE.body}
      </p>
      <div style={{ position: "relative", zIndex: 1 }}>
        <p
          style={{
            fontSize: 14,
            fontWeight: 700,
            color: "var(--sg-graphite)",
            margin: 0,
          }}
        >
          {SMALL_QUOTE.client}
        </p>
        <p
          style={{
            fontSize: 12,
            color: "var(--sg-graphite-subtle)",
            margin: 0,
            marginTop: 2,
          }}
        >
          {SMALL_QUOTE.meta}
        </p>
      </div>
    </div>
  );
}

/* ============================================
   Grid row — 3 client cards
   ============================================ */
function GridRow({ clients }: { clients: Client[] }) {
  return (
    <section style={{ padding: "0 80px 28px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 28,
        }}
      >
        {clients.map((c) => (
          <ClientCard key={c.slug} client={c} />
        ))}
      </div>
    </section>
  );
}

function ClientCard({ client }: { client: Client }) {
  return (
    <a
      href="#"
      style={{
        textDecoration: "none",
        color: "inherit",
        display: "block",
      }}
    >
      <div
        className="sg-glass sg-glass-lg"
        style={{
          padding: 14,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          overflow: "hidden",
          transition: "transform 120ms ease",
        }}
      >
        <div
          className="sg-photo-placeholder"
          data-label={`${client.name}\npost-program shot`}
          style={{
            aspectRatio: "1/1",
            borderRadius: 12,
          }}
        />
        <div style={{ padding: "0 8px 10px", display: "flex", flexDirection: "column", gap: 8 }}>
          <div>
            <h4
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--sg-graphite)",
                margin: 0,
                marginBottom: 4,
              }}
            >
              {client.name}
            </h4>
            <p
              style={{
                fontSize: 12,
                color: "var(--sg-graphite-subtle)",
                margin: 0,
                letterSpacing: "0.01em",
              }}
            >
              {client.meta}
            </p>
          </div>
          <div>
            <p
              className="sg-tnum"
              style={{
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "-0.015em",
                color: "var(--sg-graphite)",
                margin: 0,
                marginBottom: 2,
              }}
            >
              {client.headline}
            </p>
            {client.secondary && (
              <p
                style={{
                  fontSize: 12,
                  color: "var(--sg-graphite-muted)",
                  margin: 0,
                }}
              >
                {client.secondary}
              </p>
            )}
          </div>
        </div>
      </div>
    </a>
  );
}

/* ============================================
   Full-width pull quote — breaks the grid rhythm
   ============================================ */
function FullWidthQuote() {
  return (
    <section style={{ padding: "40px 80px 48px" }}>
      <div
        style={{
          maxWidth: 1040,
          margin: "0 auto",
          position: "relative",
          textAlign: "center",
          padding: "0 40px",
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            top: -20,
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 140,
            lineHeight: 0.6,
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
            fontSize: 42,
            fontWeight: 500,
            fontStyle: "italic",
            lineHeight: 1.18,
            letterSpacing: "-0.02em",
            color: "var(--sg-graphite)",
            margin: 0,
            marginBottom: 20,
            position: "relative",
          }}
        >
          {BIG_QUOTE.body}
        </p>
        <div>
          <p
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: "var(--sg-graphite)",
              margin: 0,
              letterSpacing: "-0.005em",
            }}
          >
            {BIG_QUOTE.client}
          </p>
          <p
            style={{
              fontSize: 13,
              color: "var(--sg-graphite-subtle)",
              margin: 0,
              marginTop: 2,
            }}
          >
            {BIG_QUOTE.meta}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   CTA — mirrors the Case Study pattern
   ============================================ */
function CTA() {
  return (
    <section style={{ padding: "36px 80px 80px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
        <h3
          style={{
            fontSize: 32,
            fontWeight: 700,
            letterSpacing: "-0.025em",
            color: "var(--sg-graphite)",
            margin: 0,
            marginBottom: 10,
          }}
        >
          Want your own receipts?
        </h3>
        <p
          style={{
            fontSize: 17,
            lineHeight: 1.5,
            color: "var(--sg-graphite-muted)",
            margin: 0,
            marginBottom: 28,
          }}
        >
          Return to Strong takes 8 new clients per cohort. Applications for
          the next cohort open later this month.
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
        riverastrength.com/results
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
