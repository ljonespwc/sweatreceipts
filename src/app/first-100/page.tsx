import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import First100ApplicationForm from "@/components/first-100/first-100-application-form";

export const metadata: Metadata = {
  title: "Join the First 100 Coaches | SweatReceipts",
  description:
    "Join the first 100 coaches getting free access to SweatReceipts Ask, a guided way to capture stronger testimonial proof.",
  openGraph: {
    title: "Join the First 100 Coaches",
    description:
      "Get free access to SweatReceipts Ask and turn one fresh client win into proof prospects can believe.",
    url: "/first-100",
    siteName: "SweatReceipts",
  },
};

function SweatReceiptsAskPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px]">
      <div className="absolute -right-2 top-5 h-full w-full rotate-3 rounded-[8px] bg-primary/20 sm:-right-3" />
      <div className="absolute -right-3 top-10 h-full w-full rotate-6 rounded-[8px] bg-sage/20 sm:-right-6" />
      <div className="relative overflow-hidden rounded-[8px] border border-border bg-bg shadow-[0_26px_80px_rgba(0,0,0,0.18)]">
        <div className="bg-primary-light px-7 py-5">
          <Image
            src="/images/logo.png"
            alt="SweatReceipts"
            width={2091}
            height={495}
            loading="eager"
            style={{ width: 160, height: "auto" }}
            className="select-none"
          />
        </div>
        <div className="px-7 py-8">
          <p className="font-hand text-3xl font-bold text-primary">
            SweatReceipts Ask
          </p>
          <h2 className="mt-4 font-display text-[2.1rem] font-black leading-none text-text">
            One client win. Better questions. Stronger proof.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-muted">
            A guided way to help your clients tell the story behind their
            results.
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

export default function First100Page() {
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
              <p className="font-hand text-3xl font-bold text-primary sm:text-4xl">
                FREE ACCESS: Join the first 100 coaches
              </p>
              <h1 className="mt-4 max-w-3xl break-words font-display text-[clamp(2.35rem,8vw,6.7rem)] font-black leading-[0.96] text-text">
                Turn your client wins into proof prospects can believe.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
                Join the first 100 coaches getting free access to
                <strong className="font-bold text-text">
                  {" "}
                  SweatReceipts Ask
                </strong>
                : a guided way to capture the before, the doubt, the result,
                and the words that make a testimonial useful. All without the
                usual awkwardness.
              </p>
            </div>

            <SweatReceiptsAskPreview />
          </div>
        </div>
      </section>

      <section className="bg-bg mesh-green px-6 py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="font-display text-4xl font-black leading-tight text-text">
              Bring a fresh client win. We&apos;ll help you ask for the proof.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              Answer four quick questions about your testimonial workflow.
              We&apos;ll follow up within 24 hours and get you set up with free
              access to SweatReceipts Ask. No credit card. No obligation. Just
              one real client result turned into a stronger ask.
            </p>
            <div className="mt-8 rounded-[8px] border-l-4 border-[oklch(82%_0.055_150)] bg-[oklch(97%_0.018_150)] px-5 py-4">
              <p className="font-display text-xl font-bold leading-snug text-text">
                This is for coaches with a real result worth turning into
                proof.
              </p>
              <p className="mt-3 text-base leading-relaxed text-text-muted">
                Maybe it&apos;s a new PR, a weight change, a consistency streak,
                a pain-free workout, or a client who finally feels different in
                their own body. If the win is real, SweatReceipts Ask helps you
                pull out the story prospects actually trust.
              </p>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-text-muted">
              How you ask matters because you only get one clean shot. You
              don&apos;t want the client staring at a blank box, wondering what
              to say. You want the ask to feel easy, specific, and worth their
              time so the testimonial comes back stronger.
            </p>
          </div>

          <First100ApplicationForm />
        </div>
      </section>
    </main>
  );
}
