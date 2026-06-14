import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  Link2,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import First100ApplicationForm from "@/components/first-100/first-100-application-form";
import { createClient } from "@/lib/supabase/server";
import {
  getAcceptedCoachForUser,
  getAuthenticatedUser,
} from "@/lib/sweatreceipts-ask/coach-access";

export const metadata: Metadata = {
  title: "The Receipt Request | SweatReceipts",
  description:
    "Get free access to The Receipt Request inside SweatReceipts — turn one real client win into testimonial proof prospects can believe.",
  openGraph: {
    title: "The Receipt Request",
    description:
      "Turn the testimonial ask into a guided client conversation. Get free access to The Receipt Request inside SweatReceipts.",
    url: "/receipt-request",
    siteName: "SweatReceipts",
  },
};

const flowSteps = [
  {
    icon: ClipboardList,
    title: "Create a Receipt Request",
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

const resultPayoffBullets = [
  "A fast read on what makes the story believable.",
  "Copy you can use without starting from a blank page.",
  "The strongest lines pulled out of the conversation.",
  "Practical ideas for where to share the proof next.",
];

const testimonialPainPoints = [
  {
    title: "The best wins happen in passing",
    copy: "A client says the perfect thing in a check-in, a DM, or a casual moment. Then it disappears.",
  },
  {
    title: "Asking can feel self-serving",
    copy: "Even when the client is happy, it can feel like asking for a pat on the back.",
  },
  {
    title: "Clients freeze at the blank box",
    copy: "They want to help, but they do not know what to say or how polished it needs to be.",
  },
  {
    title: "Generic praise does not sell",
    copy: "Nice words are nice. They do not explain why your coaching worked.",
  },
  {
    title: "The real story is not always the metric",
    copy: "The sticky proof might be confidence, relief, momentum, or feeling understood.",
  },
  {
    title: "Video is usually too big an ask",
    copy: "Clients worry about how they look, what to say, or whether it will feel scripted.",
  },
];

function ResultsPayoffPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] px-5 sm:px-0">
      <div className="absolute right-7 top-8 h-[90%] w-[76%] rotate-3 rounded-[8px] bg-sage/18 sm:-right-3 sm:w-[82%]" />
      <div className="absolute right-6 top-16 h-[78%] w-[70%] rotate-6 rounded-[8px] bg-gold-callout/75 sm:-right-6 sm:w-[76%]" />

      <div className="relative overflow-hidden rounded-[8px] border border-border bg-bg shadow-[0_26px_80px_rgba(32,24,23,0.18)]">
        <div className="border-b border-border bg-bg-dark px-5 py-5 text-text-on-dark">
          <p className="font-hand text-3xl font-bold leading-none text-primary-light">
            SweatReceipts
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight">
            Tina&apos;s client story
          </h2>
          <p className="mt-2 text-sm leading-6 text-text-muted-on-dark">
            One client conversation turned into proof a coach can actually use.
          </p>
        </div>

        <div className="space-y-4 p-5">
          <div className="rounded-[8px] border border-gold-callout-border/35 bg-gold-callout/70 p-4">
            <div className="flex items-start gap-3">
              <Sparkles className="mt-1 h-5 w-5 flex-none text-primary" />
              <div>
                <p className="font-display text-xl font-bold text-text">
                  Proof summary
                </p>
                <p className="mt-2 text-sm leading-6 text-text-muted">
                  Tina rebuilt her running confidence after months of stop-start
                  training and finished her first steady 10K.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[8px] border border-border bg-surface p-4">
              <p className="text-xs font-bold uppercase text-primary">
                Ready-to-use copy
              </p>
              <p className="mt-3 font-display text-5xl font-bold leading-none text-primary/30">
                &ldquo;
              </p>
              <p className="-mt-3 text-base font-semibold leading-7 text-text">
                I stopped seeing running as something I kept failing at. The
                10K proved I could trust the work I was putting in.
              </p>
              <p className="mt-4 text-sm font-semibold text-text-muted">
                Short testimonial version
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-[8px] border border-border bg-bg p-4">
                <p className="text-xs font-bold uppercase text-primary">
                  Best line
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-text">
                  &ldquo;I could finally do it without second guessing
                  myself.&rdquo;
                </p>
              </div>
              <div className="rounded-[8px] border border-sage/35 bg-sage-light p-4">
                <p className="text-xs font-bold uppercase text-[oklch(42%_0.12_150)]">
                  Suggested use
                </p>
                <p className="mt-2 text-sm font-semibold leading-6 text-text">
                  Share as a quick Instagram caption or website proof block.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 border-t border-border text-center text-xs font-bold text-text-muted">
          <div className="bg-[oklch(95%_0.03_80)] px-3 py-3">
            Proof summary
          </div>
          <div className="bg-[oklch(93%_0.035_230)] px-3 py-3">
            Copy options
          </div>
          <div className="bg-sage-light px-3 py-3">
            Suggested uses
          </div>
        </div>
      </div>
    </div>
  );
}

function ClientRequestPreview() {
  const questions = [
    "What made this feel like such a big win for you?",
    "What can you do now that you couldn't do before?",
    "Where have you noticed this showing up outside the gym?",
  ];

  return (
    <div className="relative mx-auto w-full max-w-[540px] px-5 sm:px-0">
      <div className="absolute right-7 top-8 h-[90%] w-[76%] rotate-3 rounded-[8px] bg-sage/18 sm:-right-3 sm:w-[82%]" />
      <div className="absolute right-6 top-16 h-[78%] w-[70%] rotate-6 rounded-[8px] bg-primary/14 sm:-right-6 sm:w-[76%]" />

      <div className="relative overflow-hidden rounded-[8px] border border-border bg-bg shadow-[0_26px_80px_rgba(32,24,23,0.18)]">
        <div className="border-b border-border bg-bg-dark px-5 py-5 text-text-on-dark">
          <p className="font-hand text-3xl font-bold leading-none text-primary-light">
            SweatReceipts
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight">
            Create a Receipt Request
          </h2>
          <p className="mt-2 text-sm leading-6 text-text-muted-on-dark">
            Pick the angle, choose the prompts, and send one secure link.
          </p>
        </div>

        <div className="space-y-4 p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[8px] border border-border bg-surface p-4">
              <p className="text-xs font-bold uppercase text-primary">
                Client
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-text">
                Tina
              </p>
            </div>
            <div className="rounded-[8px] border border-sage/35 bg-sage-light p-4">
              <p className="text-xs font-bold uppercase text-[oklch(42%_0.12_150)]">
                Story angle
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-text">
                A fresh win
              </p>
            </div>
          </div>

          <div className="rounded-[8px] border border-border bg-surface p-4">
            <p className="text-xs font-bold uppercase text-primary">
              Result or win
            </p>
            <p className="mt-2 text-base font-semibold leading-7 text-text">
              Tina finished her first steady 10K after months of stop-start
              training.
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-bold text-text">
              Questions to ask Tina
            </p>
            {questions.map((question) => (
              <div
                key={question}
                className="flex items-start gap-3 rounded-[8px] border border-sage/35 bg-sage-light p-3"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-sage" />
                <p className="text-sm font-semibold leading-5 text-text">
                  {question}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-[8px] bg-primary px-4 py-3 text-center text-sm font-bold text-white shadow-sm">
            Create secure client link
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function ReceiptRequestPage() {
  // Session-aware: a coach who already has access skips the signup and is
  // pointed straight to their dashboard. If auth is unavailable for any
  // reason, fall back to the signed-out signup view rather than erroring.
  let coach: Awaited<ReturnType<typeof getAcceptedCoachForUser>> | null = null;
  try {
    const supabase = await createClient();
    const user = await getAuthenticatedUser(supabase);
    coach = user ? await getAcceptedCoachForUser(supabase, user) : null;
  } catch {
    coach = null;
  }
  const firstName = coach?.name?.trim().split(/\s+/)[0] ?? null;

  return (
    <main className="min-h-screen overflow-x-hidden bg-bg text-text">
      <section className="relative overflow-hidden bg-bg mesh-blue px-6 pb-16 pt-8 lg:pb-20">
        <div className="relative z-10 mx-auto max-w-6xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-bg/80 px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to SweatReceipts home
          </Link>

          <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_520px] lg:items-center">
            <div>
              <p className="font-hand text-3xl font-bold text-primary sm:text-4xl">
                Free access to The Receipt Request
              </p>
              <h1 className="mt-4 max-w-4xl break-words font-display text-[clamp(2.35rem,7vw,5.9rem)] font-black leading-[0.95] text-text">
                Your client got the win. Now comes the hard part.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
                The Receipt Request turns the testimonial ask into a guided client
                conversation, so you get the story behind the result without
                putting your client on the spot.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                {coach ? (
                  <Link
                    href="/coach"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
                  >
                    Go to your dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                ) : (
                  <a
                    href="#get-access"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
                  >
                    Get free access
                  </a>
                )}
                <p className="text-sm font-semibold text-text-muted">
                  No credit card. No obligation. Bring your client wins.
                </p>
              </div>
            </div>

            <div>
              <ClientRequestPreview />
              <p className="mt-4 text-center text-xs font-semibold text-text-muted">
                This is a simplified version of the actual page.
              </p>
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bg" />
      </section>

      <section className="px-6 pb-14 pt-10 lg:pb-20 lg:pt-14">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="font-display text-[clamp(2rem,5vw,4rem)] font-black leading-tight text-text">
                The hardest part about getting a testimonial is asking for one.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-text-muted">
                Your client has the result. You know the story matters. But the
                moment you ask, it can feel like homework, a favor, or a blank
                box they have to make sound polished.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {testimonialPainPoints.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[8px] border border-border bg-surface p-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:bg-bg hover:shadow-[0_14px_34px_rgba(32,24,23,0.10)]"
                >
                  <p className="font-display text-lg font-bold leading-snug">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-text-muted">
                    {item.copy}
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
              How the Receipt Request works
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,4.7rem)] font-black leading-none">
              One client win becomes proof you can actually use.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {flowSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="relative overflow-hidden rounded-[8px] border border-primary-light/35 bg-[oklch(26%_0.07_28)] p-5 shadow-[0_18px_46px_rgba(0,0,0,0.28)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-primary-light" />
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-primary-light/14 ring-1 ring-primary-light/25">
                      <Icon className="h-5 w-5 text-primary-light" />
                    </div>
                    <span className="rounded-full bg-white/8 px-2.5 py-1 text-xs font-bold text-text-on-dark">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[oklch(82%_0.025_35)]">
                    {step.copy}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-bg mesh-green px-6 py-14 lg:py-20">
        <div className="relative z-10 mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="font-display text-[clamp(2rem,5vw,4rem)] font-black leading-tight text-text">
              A conversation, not a blank form.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-text-muted">
              The link opens a short guided chat with your AI assistant. Your
              client can answer like they&apos;re texting you, while the
              assistant keeps the conversation focused on the story worth
              capturing.
            </p>
          </div>

          <div className="rounded-[8px] border border-sage/30 bg-sage-light p-5 shadow-sm md:p-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {clientReassurance.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-[8px] border border-sage/25 bg-bg/70 p-4 transition-all duration-200 hover:-translate-y-1 hover:border-sage/45 hover:bg-bg hover:shadow-[0_14px_34px_rgba(32,24,23,0.10)]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-sage" />
                  <p className="font-semibold text-text">{item}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-base leading-relaxed text-text-muted">
              The assistant can ask natural follow-ups without drifting away
              from the story you asked for.
            </p>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-bg" />
      </section>

      <section className="px-6 py-14 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-hand text-3xl font-bold leading-none text-primary">
              What you get back
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,6vw,4.7rem)] font-black leading-none text-text">
              More than a nice quote.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-text-muted">
              The results page pulls the useful parts out of the conversation:
              what changed, why it matters, the lines worth quoting, and where
              the story could work next.
            </p>
            <div className="mt-7 space-y-3">
              {resultPayoffBullets.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-sage" />
                  <p className="text-base font-semibold leading-7 text-text">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <ResultsPayoffPreview />
            <p className="mt-4 text-center text-xs font-semibold text-text-muted">
              This is a simplified version of the actual page.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-bg px-6 pb-16 lg:pb-24">
        <div className="mx-auto max-w-6xl rounded-[8px] border border-border bg-surface p-5 md:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="font-display text-[clamp(2rem,5vw,3.6rem)] font-black leading-tight text-text">
                Bring the win. SweatReceipts will deliver a compelling story.
              </p>
              <p className="mt-5 text-lg leading-relaxed text-text-muted">
                Maybe it&apos;s a new PR, a weight change, a consistency streak, a
                pain-free workout, or a client who finally feels different in
                their own body. If the win is real, SweatReceipts helps you
                pull out the story prospects actually trust.
              </p>
              <div className="mt-6 rounded-[8px] border border-gold-callout-border/35 bg-gold-callout/75 p-5">
                <p className="font-display text-xl font-bold text-text">
                  {coach ? "You already have access." : "Free access starts right away."}
                </p>
                <p className="mt-2 leading-7 text-text-muted">
                  {coach
                    ? "Head to your dashboard to create a Receipt Request and turn a client win into usable proof."
                    : "Answer four quick questions and we'll email your secure sign-in link so you can open your new testimonials dashboard."}
                </p>
              </div>
            </div>

            <div id="get-access">
              {coach ? (
                <div className="rounded-[8px] border border-border bg-bg p-6 shadow-sm md:p-8">
                  <p className="font-hand text-2xl font-bold text-primary">
                    {firstName ? `Welcome back, ${firstName}.` : "Welcome back."}
                  </p>
                  <p className="mt-3 font-display text-2xl font-bold leading-tight text-text">
                    You&apos;re already in.
                  </p>
                  <p className="mt-3 leading-7 text-text-muted">
                    Your testimonials dashboard is ready. Create a Receipt
                    Request and turn a client win into usable proof.
                  </p>
                  <Link
                    href="/coach"
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
                  >
                    Go to your dashboard
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <First100ApplicationForm />
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
