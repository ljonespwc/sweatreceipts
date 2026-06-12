import type { Metadata } from "next";
import localFont from "next/font/local";
// sage-glass.css is loaded globally in the root layout so the mockup
// components can also render inside the landing-page carousel modal.

// Same full-glyph Geist as the root layout — the Google Fonts latin
// subset lacks → (U+2192), which the exported cards rely on.
const geist = localFont({
  src: "../../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SweatReceipts — Asset Mockups",
  description: "Internal mockups for asset design iteration.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MockupsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className={`${geist.variable}`}>{children}</div>;
}
