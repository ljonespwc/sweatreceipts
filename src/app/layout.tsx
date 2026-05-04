import type { Metadata } from "next";
import { Bricolage_Grotesque, Archivo, Caveat } from "next/font/google";
import { AuthProvider } from "@/contexts/AuthContext";
import "./globals.css";
import "./mockups/sage-glass.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SweatReceipts — Turn Client Transformations into Marketing",
  description:
    "Every client transformation becomes publish-ready proof in minutes. One link collects the story. Your data fills the rest. No DM chasing, no Canva, no camera-roll hunts.",
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://sweatreceipts.com"),
  openGraph: {
    title: "SweatReceipts — Turn Client Transformations into Marketing",
    description:
      "Every client transformation becomes publish-ready proof in minutes. One link collects the story. Your data fills the rest. No DM chasing, no Canva, no camera-roll hunts.",
    siteName: "SweatReceipts",
    type: "website",
    url: "/",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "SweatReceipts — Turn client transformations into marketing",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SweatReceipts — Turn Client Transformations into Marketing",
    description:
      "Every client transformation becomes publish-ready proof in minutes. One link collects the story. Your data fills the rest. No DM chasing, no Canva, no camera-roll hunts.",
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${archivo.variable} ${caveat.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col overflow-x-hidden">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
