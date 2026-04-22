/* ============================================
   SAGE GLASS PALETTE
   --------------------------------------------
   Mode-aware typography + edge colors shared
   across the four asset mockups (Transformation
   Card, Quote Card, Case Study Page, Wall of
   Love). Each theme in those assets carries a
   `mode: "light" | "dark"` flag. Consumers pass
   that flag here to get the right palette.

   Light mode reuses the existing Sage Glass
   graphite tokens (defined in sage-glass.css)
   so behavior matches the original pastel-only
   system exactly.

   Dark mode flips outside-glass typography to
   near-white variants. Content inside the white
   glass panels (.sg-glass / .sg-glass-lg) always
   stays graphite regardless of mode — those
   panels are bright spotlights on the gradient.
   ============================================ */

export type SagePalette = {
  /** Primary copy (headlines, names, emphasis). */
  primary: string;
  /** Secondary copy (body paragraphs, subheads). */
  muted: string;
  /** Tertiary copy (labels, meta). */
  subtle: string;
  /** Quiet copy (attribution footer "Powered by"). */
  subtleSoft: string;
  /** 1px inset hairline at the asset's outer edge. */
  edgeInset: string;
};

export function sagePalette(mode: "light" | "dark"): SagePalette {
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
