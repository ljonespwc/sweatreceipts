import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import First100ApplicationForm from "@/components/first-100/first-100-application-form";

export const metadata: Metadata = {
  title: "Join the First 100 Coaches | SweatReceipts",
  description:
    "Apply to test the SweatReceipts Ask, a new way for fitness coaches to ask clients for stronger testimonials.",
  openGraph: {
    title: "Join the First 100 Coaches",
    description:
      "Test a new way to ask one client for a testimonial while the win is still fresh. No credit card, no obligation.",
    url: "/first-100",
    siteName: "SweatReceipts",
  },
};

const takeaways = [
  "Get help asking one client while the win is still fresh",
  "Turn a vague testimonial ask into a guided client interview",
  "Test the first step of SweatReceipts before the full product launches",
];

function SweatReceiptsAskPreview() {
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
            loading="eager"
            style={{ width: "auto" }}
            className="h-10"
          />
        </div>
        <div className="px-7 py-8">
          <p className="font-hand text-3xl font-bold text-primary">
            SweatReceipts Ask
          </p>
          <h2 className="mt-4 font-display text-4xl font-black leading-none text-text">
            Ask for proof without making it weird.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-text-muted">
            A guided way to ask one client the right questions after a real win.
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
              <p className="font-hand text-4xl font-bold text-primary">
                Join the first 100 coaches
              </p>
              <h1 className="mt-4 max-w-3xl font-display text-[clamp(3rem,8vw,6.7rem)] font-black leading-[0.9] text-text">
                Test a better way to ask for testimonials.
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-text-muted">
                We&apos;re inviting 100 fitness coaches to test SweatReceipts Ask:
                a simple way to ask one client for a stronger
                testimonial without handing them a blank page or making the
                moment feel awkward.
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

            <SweatReceiptsAskPreview />
          </div>
        </div>
      </section>

      <section className="bg-bg mesh-green px-6 py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="font-display text-4xl font-black leading-tight text-text">
              Bring one fresh client win. We&apos;ll help you ask for the proof.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-text-muted">
              Answer four quick questions about your testimonial workflow. If
              there&apos;s a fit, Lance will follow up within 24 hours and set
              you up to test the first step of SweatReceipts. No credit card,
              no obligation.
            </p>
          </div>

          <First100ApplicationForm />
        </div>
      </section>
    </main>
  );
}
