import Link from "next/link";
import QuoteCard, { quoteThemes } from "@/components/mockups/quote-card";
import { coachFixture, jessFixture } from "@/components/mockups/fixtures";

export default function QuoteMockupPage() {
  return (
    <main className="sg-mockup-page">
      {/* Top chrome */}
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
          Asset 3 of 5 · Quote Card · Instagram Square 1080 × 1080
        </span>
      </div>

      {quoteThemes.map((theme) => (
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
          <QuoteCard theme={theme} coach={coachFixture} client={jessFixture} />
        </div>
      ))}
    </main>
  );
}
