import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TransformationCard, {
  cardThemes,
} from "@/components/mockups/transformation-card";
import QuoteCard, { quoteThemes } from "@/components/mockups/quote-card";
import { readRenderJob } from "@/lib/receipt-printer/store";
import {
  toCoach,
  toQuoteClient,
  toTransformationClient,
} from "@/lib/receipt-printer/map";

/* ============================================
   RECEIPT PRINTER — bare render page
   --------------------------------------------
   Headless Chromium opens this with the viewport
   set to the card's exact dimensions and
   screenshots it. One card, pinned to the
   viewport origin, no chrome. Tokens are
   single-purpose and expire in 5 minutes.
   ============================================ */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function RenderPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const job = await readRenderJob(token);
  if (!job) notFound();

  const coach = toCoach(job.payload);

  return (
    <div style={{ position: "fixed", top: 0, left: 0 }}>
      {job.card === "transformation" ? (
        <TransformationCard
          theme={
            cardThemes.find((t) => t.slug === job.theme) ?? cardThemes[0]
          }
          coach={coach}
          client={toTransformationClient(job.payload)}
          format={job.format}
          watermark
        />
      ) : (
        <QuoteCard
          theme={
            quoteThemes.find((t) => t.slug === job.theme) ?? quoteThemes[0]
          }
          coach={coach}
          client={toQuoteClient(job.payload)}
          format={job.format}
          watermark
        />
      )}
    </div>
  );
}
