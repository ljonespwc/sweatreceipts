import type { Metadata } from "next";
import { Geist } from "next/font/google";
// sage-glass.css is loaded globally in the root layout so the mockup
// components can also render inside the landing-page carousel modal.

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
