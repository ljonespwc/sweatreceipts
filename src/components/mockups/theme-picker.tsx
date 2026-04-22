"use client";

import type { CardTheme } from "./transformation-card";

/* ============================================
   THEME PICKER
   --------------------------------------------
   Mockup-only widget that sits at the very bottom
   of a hosted asset (Wall of Love, Case Study)
   and lets a viewer cycle through the four
   gradient themes. Drives the --sg-gradient-start
   / end / accent CSS custom properties at the
   asset's outer container.
   Not part of real coach-site experience — brand
   theme would be fixed server-side in production.
   ============================================ */

export default function ThemePicker({
  themes,
  selectedSlug,
  onSelect,
  labelSuffix,
  sectionPaddingX,
}: {
  themes: CardTheme[];
  selectedSlug: string;
  onSelect: (slug: string) => void;
  /** Muted suffix after the active theme label, e.g. "Demo photo".
      Omit entirely when no photo disclosure is needed. */
  labelSuffix?: string;
  /** The consuming page's horizontal section padding, so the picker
      aligns with its other content blocks. */
  sectionPaddingX: string;
}) {
  const selected =
    themes.find((t) => t.slug === selectedSlug) ?? themes[0];

  return (
    <div
      style={{
        padding: `clamp(24px, 3vw, 36px) ${sectionPaddingX}`,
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
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, auto)",
          justifyContent: "center",
          alignItems: "center",
          gap: 12,
        }}
      >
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
        {labelSuffix ? (
          <span
            style={{
              fontWeight: 400,
              color: "var(--sg-graphite-subtle)",
            }}
          >
            {` · ${labelSuffix}`}
          </span>
        ) : null}
      </span>
    </div>
  );
}
