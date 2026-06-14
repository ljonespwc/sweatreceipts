import type { Metadata } from "next";
import Nav from "@/components/nav";
import ReceiptPrinter from "@/components/receipt-printer/receipt-printer";

export const metadata: Metadata = {
  title: "The Receipt Printer: Free Transformation Card Maker | SweatReceipts",
  description:
    "Turn any client win into share-ready proof. Add the details, pick a look, and download polished transformation and quote cards for social platforms. Free, no login.",
  openGraph: {
    title: "The Receipt Printer: Free Transformation Card Maker",
    description:
      "Turn any client win into share-ready proof. Polished transformation and quote cards for social platforms. Free, no login.",
    url: "/receipt-printer",
  },
};

export default function PrintPage() {
  return (
    <>
      <Nav />

      {/* Landing-style hero — the tool itself sits right below. */}
      <section className="relative overflow-hidden bg-bg mesh-blue px-6 pb-12 pt-28 sm:pt-32 lg:pb-16">
        <div className="relative z-10 mx-auto max-w-6xl">
          <p className="font-hand text-3xl font-bold text-primary sm:text-4xl">
            The Receipt Printer
          </p>
          <h1 className="mt-4 max-w-3xl break-words font-display text-[clamp(2.35rem,6vw,4.75rem)] font-black leading-[1.02] text-text">
            Turn any client win into share-ready proof.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
            Add the details, pick a look, and download polished transformation
            and quote cards for social platforms. Free, no login, ready in
            under two minutes.
          </p>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-bg" />
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 sm:px-6">
        <ReceiptPrinter />
      </main>
    </>
  );
}
