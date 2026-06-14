import type { Metadata } from "next";
import Nav from "@/components/nav";
import ReceiptPrinter from "@/components/receipt-printer/receipt-printer";
import { FIELD_MAX } from "@/lib/receipt-printer/schema";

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

type PrintPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PrintPage({ searchParams }: PrintPageProps) {
  // Optional deep-link prefill (e.g. from a Receipt Request result). Values
  // are untrusted, so trim and cap each to the card's field limit.
  const params = await searchParams;
  const pick = (key: string, max: number) => {
    const raw = params[key];
    const value = Array.isArray(raw) ? raw[0] : raw;
    return typeof value === "string" && value.trim()
      ? value.trim().slice(0, max)
      : undefined;
  };
  const seed: {
    brand?: string;
    clientName?: string;
    headline?: string;
    quote?: string;
  } = {};
  const brand = pick("brand", FIELD_MAX.brand);
  const clientName = pick("clientName", FIELD_MAX.clientName);
  const headline = pick("headline", FIELD_MAX.headline);
  const quote = pick("quote", FIELD_MAX.quote);
  if (brand) seed.brand = brand;
  if (clientName) seed.clientName = clientName;
  if (headline) seed.headline = headline;
  if (quote) seed.quote = quote;
  const initialForm = Object.keys(seed).length > 0 ? seed : undefined;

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
        <ReceiptPrinter initialForm={initialForm} />
      </main>
    </>
  );
}
