import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import PlaybookSignupForm from "@/components/playbook/playbook-signup-form";

export const metadata: Metadata = {
  title: "The Fitness Coach's Testimonial Playbook | SweatReceipts",
  description:
    "Get the free SweatReceipts playbook for collecting stronger fitness testimonials and turning client wins into proof.",
  openGraph: {
    title: "The Fitness Coach's Testimonial Playbook",
    description:
      "A practical free guide for asking better testimonial questions and turning client results into marketing proof.",
    url: "/playbook",
    siteName: "SweatReceipts",
  },
};

const takeaways = [
  "The exact testimonial moments coaches miss",
  "Better questions for stronger client stories",
  "A simple proof workflow you can use this week",
];

function PlaybookCover() {
  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div className="absolute -right-3 top-5 h-full w-full rotate-3 rounded-[8px] bg-primary/20" />
      <div className="absolute -right-6 top-10 h-full w-full rotate-6 rounded-[8px] bg-sage/20" />
      <div className="relative overflow-hidden rounded-[8px] border border-border bg-bg shadow-[0_26px_80px_rgba(0,0,0,0.18)]">
        <div className="bg-primary-light px-7 py-5">
          <Image
            src="/images/logo.png"
            alt="SweatReceipts"
            width={180}
            height={45}
            className="h-10 w-auto"
          />
        </div>
        <div className="px-7 py-8">
          <p className="font-hand text-3xl font-bold text-primary">
            Free playbook
          </p>
          <h2 className="mt-4 font-display text-4xl font-black leading-none text-text">
            The Fitness Coach&apos;s Testimonial Playbook
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-muted">
            Ask better. Collect faster. Turn client wins into proof worth
            sharing.
          </p>
        </div>
        <div className="grid grid-cols-3 border-t border-border">
          <div className="bg-[oklch(87%_0.06_80)] p-4" />
          <div className="bg-[oklch(85%_0.06_230)] p-4" />
          <div className="bg-sage-light p-4" />
        </div>
      </div>
    </div>
  );
}

export default function PlaybookPage() {
  return (
    <main className="min-h-screen bg-bg text-text">
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,oklch(92%_0.04_25),oklch(85%_0.06_230)_52%,oklch(92%_0.03_145))] px-6 pb-16 pt-8 lg:pb-24">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-bg/80 px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to SweatReceipts
          </Link>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_420px] lg:items-center">
            <div>
              <p className="font-hand text-4xl font-bold text-primary">
                Free guide for fitness coaches
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-[clamp(3rem,8vw,6.7rem)] font-black leading-[0.9] text-text">
                Get better client testimonials without the awkward ask.
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-text-muted">
                The Fitness Coach&apos;s Testimonial Playbook shows you when to
                ask, what to ask, and how to turn client wins into social proof
                that feels specific, credible, and worth sharing.
              </p>
              <div className="mt-8 grid gap-3 sm:max-w-xl">
                {takeaways.map((takeaway) => (
                  <div
                    key={takeaway}
                    className="flex items-center gap-3 rounded-[8px] bg-bg/75 px-4 py-3 text-base font-semibold text-text"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-sage" />
                    {takeaway}
                  </div>
                ))}
              </div>
            </div>

            <PlaybookCover />
          </div>
        </div>
      </section>

      <section className="px-6 py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="font-display text-4xl font-black leading-tight text-text">
              Tell me where testimonial collection breaks for you.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              Four quick answers help me understand who is most hungry for this
              and what SweatReceipts should solve first. Then the playbook lands
              in your inbox.
            </p>
          </div>

          <PlaybookSignupForm />
        </div>
      </section>
    </main>
  );
}
