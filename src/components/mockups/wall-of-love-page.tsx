import Image from "next/image";
import {
  butterChampagneTheme,
  type Client,
  type Coach,
} from "./fixtures";

/* ============================================
   WALL OF LOVE PAGE
   --------------------------------------------
   Full desktop web page (up to 1440px). Sits in
   an iframe on the coach's site at
   yourdomain.com/results. Butter/Champagne theme.
   Composition (per Lance's direction):
     1 featured hero tile (full width)
     2 featured pair tiles (slightly larger, 2-up)
     N roster tiles (3-up grid, rows of three)
   Each tile renders one of two variants:
     • Photo variant when the client has a photo
     • Text-only variant (gradient panel + hero
       stat) when they don't — a sibling design,
       not a fallback.
   ============================================ */

const SECTION_PAD_X = "clamp(20px, 5vw, 80px)";

export type WallClient = Client;

export default function WallOfLovePage({
  coach,
  clients,
}: {
  coach: Coach;
  /** Ordered list. [0] is featured hero; [1..2] are the featured pair;
      [3..] fill the roster grid. Pass whatever the coach has. */
  clients: WallClient[];
}) {
  const [featured, ...rest] = clients;
  const pair = rest.slice(0, 2);
  const roster = rest.slice(2);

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
      {featured && (
        <section style={{ padding: `0 ${SECTION_PAD_X} clamp(24px, 3vw, 32px)` }}>
          <FeaturedHero client={featured} />
        </section>
      )}
      {pair.length > 0 && (
        <section style={{ padding: `0 ${SECTION_PAD_X} clamp(24px, 3vw, 32px)` }}>
          <div className="sg-mp-featured-pair-grid">
            {pair.map((c) => (
              <FeaturedTile key={c.slug} client={c} />
            ))}
          </div>
        </section>
      )}
      {roster.length > 0 && (
        <section style={{ padding: `0 ${SECTION_PAD_X} clamp(32px, 4vw, 48px)` }}>
          <div className="sg-mp-roster-grid">
            {roster.map((c) => (
              <RosterTile key={c.slug} client={c} />
            ))}
          </div>
        </section>
      )}
      <CTA program="Return to Strong" coachName={coach.coachName} />
      <Attribution coach={coach} />
    </article>
  );
}

/* ============================================
   Hero — H1 only, no subhead. Clean + confident.
   ============================================ */
function Hero() {
  return (
    <section
      style={{
        padding: `clamp(48px, 7vw, 80px) ${SECTION_PAD_X} clamp(28px, 4vw, 40px)`,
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
          maxWidth: 880,
          marginInline: "auto",
        }}
      >
        Results, on the record.
      </h1>
    </section>
  );
}

/* ============================================
   StatsBar — portfolio credibility, not aggregate
   outcomes. Niche-agnostic: total transformations,
   years in practice, goal-met rate, format.
   ============================================ */
function StatsBar() {
  return (
    <section style={{ padding: `0 ${SECTION_PAD_X} clamp(28px, 4vw, 40px)` }}>
      <div
        className="sg-glass sg-glass-lg sg-mp-stats-grid"
        style={{ padding: "clamp(24px, 3.5vw, 32px) clamp(24px, 3.5vw, 40px)" }}
      >
        <Stat value="14" label="Transformations documented" />
        <Stat value="Since 2020" label="In coaching practice" borderLeft />
        <Stat value="100%" label="Goal-met rate" borderLeft />
        <Stat value="Hybrid" label="In-person + remote" borderLeft />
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
          fontSize: "clamp(24px, 2.8vw, 36px)",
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
   FeaturedHero — top tile, full-width.
   Two-column internal layout: photo/panel on one
   side, rich content on the other.
   ============================================ */
function FeaturedHero({ client }: { client: WallClient }) {
  return (
    <div
      className="sg-glass sg-glass-lg sg-mp-featured-hero-grid"
      style={{ padding: "clamp(16px, 1.8vw, 20px)", overflow: "hidden" }}
    >
      <VisualSlot client={client} aspectRatio="4/5" emphasis="hero" />
      <div
        style={{
          padding:
            "clamp(12px, 2vw, 24px) clamp(8px, 1vw, 16px) clamp(12px, 2vw, 24px) 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div>
          <p
            style={{
              fontSize: 10,
              fontWeight: 600,
              letterSpacing: "0.16em",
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
              fontSize: "clamp(26px, 3.6vw, 38px)",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.08,
              color: "var(--sg-graphite)",
              margin: 0,
              marginBottom: 6,
            }}
          >
            {client.name}
          </h3>
          <p
            style={{
              fontSize: "clamp(13px, 1.3vw, 15px)",
              color: "var(--sg-graphite-muted)",
              margin: 0,
            }}
          >
            {client.meta}
          </p>
        </div>

        <div>
          <p
            className="sg-tnum"
            style={{
              fontSize: "clamp(22px, 2.8vw, 30px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--sg-graphite)",
              margin: 0,
              marginBottom: 6,
            }}
          >
            {client.headline}
          </p>
          {client.secondary && (
            <p
              className="sg-tnum"
              style={{
                fontSize: "clamp(13px, 1.3vw, 15px)",
                color: "var(--sg-graphite-muted)",
                margin: 0,
                letterSpacing: "0.01em",
              }}
            >
              {client.secondary}
            </p>
          )}
        </div>

        {client.quote && (
          <p
            style={{
              fontSize: "clamp(16px, 1.8vw, 19px)",
              fontStyle: "italic",
              lineHeight: 1.4,
              color: "var(--sg-graphite)",
              margin: 0,
              paddingLeft: 16,
              borderLeft: "2px solid var(--sg-accent)",
            }}
          >
            &ldquo;{client.quote}&rdquo;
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
          Read {client.name.split(" ")[0]}&apos;s full story →
        </span>
      </div>
    </div>
  );
}

/* ============================================
   FeaturedTile — one of the 2-up pair below the
   hero. Slightly larger than roster tiles, with
   more content visible (quote if present).
   ============================================ */
function FeaturedTile({ client }: { client: WallClient }) {
  return (
    <div
      className="sg-glass sg-glass-lg sg-mp-featured-tile-inner"
      style={{ padding: 14, overflow: "hidden" }}
    >
      <VisualSlot client={client} aspectRatio="4/5" emphasis="featured" />
      <div
        style={{
          padding: "8px 10px 10px 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <div>
          <h4
            style={{
              fontSize: "clamp(20px, 2.4vw, 24px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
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
              fontSize: "clamp(16px, 1.8vw, 19px)",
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

        {client.quote && (
          <p
            style={{
              fontSize: 14,
              fontStyle: "italic",
              lineHeight: 1.35,
              color: "var(--sg-graphite)",
              margin: 0,
              paddingLeft: 12,
              borderLeft: "2px solid var(--sg-accent)",
            }}
          >
            &ldquo;{client.quote}&rdquo;
          </p>
        )}
      </div>
    </div>
  );
}

/* ============================================
   RosterTile — compact 3-up tile. Photo or
   gradient-with-stat on top, name + meta +
   (conditional) hero stat below.
   ============================================ */
function RosterTile({ client }: { client: WallClient }) {
  return (
    <div
      className="sg-glass sg-glass-lg"
      style={{
        padding: 14,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        overflow: "hidden",
        transition: "transform 120ms ease",
      }}
    >
      <VisualSlot client={client} aspectRatio="1/1" emphasis="compact" />
      <div
        style={{
          padding: "0 6px 8px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div>
          <h4
            style={{
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "var(--sg-graphite)",
              margin: 0,
              marginBottom: 3,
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
        {/* With photo: the stat goes here (under name). Without photo:
            the stat already lives in the gradient panel above, so we
            only show the secondary line to avoid repeating the number. */}
        {client.photo ? (
          <div>
            <p
              className="sg-tnum"
              style={{
                fontSize: 16,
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
        ) : (
          client.secondary && (
            <p
              style={{
                fontSize: 12,
                color: "var(--sg-graphite-muted)",
                margin: 0,
              }}
            >
              {client.secondary}
            </p>
          )
        )}
      </div>
    </div>
  );
}

/* ============================================
   VisualSlot — photo-or-gradient region at the
   top of every tile. Photo variant renders a
   real image; text-only variant renders a
   gradient panel with the hero stat as focal
   point, sized by the tile's emphasis level.
   ============================================ */
function VisualSlot({
  client,
  aspectRatio,
  emphasis,
}: {
  client: WallClient;
  aspectRatio: "1/1" | "4/5";
  emphasis: "hero" | "featured" | "compact";
}) {
  const radius = emphasis === "hero" ? 14 : 12;

  if (client.photo) {
    return (
      <div
        style={{
          position: "relative",
          aspectRatio,
          borderRadius: radius,
          overflow: "hidden",
          background: "oklch(88% 0.005 240)",
        }}
      >
        <Image
          src={client.photo}
          alt={client.name}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 520px"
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

  // Text-only variant: gradient wash + hero stat as focal point.
  const statFontSize =
    emphasis === "hero"
      ? "clamp(32px, 4.5vw, 56px)"
      : emphasis === "featured"
        ? "clamp(24px, 3vw, 34px)"
        : "clamp(22px, 2.8vw, 28px)";

  return (
    <div
      style={{
        position: "relative",
        aspectRatio,
        borderRadius: radius,
        overflow: "hidden",
        background:
          "linear-gradient(135deg, var(--sg-gradient-start) 0%, var(--sg-gradient-end) 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: emphasis === "compact" ? 20 : "clamp(18px, 2.5vw, 32px)",
      }}
    >
      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "var(--sg-accent)",
          marginBottom: 10,
          opacity: 0.85,
        }}
      >
        Result
      </span>
      <p
        className="sg-tnum"
        style={{
          fontSize: statFontSize,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1.02,
          color: "var(--sg-graphite)",
          margin: 0,
        }}
      >
        {client.headline}
      </p>
      {client.secondary && emphasis !== "compact" && (
        <p
          style={{
            fontSize: "clamp(12px, 1.2vw, 14px)",
            color: "var(--sg-graphite-muted)",
            margin: 0,
            marginTop: 8,
          }}
        >
          {client.secondary}
        </p>
      )}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: radius,
          boxShadow:
            "inset 0 0 0 1px oklch(100% 0 0 / 0.5), inset 0 1px 2px oklch(0% 0 0 / 0.03)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

function CTA({ program, coachName }: { program: string; coachName: string }) {
  return (
    <section
      style={{
        padding: `clamp(24px, 4vw, 36px) ${SECTION_PAD_X} clamp(56px, 8vw, 80px)`,
      }}
    >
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
