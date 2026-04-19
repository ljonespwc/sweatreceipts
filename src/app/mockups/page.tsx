import Link from "next/link";

const MOCKUPS = [
  { slug: "card", name: "Transformation Card", note: "Portable · 3 aspect ratios" },
  { slug: "case-study", name: "Case Study Page", note: "Hosted · full web page" },
  { slug: "quote", name: "Quote Card", note: "Portable · 2 aspect ratios" },
  { slug: "wall", name: "Wall of Love", note: "Hosted · full web page" },
  { slug: "gallery", name: "Gallery Widget", note: "Hosted · 3 layout variants" },
];

export default function MockupsIndex() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        fontFamily: "var(--font-geist), system-ui, sans-serif",
        padding: "80px 32px",
        color: "oklch(28% 0.01 270)",
      }}
    >
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <p
          style={{
            fontSize: 12,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "oklch(55% 0.01 270)",
            marginBottom: 12,
          }}
        >
          SweatReceipts · Internal
        </p>
        <h1
          style={{
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            margin: 0,
            marginBottom: 8,
          }}
        >
          Asset Mockups
        </h1>
        <p
          style={{
            fontSize: 16,
            color: "oklch(42% 0.01 270)",
            margin: 0,
            marginBottom: 48,
            lineHeight: 1.5,
          }}
        >
          Hypothetical coach: <strong>Rivera Strength Co.</strong> — all assets
          feature the same client, <strong>Jess M.</strong>, for continuity.
          Visual system: Sage Glass.
        </p>

        <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {MOCKUPS.map((m, i) => (
            <li
              key={m.slug}
              style={{
                borderTop: i === 0 ? "1px solid oklch(90% 0.01 240)" : "none",
                borderBottom: "1px solid oklch(90% 0.01 240)",
              }}
            >
              <Link
                href={`/mockups/${m.slug}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "20px 0",
                  textDecoration: "none",
                  color: "inherit",
                  gap: 24,
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                  <span
                    style={{
                      fontSize: 14,
                      color: "oklch(55% 0.01 270)",
                      fontVariantNumeric: "tabular-nums",
                      width: 24,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 600 }}>{m.name}</div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "oklch(55% 0.01 270)",
                        marginTop: 2,
                      }}
                    >
                      {m.note}
                    </div>
                  </div>
                </div>
                <span
                  aria-hidden
                  style={{ color: "oklch(48% 0.12 160)", fontSize: 20 }}
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
