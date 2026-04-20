import Link from "next/link";
import CoachSiteChrome from "@/components/mockups/coach-site-chrome";
import WallOfLovePage from "@/components/mockups/wall-of-love-page";
import {
  bigQuoteFixture,
  coachFixture,
  jessFixture,
  rosterFixture,
  smallQuoteFixture,
} from "@/components/mockups/fixtures";

export default function WallMockupPage() {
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
          Asset 4 of 4 · Wall of Love · Butter/Champagne · 1440px desktop
        </span>
      </div>

      <span
        className="sg-mockup-chrome"
        style={{ alignSelf: "flex-start", maxWidth: 1440, width: "100%" }}
      >
        Shown embedded at yourdomain.com/results on a simulated coach website.
      </span>

      <CoachSiteChrome coach={coachFixture}>
        <WallOfLovePage
          coach={coachFixture}
          featured={jessFixture}
          roster={rosterFixture}
          smallQuote={smallQuoteFixture}
          bigQuote={bigQuoteFixture}
        />
      </CoachSiteChrome>
    </main>
  );
}
