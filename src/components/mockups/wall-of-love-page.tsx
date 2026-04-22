"use client";

import Image from "next/image";
import { useState } from "react";
import { cardThemes, type CardTheme } from "./transformation-card";
import { type Client, type Coach } from "./fixtures";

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
   Visual slot: real photo when client.photo is
   set; gray placeholder otherwise. Every tile's
   text block carries name · meta · headline ·
   secondary, so the placeholder and the text
   never repeat a piece of information.
   ============================================ */

const SECTION_PAD_X = "clamp(20px, 5vw, 80px)";

export type WallClient = Client;

const DEFAULT_THEME_SLUG = "sage"; // Sage → Mist by default.

export default function WallOfLovePage({
  coach,
  clients,
}: {
  coach: Coach;
  /** Ordered list. [0] is featured hero; [1..2] are the featured pair;
      [3..] fill the roster grid. Pass whatever the coach has. */
  clients: WallClient[];
}) {
  const [themeSlug, setThemeSlug] = useState(DEFAULT_THEME_SLUG);
  const theme =
    cardThemes.find((t) => t.slug === themeSlug) ?? cardThemes[0];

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
          ["--sg-gradient-start" as string]: theme.start,
          ["--sg-gradient-end" as string]: theme.end,
          ["--sg-accent" as string]: theme.accent,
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
      <ThemePicker
        themes={cardThemes}
        selectedSlug={themeSlug}
        onSelect={setThemeSlug}
      />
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
   Two-column internal layout: photo on one side,
   rich editorial content on the other. Uses the
   client's supporting metrics strip + full quote
   to earn its space when both are present.
   ============================================ */
function FeaturedHero({ client }: { client: WallClient }) {
  const quote = client.fullQuote ?? client.quote;

  return (
    <div
      className="sg-glass sg-glass-lg sg-mp-featured-hero-grid"
      style={{ padding: "clamp(16px, 1.8vw, 20px)", overflow: "hidden" }}
    >
      <VisualSlot client={client} aspectRatio="4/5" radius={14} />
      <div
        style={{
          padding:
            "clamp(12px, 2vw, 24px) clamp(8px, 1vw, 16px) clamp(12px, 2vw, 24px) 0",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 18,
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

        <p
          className="sg-tnum"
          style={{
            fontSize: "clamp(24px, 3vw, 34px)",
            fontWeight: 700,
            letterSpacing: "-0.025em",
            lineHeight: 1.05,
            color: "var(--sg-graphite)",
            margin: 0,
          }}
        >
          {client.headline}
        </p>

        {client.supportingMetrics && client.supportingMetrics.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${client.supportingMetrics.length}, minmax(0, 1fr))`,
              borderTop: "1px solid oklch(85% 0.015 85)",
              borderBottom: "1px solid oklch(85% 0.015 85)",
              padding: "14px 0",
              gap: 12,
            }}
          >
            {client.supportingMetrics.map((m, i) => (
              <div
                key={m.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  borderLeft:
                    i > 0 ? "1px solid oklch(85% 0.015 85)" : "none",
                  paddingLeft: i > 0 ? 16 : 0,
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
                  {m.label}
                </span>
                <span
                  className="sg-tnum"
                  style={{
                    fontSize: "clamp(15px, 1.6vw, 18px)",
                    fontWeight: 700,
                    letterSpacing: "-0.015em",
                    color: "var(--sg-graphite)",
                  }}
                >
                  {m.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {quote && (
          <p
            style={{
              fontSize: "clamp(15px, 1.5vw, 18px)",
              fontStyle: "italic",
              lineHeight: 1.45,
              color: "var(--sg-graphite)",
              margin: 0,
              paddingLeft: 16,
              borderLeft: "2px solid var(--sg-accent)",
            }}
          >
            &ldquo;{quote}&rdquo;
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
   quote visible when the client has one.
   ============================================ */
function FeaturedTile({ client }: { client: WallClient }) {
  return (
    <div
      className="sg-glass sg-glass-lg sg-mp-featured-tile-inner"
      style={{ padding: 14, overflow: "hidden" }}
    >
      <VisualSlot client={client} aspectRatio="4/5" radius={12} />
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
   placeholder on top, name + meta + headline +
   secondary below. Stat only appears once.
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
      <VisualSlot client={client} aspectRatio="1/1" radius={12} />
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
      </div>
    </div>
  );
}

/* ============================================
   VisualSlot — photo-or-placeholder region at
   the top of every tile. Renders the real image
   when client.photo is set; otherwise falls back
   to the sg-photo-placeholder gray block (same
   block used by the Case Study and Transformation
   Card mockups for unfilled photo slots).
   The stat never lives here — it goes in the
   text block below so no info is repeated.
   ============================================ */
function VisualSlot({
  client,
  aspectRatio,
  radius,
}: {
  client: WallClient;
  aspectRatio: "1/1" | "4/5";
  radius: number;
}) {
  if (!client.photo) {
    return (
      <div
        className="sg-photo-placeholder"
        data-label={`${client.name}\npost-program shot`}
        style={{
          aspectRatio,
          borderRadius: radius,
          width: "100%",
        }}
      />
    );
  }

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
          Ready to start your transformation?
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

/* ============================================
   ThemePicker — mockup-only widget at the very
   bottom that lets Lance (or a demo viewer) try
   the Wall in each of the four gradient themes
   from the Transformation + Quote Card family.
   Drives the --sg-gradient-start / end / accent
   CSS custom properties at the article root.
   Not intended for real coach sites — the coach's
   brand theme would be fixed server-side.
   ============================================ */
function ThemePicker({
  themes,
  selectedSlug,
  onSelect,
}: {
  themes: CardTheme[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
}) {
  const selected =
    themes.find((t) => t.slug === selectedSlug) ?? themes[0];
  return (
    <div
      style={{
        padding: `clamp(24px, 3vw, 36px) ${SECTION_PAD_X}`,
        borderTop: "1px dashed oklch(100% 0 0 / 0.5)",
        background: "oklch(100% 0 0 / 0.35)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <span
        style={{
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "var(--sg-graphite-subtle)",
        }}
      >
        Theme preview
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {themes.map((t) => {
          const isActive = t.slug === selectedSlug;
          return (
            <button
              key={t.slug}
              type="button"
              onClick={() => onSelect(t.slug)}
              aria-label={t.label}
              aria-pressed={isActive}
              style={{
                width: 36,
                height: 36,
                padding: 0,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                WebkitTapHighlightColor: "transparent",
                transform: isActive ? "scale(1.12)" : undefined,
                transition: "transform 180ms ease",
              }}
            >
              <span
                aria-hidden
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${t.start} 0%, ${t.end} 100%)`,
                  boxShadow: isActive
                    ? "0 0 0 2px oklch(100% 0 0), 0 0 0 3px var(--sg-graphite) "
                    : "inset 0 0 0 1px oklch(0% 0 0 / 0.08)",
                  transition: "box-shadow 180ms ease",
                }}
              />
            </button>
          );
        })}
      </div>
      <span
        style={{
          fontSize: 12,
          fontWeight: 600,
          color: "var(--sg-graphite)",
          letterSpacing: "-0.005em",
        }}
      >
        {selected.label}
        <span
          style={{
            fontWeight: 400,
            color: "var(--sg-graphite-subtle)",
          }}
        >
          {" · Demo photo"}
        </span>
      </span>
    </div>
  );
}
