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
    url: "/print",
  },
};

export default function PrintPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-28 sm:px-6">
        <ReceiptPrinter />
      </main>
    </>
  );
}
