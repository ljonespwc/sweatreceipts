"use client";

import Link from "next/link";
import { useState } from "react";
import CoachSiteChrome from "@/components/mockups/coach-site-chrome";
import WallOfLovePage from "@/components/mockups/wall-of-love-page";
import ThemePicker from "@/components/mockups/theme-picker";
import { cardThemes } from "@/components/mockups/transformation-card";
import {
  coachFixture,
  wallClientsFixture,
} from "@/components/mockups/fixtures";

const SECTION_PAD_X = "clamp(20px, 5vw, 80px)";

export default function WallMockupPage() {
  const [themeSlug, setThemeSlug] = useState("sage");
  const theme =
    cardThemes.find((t) => t.slug === themeSlug) ?? cardThemes[0];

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
          clients={wallClientsFixture}
          theme={theme}
        />
      </CoachSiteChrome>

      {/* ThemePicker sits OUTSIDE the coach-site chrome so it's clearly
          a demo-tool, not part of the simulated embed. */}
      <div style={{ width: "100%", maxWidth: 1440 }}>
        <ThemePicker
          themes={cardThemes}
          selectedSlug={themeSlug}
          onSelect={setThemeSlug}
          labelSuffix="Demo photo"
          sectionPaddingX={SECTION_PAD_X}
        />
      </div>
    </main>
  );
}
