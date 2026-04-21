"use client";

import { useState, type ComponentType } from "react";
import type { Coach } from "./mockups/fixtures";

/* ============================================
   CAROUSEL CARD PICKER
   --------------------------------------------
   Renders a portable card mockup (Transformation
   Card or Quote Card) at a down-scaled preview
   size, with a row of color swatches below that
   swap the theme. Used inside the landing-page
   carousel modal.
   ============================================ */

type ThemeShape = {
  slug: string;
  label: string;
  start: string;
  end: string;
};

// The mockup component is generic over its theme — we just need it to
// accept a `theme`, `coach`, and `client` prop. Constraining `theme` to
// a type that extends ThemeShape keeps TS happy across Transformation
// Card (accent) and Quote Card (quoteMark) theme variants.
type MockupProps<TTheme extends ThemeShape, TClient> = {
  theme: TTheme;
  coach: Coach;
  client: TClient;
};

// The card's native render size (Instagram Square). Both cards use this.
const NATIVE_SIZE = 1080;
// Target preview size in the modal. Desktop gets 520; mobile shrinks naturally
// via the outer container's `width: min(520px, 100%)`.
const PREVIEW_SIZE = 520;
const SCALE = PREVIEW_SIZE / NATIVE_SIZE;

export default function CarouselCardPicker<
  TTheme extends ThemeShape,
  TClient,
>({
  mockup: Mockup,
  themes,
  defaultSlug,
  coach,
  client,
  caption,
  labelSuffix,
}: {
  mockup: ComponentType<MockupProps<TTheme, TClient>>;
  themes: TTheme[];
  defaultSlug: string;
  coach: Coach;
  client: TClient;
  caption: string;
  /** Optional text appended to the active theme label line,
      e.g. "Demo photos" for the Transformation Card modal. */
  labelSuffix?: string;
}) {
  const [selectedSlug, setSelectedSlug] = useState(defaultSlug);
  const selected = themes.find((t) => t.slug === selectedSlug) ?? themes[0];

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Preview frame — scales the 1080px card down to PREVIEW_SIZE */}
      <div
        className="relative overflow-hidden rounded-2xl shadow-[0_24px_80px_oklch(30%_0.02_240/0.12)]"
        style={{
          width: `min(${PREVIEW_SIZE}px, 100%)`,
          aspectRatio: "1 / 1",
        }}
      >
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width: NATIVE_SIZE,
            height: NATIVE_SIZE,
            transform: `scale(${SCALE})`,
          }}
        >
          <Mockup theme={selected} coach={coach} client={client} />
        </div>
      </div>

      {/* Swatch row */}
      <div className="flex items-center gap-3">
        {themes.map((t) => {
          const isActive = t.slug === selectedSlug;
          return (
            <button
              key={t.slug}
              type="button"
              onClick={() => setSelectedSlug(t.slug)}
              aria-label={t.label}
              aria-pressed={isActive}
              className={`group relative flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-200 ${
                isActive ? "scale-110" : "hover:scale-105"
              }`}
            >
              <span
                className={`block h-8 w-8 rounded-full transition-all duration-200 ${
                  isActive
                    ? "ring-2 ring-offset-2 ring-text/30 ring-offset-bg"
                    : ""
                }`}
                style={{
                  background: `linear-gradient(135deg, ${t.start} 0%, ${t.end} 100%)`,
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Caption: theme label + dimensions */}
      <div className="text-center">
        <p className="font-display text-sm font-semibold text-text">
          {selected.label}
          {labelSuffix ? (
            <span className="text-text-muted font-normal"> · {labelSuffix}</span>
          ) : null}
        </p>
        <p className="mt-1 text-xs text-text-muted">{caption}</p>
      </div>
    </div>
  );
}
