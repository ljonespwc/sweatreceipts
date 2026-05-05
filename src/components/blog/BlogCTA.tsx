import Link from "next/link";
import { ArrowRight } from "lucide-react";

const DEFAULT_HEADING = "Turn your next client win into proof.";
const DEFAULT_SUBTITLE =
  "Get the free SweatReceipts playbook for asking better testimonial questions and turning client results into marketing proof.";

export default function BlogCTA({
  ctaText,
  compact = false,
}: {
  ctaText?: string | null;
  compact?: boolean;
}) {
  return (
    <section
      className={`rounded-[8px] border border-primary/20 bg-primary-light/70 ${
        compact ? "p-5" : "p-7 sm:p-8"
      }`}
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          className={`font-display font-bold leading-tight text-text ${
            compact ? "text-2xl" : "text-3xl"
          }`}
        >
          {ctaText || DEFAULT_HEADING}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-text-muted">
          {DEFAULT_SUBTITLE}
        </p>
        <Link
          href="/playbook"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Get the free playbook
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
