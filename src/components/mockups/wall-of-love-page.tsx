import {
  butterChampagneTheme,
  type Client,
  type Coach,
  type PullQuote as PullQuoteType,
} from "./fixtures";

/* ============================================
   WALL OF LOVE PAGE
   --------------------------------------------
   Full desktop web page (up to 1440px). Sits in
   an iframe on the coach's site at
   yourdomain.com/results. Butter/Champagne theme
   — matches the Case Study Page so the two
   hosted assets feel like a family. Responsive
   from desktop down through tablet to phone.
   ============================================ */

const SECTION_PAD_X = "clamp(20px, 5vw, 80px)";

export type WallFeaturedClient = {
  name: string;
  meta: string;
  wallHeadline: string;
  wallSecondary: string;
  wallQuote: string;
  slug: string;
};

export default function WallOfLovePage({
  coach,
  featured,
  roster,
  smallQuote,
  bigQuote,
}: {
  coach: Coach;
  featured: WallFeaturedClient;
  roster: Client[];
  smallQuote: PullQuoteType;
  bigQuote: PullQuoteType;
}) {
  return (
    <article
      className="sg-gradient sg-body"
      style={
        {
          width: "100%",
          padding: 0,
          position: "relative",
          ["--sg-gradient-start" as string]: butterChampagneTheme.gradientStart,
          ["--sg-gradient-end" as string]: butterChampagneTheme.gradientEnd,
          ["--sg-accent" as string]: butterChampagneTheme.accent,
        } as React.CSSProperties
      }
    >
      <Hero />
      <StatsBar />
      <Filters />
      <FeaturedRow featured={featured} smallQuote={smallQuote} />
      <GridRow clients={roster.slice(0, 3)} />
      <FullWidthQuote quote={bigQuote} />
      <GridRow clients={roster.slice(3, 6)} />
      <CTA program="Return to Strong" coachName={coach.coachName} />
      <Attribution coach={coach} />
    </article>
  );
}

function Hero() {
  return (
    <section
      style={{
        padding: `clamp(48px, 7vw, 80px) ${SECTION_PAD_X} clamp(36px, 5vw, 48px)`,
        textAlign: "center",
      }}
    >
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
          fontSize: "clamp(34px, 5.2vw, 64px)",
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
          fontSize: "clamp(15px, 1.8vw, 20px)",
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

function StatsBar() {
  return (
    <section style={{ padding: `0 ${SECTION_PAD_X} clamp(28px, 4vw, 40px)` }}>
      <div
        className="sg-glass sg-glass-lg sg-mp-stats-grid"
        style={{ padding: "clamp(24px, 3.5vw, 32px) clamp(24px, 3.5vw, 40px)" }}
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
          fontSize: "clamp(28px, 3.2vw, 40px)",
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
    <section style={{ padding: `0 ${SECTION_PAD_X} clamp(28px, 4vw, 40px)` }}>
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

function FeaturedRow({
  featured,
  smallQuote,
}: {
  featured: WallFeaturedClient;
  smallQuote: PullQuoteType;
}) {
  return (
    <section style={{ padding: `0 ${SECTION_PAD_X} 28px` }}>
      <div className="sg-mp-featured-grid">
        <FeaturedCard featured={featured} />
        <SmallQuote quote={smallQuote} />
      </div>
    </section>
  );
}

function FeaturedCard({ featured }: { featured: WallFeaturedClient }) {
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
        className="sg-glass sg-glass-lg sg-mp-featured-card-grid"
        style={{ padding: 16, overflow: "hidden" }}
      >
        <div
          className="sg-photo-placeholder"
          data-label={`${featured.name}\npost-program action shot`}
          style={{ aspectRatio: "4/5", borderRadius: 14 }}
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
                fontSize: "clamp(22px, 2.8vw, 30px)",
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
                color: "var(--sg-graphite)",
                margin: 0,
                marginBottom: 6,
              }}
            >
              {featured.name}
            </h3>
            <p
              style={{
                fontSize: 13,
                color: "var(--sg-graphite-muted)",
                margin: 0,
              }}
            >
              {featured.meta}
            </p>
          </div>

          <div>
            <p
              className="sg-tnum"
              style={{
                fontSize: "clamp(18px, 2vw, 22px)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: "var(--sg-graphite)",
                margin: 0,
                marginBottom: 4,
              }}
            >
              {featured.wallHeadline}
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
              {featured.wallSecondary}
            </p>
          </div>

          {featured.wallQuote && (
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
              &ldquo;{featured.wallQuote}&rdquo;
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
            Read {featured.name.split(" ")[0]}&apos;s full story →
          </span>
        </div>
      </div>
    </a>
  );
}

function SmallQuote({ quote }: { quote: PullQuoteType }) {
  return (
    <div
      className="sg-glass sg-glass-lg"
      style={{
        padding: "clamp(28px, 4vw, 36px) clamp(24px, 3vw, 32px)",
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
          fontSize: "clamp(70px, 8vw, 110px)",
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
          fontSize: "clamp(18px, 2vw, 22px)",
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
        {quote.body}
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
          {quote.client}
        </p>
        <p
          style={{
            fontSize: 12,
            color: "var(--sg-graphite-subtle)",
            margin: 0,
            marginTop: 2,
          }}
        >
          {quote.meta}
        </p>
      </div>
    </div>
  );
}

function GridRow({ clients }: { clients: Client[] }) {
  return (
    <section style={{ padding: `0 ${SECTION_PAD_X} 28px` }}>
      <div className="sg-mp-roster-grid">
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
          style={{ aspectRatio: "1/1", borderRadius: 12 }}
        />
        <div
          style={{
            padding: "0 8px 10px",
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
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

function FullWidthQuote({ quote }: { quote: PullQuoteType }) {
  return (
    <section style={{ padding: `clamp(32px, 4vw, 40px) ${SECTION_PAD_X} clamp(36px, 5vw, 48px)` }}>
      <div
        style={{
          maxWidth: 1040,
          margin: "0 auto",
          position: "relative",
          textAlign: "center",
          padding: "0 clamp(16px, 3vw, 40px)",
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
            fontSize: "clamp(80px, 10vw, 140px)",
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
            fontSize: "clamp(24px, 3.5vw, 42px)",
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
          {quote.body}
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
            {quote.client}
          </p>
          <p
            style={{
              fontSize: 13,
              color: "var(--sg-graphite-subtle)",
              margin: 0,
              marginTop: 2,
            }}
          >
            {quote.meta}
          </p>
        </div>
      </div>
    </section>
  );
}

function CTA({ program, coachName }: { program: string; coachName: string }) {
  return (
    <section style={{ padding: `36px ${SECTION_PAD_X} clamp(56px, 8vw, 80px)` }}>
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
        <h3
          style={{
            fontSize: "clamp(24px, 3vw, 32px)",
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
            fontSize: "clamp(14px, 1.5vw, 17px)",
            lineHeight: 1.5,
            color: "var(--sg-graphite-muted)",
            margin: 0,
            marginBottom: 28,
          }}
        >
          {program} takes 8 new clients per cohort. Applications for the next
          cohort open later this month.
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
          Book a consult with {coachName}  →
        </a>
      </div>
    </section>
  );
}

function Attribution({ coach }: { coach: Coach }) {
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
          color: "var(--sg-graphite-subtle)",
          letterSpacing: "0.02em",
        }}
      >
        {coach.domain}/results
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
