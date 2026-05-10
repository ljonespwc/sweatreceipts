import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  FileText,
  Link2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import First100ApplicationForm from "@/components/first-100/first-100-application-form";

export const metadata: Metadata = {
  title: "Join the First 100 Coaches | SweatReceipts",
  description:
    "Join the first 100 coaches getting free access to SweatReceipts Ask, a guided way to ask clients for stronger testimonial proof.",
  openGraph: {
    title: "Join the First 100 Coaches",
    description:
      "Get free access to SweatReceipts Ask and turn one real client win into testimonial proof prospects can believe.",
    url: "/first-100",
    siteName: "SweatReceipts",
  },
};

const flowSteps = [
  {
    icon: ClipboardList,
    title: "Create a client request",
    copy: "Choose the story angle, pick the questions, and name the win while the details are still fresh.",
  },
  {
    icon: Link2,
    title: "Send one secure link",
    copy: "Use the ready-to-send message by text or email. No new account for your client.",
  },
  {
    icon: MessageCircle,
    title: "Your client answers naturally",
    copy: "An AI assistant guides the chat, asks useful follow-ups, and keeps the ask low pressure.",
  },
  {
    icon: FileText,
    title: "Get usable proof back",
    copy: "See the story summary, stronger copy, best lines, suggested uses, and the full transcript.",
  },
];

const clientReassurance = [
  "It is not a call.",
  "They can answer naturally.",
  "They can skip anything.",
  "They do not need to sound polished.",
];

const resultAssets = [
  "A plain-English proof summary",
  "Ready-to-use testimonial copy",
  "Best usable lines from the conversation",
  "Suggested places to share the story",
];

function ProductFlowPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -right-3 top-8 h-[88%] w-[82%] rotate-3 rounded-[8px] bg-sage/18" />
      <div className="absolute -right-6 top-16 h-[78%] w-[76%] rotate-6 rounded-[8px] bg-primary/14" />

      <div className="relative overflow-hidden rounded-[8px] border border-border bg-bg shadow-[0_26px_80px_rgba(32,24,23,0.18)]">
        <div className="border-b border-border bg-primary-light px-5 py-4">
          <p className="font-hand text-3xl font-bold leading-none text-primary">
            SweatReceipts Ask
          </p>
        </div>

        <div className="grid gap-0 md:grid-cols-3">
          <div className="border-b border-border p-5 md:border-b-0 md:border-r">
            <p className="text-xs font-bold uppercase text-primary">
              Coach
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-text">
              Create the ask
            </h2>
            <div className="mt-5 space-y-2">
              <div className="rounded-[8px] border border-border bg-surface px-3 py-2 text-sm font-semibold">
                A fresh win
              </div>
              <div className="rounded-[8px] border border-sage/40 bg-sage-light px-3 py-2 text-sm font-semibold">
                Better questions
              </div>
              <div className="rounded-full bg-primary px-4 py-2 text-center text-sm font-bold text-white">
                Secure link
              </div>
            </div>
          </div>

          <div className="border-b border-border p-5 md:border-b-0 md:border-r">
            <p className="text-xs font-bold uppercase text-primary">
              Client
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-text">
              Answer in a chat
            </h2>
            <div className="mt-5 space-y-3">
              <div className="rounded-[8px] border border-border bg-surface px-3 py-2 text-sm leading-5 text-text-muted">
                What made this feel like such a big win?
              </div>
              <div className="ml-6 rounded-[8px] border border-sage/35 bg-sage-light px-3 py-2 text-sm leading-5 text-text-muted">
                I could finally do it without second guessing myself.
              </div>
            </div>
          </div>

          <div className="p-5">
            <p className="text-xs font-bold uppercase text-primary">
              Result
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-tight text-text">
              Get proof back
            </h2>
            <div className="mt-5 space-y-2">
              <div className="rounded-[8px] border border-gold-callout-border/35 bg-gold-callout/70 px-3 py-2 text-sm font-semibold">
                Proof summary
              </div>
              <div className="rounded-[8px] border border-border bg-surface px-3 py-2 text-sm font-semibold">
                Testimonial copy
              </div>
              <div className="rounded-[8px] border border-border bg-surface px-3 py-2 text-sm font-semibold">
                Suggested uses
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function First100Page() {
  return (
    <main className="min-h-screen bg-bg text-text">
      <section className="relative overflow-hidden bg-bg mesh-blue px-6 pb-14 pt-8 lg:pb-20">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-bg/80 px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to SweatReceipts
          </Link>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_520px] lg:items-center">
            <div>
              <p className="font-hand text-3xl font-bold text-primary sm:text-4xl">
                Free access for the first 100 coaches
              </p>
              <h1 className="mt-4 max-w-4xl break-words font-display text-[clamp(2.7rem,8vw,6.9rem)] font-black leading-[0.95] text-text">
                Ask for better testimonials without making it weird.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
                SweatReceipts Ask gives coaches a simple way to send one client
                a secure link, let an AI assistant guide the conversation, and
                get back stronger testimonial proof.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#first-100-application"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  Join the First 100
                </a>
                <p className="text-sm font-semibold text-text-muted">
                  No credit card. No obligation. Just one real client story.
                </p>
              </div>
            </div>

            <ProductFlowPreview />
          </div>
        </div>
      </section>

      <section className="px-6 py-14 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="font-display text-[clamp(2rem,5vw,4rem)] font-black leading-tight text-text">
                The hard part is not the testimonial. It is the ask.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-text-muted">
                Your client has the result. You know the story matters. But the
                moment you ask, it can feel like homework, a favor, or a blank
                box they have to make sound polished.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                "Asking feels awkward.",
                "Clients forget the best details.",
                "Generic testimonials do not carry the proof.",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[8px] border border-border bg-surface p-5"
                >
                  <p className="font-display text-xl font-bold leading-snug">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg-dark px-6 py-14 text-text-on-dark lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <p className="font-hand text-3xl font-bold leading-none text-primary-light">
              How SweatReceipts Ask works
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,4.7rem)] font-black leading-none">
              One client win becomes a guided proof conversation.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {flowSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="rounded-[8px] border border-border-dark bg-surface-dark p-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <Icon className="h-5 w-5 text-primary-light" />
                    <span className="text-sm font-bold text-text-muted-on-dark">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-text-muted-on-dark">
                    {step.copy}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-bg mesh-green px-6 py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="font-display text-[clamp(2rem,5vw,4rem)] font-black leading-tight text-text">
              Your client does not get a blank testimonial form.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-text-muted">
              The link opens a short guided chat with your AI assistant. It
              feels more like texting than writing a polished testimonial from
              scratch.
            </p>
          </div>

          <div className="rounded-[8px] border border-sage/30 bg-sage-light p-5 shadow-sm md:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {clientReassurance.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-[8px] border border-sage/25 bg-bg/70 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-sage" />
                  <p className="font-semibold text-text">{item}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-base leading-relaxed text-text-muted">
              The assistant can ask natural follow-ups, but it stays focused on
              the questions you picked.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-hand text-3xl font-bold leading-none text-primary">
              What the coach gets back
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,4.7rem)] font-black leading-none text-text">
              More than a nice quote.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-text-muted">
              The results page turns one client conversation into clearer
              proof, stronger copy, and easier ways to share the story.
            </p>
          </div>

          <div className="rounded-[8px] border border-border bg-bg p-5 shadow-[0_20px_60px_rgba(32,24,23,0.10)] md:p-6">
            <div className="rounded-[8px] border border-gold-callout-border/35 bg-gold-callout/70 p-5">
              <div className="flex items-start gap-3">
                <Sparkles className="mt-1 h-5 w-5 flex-none text-primary" />
                <div>
                  <p className="font-display text-2xl font-bold">
                    Proof summary
                  </p>
                  <p className="mt-2 leading-7 text-text-muted">
                    A quick read on what makes the story useful and believable.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {resultAssets.map((item) => (
                <div
                  key={item}
                  className="rounded-[8px] border border-border bg-surface p-4 font-semibold"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg px-6 pb-16 lg:pb-24">
        <div className="mx-auto max-w-6xl rounded-[8px] border border-border bg-surface p-5 md:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="font-display text-[clamp(2rem,5vw,3.6rem)] font-black leading-tight text-text">
                This is for coaches with a real result worth turning into proof.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-text-muted">
                Maybe it is a new PR, a weight change, a consistency streak, a
                pain-free workout, or a client who finally feels different in
                their own body. If the win is real, SweatReceipts Ask helps you
                pull out the story prospects actually trust.
              </p>
              <div className="mt-6 rounded-[8px] border border-gold-callout-border/35 bg-gold-callout/75 p-5">
                <p className="font-display text-xl font-bold text-text">
                  Accepted coaches get free access by email.
                </p>
                <p className="mt-2 leading-7 text-text-muted">
                  Answer four quick questions. If it is a fit, we will follow
                  up within 24 hours and set you up with SweatReceipts Ask.
                </p>
              </div>
            </div>

            <div id="first-100-application">
              <First100ApplicationForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
