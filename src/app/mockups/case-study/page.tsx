"use client";

import Link from "next/link";
import { useState } from "react";
import CoachSiteChrome from "@/components/mockups/coach-site-chrome";
import CaseStudyPage from "@/components/mockups/case-study-page";
import ThemePicker from "@/components/mockups/theme-picker";
import { cardThemes } from "@/components/mockups/transformation-card";
import {
  coachFixture,
  jessFixture,
} from "@/components/mockups/fixtures";

const SECTION_PAD_X = "clamp(20px, 5vw, 80px)";

export default function CaseStudyMockupPage() {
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
        <CaseStudyPage coach={coachFixture} client={jessFixture} theme={theme} />
      </CoachSiteChrome>

      {/* ThemePicker outside the coach-site chrome so it reads as a
          demo-tool, not part of the simulated embed. */}
      <div style={{ width: "100%", maxWidth: 1440 }}>
        <ThemePicker
          themes={cardThemes}
          selectedSlug={themeSlug}
          onSelect={setThemeSlug}
          labelSuffix="Demo photos"
          sectionPaddingX={SECTION_PAD_X}
        />
      </div>
    </main>
  );
}
