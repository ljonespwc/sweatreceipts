type BadgeColor = "coral" | "teal" | "amber" | "violet" | "sage" | "blue";

const badgeColors: Record<BadgeColor, string> = {
  coral: "bg-[oklch(62%_0.2_25/0.2)] text-[oklch(62%_0.2_25)]",
  teal: "bg-[oklch(62%_0.12_180/0.2)] text-[oklch(62%_0.12_180)]",
  amber: "bg-[oklch(72%_0.15_75/0.2)] text-[oklch(72%_0.15_75)]",
  violet: "bg-[oklch(55%_0.18_290/0.2)] text-[oklch(55%_0.18_290)]",
  sage: "bg-[oklch(60%_0.1_145/0.2)] text-[oklch(60%_0.1_145)]",
  blue: "bg-[oklch(62%_0.15_230/0.2)] text-[oklch(62%_0.15_230)]",
};

const darkBadgeColors: Record<BadgeColor, string> = {
  coral: "bg-[oklch(62%_0.2_25/0.25)] text-[oklch(72%_0.15_25)]",
  teal: "bg-[oklch(62%_0.12_180/0.25)] text-[oklch(72%_0.08_180)]",
  amber: "bg-[oklch(72%_0.15_75/0.25)] text-[oklch(80%_0.1_75)]",
  violet: "bg-[oklch(55%_0.18_290/0.25)] text-[oklch(72%_0.12_290)]",
  sage: "bg-[oklch(60%_0.1_145/0.25)] text-[oklch(74%_0.1_150)]",
  blue: "bg-[oklch(62%_0.15_230/0.25)] text-[oklch(76%_0.11_230)]",
};

export default function MockupPlaceholder({
  assetType,
  format,
  dimensions,
  description,
  bullets,
  badgeColor = "coral",
  variant = "light",
  className = "",
  banner,
}: {
  assetType: string;
  format?: string;
  dimensions?: string;
  description?: string;
  bullets?: string[];
  badgeColor?: BadgeColor;
  variant?: "light" | "dark";
  className?: string;
  banner?: string;
}) {
  const isLight = variant === "light";
  const colors = isLight ? badgeColors : darkBadgeColors;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl ${
        isLight
          ? "backdrop-blur-xl bg-white/65 border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.06)] shadow-primary/5"
          : "bg-bg-dark border border-border-dark shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
      } ${className}`}
    >
      {/* Corner banner ribbon */}
      {banner && (
        <div className="pointer-events-none absolute -right-8 top-11 z-10 rotate-45">
          <div className={`px-10 py-1 text-center text-[9px] font-bold uppercase tracking-wider ${
            isLight
              ? "bg-text/80 text-white"
              : "bg-white/80 text-bg-dark"
          }`}>
            {banner}
          </div>
        </div>
      )}

      {/* Top edge light catch */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px ${
          isLight ? "bg-white/60" : "bg-white/10"
        }`}
      />

      {/* Content */}
      <div className="relative flex h-full flex-col p-5">
        {/* Badge row — wide, centered pill acts as the card's title block */}
        <div className="flex justify-center">
          <span
            className={`inline-block w-full rounded-full px-4 py-1.5 text-center text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm ${colors[badgeColor]}`}
          >
            {assetType}
          </span>
        </div>

        {/* Subtitle line — kept when provided. Used for dimensions OR
            format. Callers pass exactly one on each card. */}
        {(dimensions || format) && (
          <p
            className={`mt-3 text-center font-display text-xs font-bold ${
              isLight ? "text-text/65" : "text-text-on-dark/75"
            }`}
          >
            {dimensions ?? format}
          </p>
        )}

        {/* Tagline — single line, sits right under dimensions */}
        {description && (
          <p
            className={`mt-4 text-sm font-semibold leading-snug ${
              isLight ? "text-text/85" : "text-text-on-dark/95"
            }`}
          >
            {description}
          </p>
        )}

        {/* Bulleted value list */}
        {bullets && bullets.length > 0 && (
          <ul
            className={`mt-3 space-y-1.5 text-xs leading-relaxed ${
              isLight ? "text-text-muted/80" : "text-text-muted-on-dark/90"
            }`}
          >
            {bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <span
                  aria-hidden
                  className={`mt-[7px] inline-block h-1 w-1 shrink-0 rounded-full ${
                    isLight ? "bg-primary/70" : "bg-primary/80"
                  }`}
                />
                <span className="min-w-0">{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
