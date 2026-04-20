import Link from "next/link";
import CoachSiteChrome from "@/components/mockups/coach-site-chrome";
import CaseStudyPage from "@/components/mockups/case-study-page";
import { coachFixture, jessFixture } from "@/components/mockups/fixtures";

export default function CaseStudyMockupPage() {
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
      {/* Top chrome — identifier above the asset */}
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
          Asset 3 of 4 · Case Study Page · Butter/Champagne · 1440px desktop
        </span>
      </div>

      <span
        className="sg-mockup-chrome"
        style={{ alignSelf: "flex-start", maxWidth: 1440, width: "100%" }}
      >
        Shown embedded on a simulated coach website — the iframe region is
        outlined in the page.
      </span>

      {/* Simulated coach site chrome wrapping the iframe content */}
      <CoachSiteChrome coach={coachFixture}>
        <CaseStudyPage coach={coachFixture} client={jessFixture} />
      </CoachSiteChrome>
    </main>
  );
}
