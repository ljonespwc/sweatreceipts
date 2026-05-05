import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import PlaybookSignupForm from "@/components/playbook/playbook-signup-form";

export const metadata: Metadata = {
  title: "The Fitness Coach's Testimonial Playbook | SweatReceipts",
  description:
    "Get the free SweatReceipts playbook for asking at the right moment and turning real client wins into proof that carries weight.",
  openGraph: {
    title: "The Fitness Coach's Testimonial Playbook",
    description:
      "A practical free guide for catching client wins while they are fresh and turning them into testimonials that feel specific, credible, and worth sharing.",
    url: "/playbook",
    siteName: "SweatReceipts",
  },
};

const takeaways = [
  "Ask while the client win is still fresh",
  "Pull out the numbers, photos, and words that make it believable",
  "Turn one result into proof for your site, feed, and sales calls",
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
      <section className="relative overflow-hidden bg-bg mesh-blue px-6 pb-16 pt-8 lg:pb-24">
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
                Turn client wins into proof before they disappear.
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-text-muted">
                The PR text. The week-12 photo. The message that says a client
                finally feels like herself again. This playbook shows you when
                to ask, what to ask, and how to turn those moments into
                testimonials that actually carry weight.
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

      <section className="bg-bg mesh-green px-6 py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="font-display text-4xl font-black leading-tight text-text">
              Most coaches already have the proof. They just need a cleaner way
              to catch it.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              Answer a few quick questions about where your testimonials live
              now, then I&apos;ll send the playbook to your inbox. No generic
              advice. Just a practical guide for turning the proof you already
              have into something prospects can actually see.
            </p>
          </div>

          <PlaybookSignupForm />
        </div>
      </section>
    </main>
  );
}
