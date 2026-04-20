import Link from "next/link";
import TransformationCard, {
  cardThemes,
} from "@/components/mockups/transformation-card";
import { coachFixture, jessFixture } from "@/components/mockups/fixtures";

export default function CardMockupPage() {
  return (
    <main className="sg-mockup-page">
      {/* Top chrome — identifier above the asset */}
      <div
        style={{
          width: "100%",
          maxWidth: 1080,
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
          Asset 1 of 5 · Transformation Card · Instagram Square 1080 × 1080
        </span>
      </div>

      {cardThemes.map((theme) => (
        <div
          key={theme.slug}
          style={{
            width: "100%",
            maxWidth: 1080,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <span className="sg-mockup-chrome" style={{ alignSelf: "flex-start" }}>
            Variant · {theme.label}
          </span>
          <TransformationCard
            theme={theme}
            coach={coachFixture}
            client={jessFixture}
          />
        </div>
      ))}
    </main>
  );
}
