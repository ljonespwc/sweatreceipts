import type { Coach } from "./fixtures";

/* ============================================
   COACH SITE CHROME
   --------------------------------------------
   Simulates the coach's own website nav + footer
   wrapping the iframe content. Used by the Case
   Study Page and Wall of Love mockups so the
   embed context is visible.
   ============================================ */

export default function CoachSiteChrome({
  coach,
  activeTab = "Results",
  children,
}: {
  coach: Coach;
  activeTab?: "About" | "Programs" | "Results" | "Blog" | "Book a Consult";
  children: React.ReactNode;
}) {
  const tabs = ["About", "Programs", "Results", "Blog", "Book a Consult"] as const;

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
          {coach.brand}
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
          {tabs.map((t) => (
            <span
              key={t}
              style={
                t === activeTab
                  ? { color: "oklch(22% 0.01 260)", fontWeight: 600 }
                  : undefined
              }
            >
              {t}
            </span>
          ))}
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
        <span>© 2026 {coach.brand}</span>
        <span>
          {coach.location} · {coach.email}
        </span>
      </footer>
    </div>
  );
}
