import type { Metadata } from "next";
import { Bricolage_Grotesque, Archivo, Caveat } from "next/font/google";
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
    "Fitness coaches spend 30-60 minutes per transformation post in Canva. SweatReceipts turns client results into a full marketing library—cards, case studies, showcase pages—in under 2 minutes.",
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://sweatreceipts.com"),
  openGraph: {
    title: "SweatReceipts — Turn Client Transformations into Marketing",
    description:
      "Turn client transformation data into professional cards, case studies, and showcase pages. One entry. A full marketing library.",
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
      "Turn client transformation data into professional cards, case studies, and showcase pages. One entry. A full marketing library.",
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
      <body className="min-h-screen flex flex-col overflow-x-hidden">{children}</body>
    </html>
  );
}
