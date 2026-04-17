type BadgeColor = "coral" | "teal" | "amber" | "violet" | "sage";

const badgeColors: Record<BadgeColor, string> = {
  coral: "bg-[oklch(62%_0.2_25/0.2)] text-[oklch(62%_0.2_25)]",
  teal: "bg-[oklch(62%_0.12_180/0.2)] text-[oklch(62%_0.12_180)]",
  amber: "bg-[oklch(72%_0.15_75/0.2)] text-[oklch(72%_0.15_75)]",
  violet: "bg-[oklch(55%_0.18_290/0.2)] text-[oklch(55%_0.18_290)]",
  sage: "bg-[oklch(60%_0.1_145/0.2)] text-[oklch(60%_0.1_145)]",
};

const darkBadgeColors: Record<BadgeColor, string> = {
  coral: "bg-[oklch(62%_0.2_25/0.25)] text-[oklch(72%_0.15_25)]",
  teal: "bg-[oklch(62%_0.12_180/0.25)] text-[oklch(72%_0.08_180)]",
  amber: "bg-[oklch(72%_0.15_75/0.25)] text-[oklch(80%_0.1_75)]",
  violet: "bg-[oklch(55%_0.18_290/0.25)] text-[oklch(72%_0.12_290)]",
  sage: "bg-[oklch(60%_0.1_145/0.25)] text-[oklch(72%_0.07_145)]",
};

export default function MockupPlaceholder({
  assetType,
  format,
  dimensions,
  description,
  badgeColor = "coral",
  variant = "light",
  className = "",
  banner,
}: {
  assetType: string;
  format?: string;
  dimensions?: string;
  description: string;
  badgeColor?: BadgeColor;
  variant?: "light" | "dark";
  className?: string;
  banner?: string;
}) {
  const isLight = variant === "light";
  const colors = isLight ? badgeColors : darkBadgeColors;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl backdrop-blur-xl ${
        isLight
          ? "bg-white/65 border border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.06)] shadow-primary/5"
          : "bg-white/[0.07] border border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.2)]"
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
        {/* Badge row */}
        <div className="flex items-center gap-2">
          <span
            className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm ${colors[badgeColor]}`}
          >
            {assetType}
          </span>
          {format && (
            <span
              className={`text-[10px] uppercase tracking-wider ${
                isLight ? "text-text-muted/50" : "text-text-muted-on-dark/40"
              }`}
            >
              {format}
            </span>
          )}
        </div>

        {/* Dimensions */}
        {dimensions && (
          <p
            className={`mt-2 font-display text-sm font-bold ${
              isLight ? "text-text/30" : "text-text-on-dark/30"
            }`}
          >
            {dimensions}
          </p>
        )}

        {/* Description */}
        <p
          className={`mt-auto pt-4 text-xs leading-relaxed ${
            isLight ? "text-text-muted/50" : "text-text-muted-on-dark/40"
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
