import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const DEFAULT_HEADING = "Turn your next client win into proof that sells.";

export default function BlogCTA({
  ctaText,
  compact = false,
}: {
  ctaText?: string | null;
  compact?: boolean;
}) {
  return (
    <section
      className={`overflow-hidden rounded-[8px] border border-[oklch(82%_0.055_150)] bg-[oklch(97%_0.018_150)] ${
        compact ? "p-5" : "p-6 sm:p-7"
      }`}
    >
      <div className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-7">
        <div className="flex justify-center">
          <Image
            src="/images/fox-cta.png"
            alt=""
            width={246}
            height={514}
            loading="eager"
            className={`${compact ? "w-[46px]" : "w-[54px]"} h-auto select-none`}
          />
        </div>
        <div className="min-w-0 text-left">
          <h2
            className={`font-display font-bold leading-tight text-text ${
              compact ? "text-2xl" : "text-2xl sm:text-3xl"
            }`}
          >
            {ctaText || DEFAULT_HEADING}
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-text-muted">
            Make a share-ready card from a client win in under two minutes with{" "}
            <strong className="font-bold text-text">The Receipt Printer</strong>.
            Free, no login. Or let your client tell the story with{" "}
            <Link
              href="/receipt-request"
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              The Receipt Request
            </Link>
            .
          </p>
          <Link
            href="/receipt-printer"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
          >
            Make a free card
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
