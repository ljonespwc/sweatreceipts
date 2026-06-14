"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/nav";
import ScrollReveal from "@/components/scroll-reveal";
import FounderLetter from "@/components/founder-letter";
import FreeAccessModal from "@/components/free-tools/free-access-modal";

export default function Home() {
  const [letterOpen, setLetterOpen] = useState(false);

  return (
    <>
      <Nav showFox />

      {/* ====== HERO (stats-led) ====== */}
      <section className="relative overflow-hidden bg-bg mesh-blue px-6 pt-40 pb-16 lg:pt-48 lg:pb-20">
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="break-words font-display text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-text">
            83% of happy clients would gladly give a testimonial.
            <br />
            <span className="text-primary">Only 29% are ever asked.</span>
          </h1>

          {/* Decorative accent line */}
          <div className="my-8 h-px max-w-xs bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

          {/* Body copy + image side by side */}
          <div className="lg:flex lg:items-center lg:gap-6">
            <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
              <p>
                It&apos;s not that you don&apos;t want to ask.{" "}
                <strong className="text-text font-semibold">
                  It&apos;s that there&apos;s no easy way to do it.
                </strong>
              </p>
              <p>
                So the wins pile up and stay invisible. The PR, the dress size,
                the client in tears — gone by Friday, working for nobody.
              </p>
              <p className="text-text font-semibold text-xl">
                We built two free tools to fix exactly that.
              </p>
              <p>
                One makes the ask effortless for your client. The other turns
                any win into share-ready proof in under two minutes. Both free.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
                <FreeAccessModal
                  triggerLabel="Get free access to both tools"
                  triggerClassName="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3 text-base font-semibold text-white transition-all hover:bg-primary-hover active:scale-[0.98]"
                />
                <a
                  href="#tools"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                >
                  See the tools
                  <span aria-hidden>↓</span>
                </a>
              </div>
            </div>

            {/* Right: coaching checklist */}
            <ScrollReveal
              animation="slide-in-right"
              delay={300}
              className="mt-12 flex justify-center lg:mt-0 lg:block"
            >
              <Image
                src="/images/checklist-notebook.png"
                alt="Coaching checklist with every item crossed off except Ask for testimonial"
                width={484}
                height={471}
                className="h-auto w-[260px] select-none lg:w-[305px]"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== WHY FITNESS PROOF MATTERS ====== */}
      <section className="relative overflow-hidden bg-bg mesh-green px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              In fitness, proof isn&apos;t decoration.{" "}
              <span className="text-primary">It&apos;s the whole business.</span>
            </h2>
          </ScrollReveal>

          <div className="mt-8 lg:flex lg:items-center lg:gap-12">
            <ScrollReveal delay={100}>
              <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
                <p>
                  <strong className="text-text font-semibold">
                    Half of all new fitness revenue comes from word of mouth.
                  </strong>{" "}
                  But 97% of consumers read reviews before spending a dollar.
                  41% do it every single time.
                </p>
                <p>
                  And they&apos;re filtering. 75% only care about reviews from
                  the last 90 days. Three months, and stale proof stops counting.
                </p>
                <p>
                  What converts isn&apos;t a five-star rating. It&apos;s someone
                  who looks like them, who started where they started, with
                  numbers that prove the story is real.
                </p>
                <p className="text-text font-semibold text-xl">
                  Coaches who show structured proof convert at 34–40%. Those who
                  don&apos;t? 10–20%. Same leads. Same effort.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              animation="slide-in-right"
              delay={200}
              className="mt-10 flex justify-center lg:mt-0"
            >
              <Image
                src="/images/empty-results-phone.png"
                alt="Coach's profile page with empty testimonials section showing No testimonials yet"
                width={220}
                height={403}
                className="h-auto w-[155px] select-none lg:w-[165px]"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== THE TYPICAL TESTIMONIAL (the problem, made visual) ====== */}
      <section className="relative overflow-hidden bg-surface mesh-gold px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="text-center font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              And when a testimonial does make it out?{" "}
              <span className="text-primary">This is what it looks like.</span>
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            <ScrollReveal delay={100}>
              <div className="group">
                <div className="relative overflow-hidden rounded-2xl shadow-lg transition-transform duration-300 lg:group-hover:scale-[1.02]">
                  <Image src="/images/testimonial-website.png" alt="Generic five-star website testimonial with no specific results" width={360} height={296} className="h-auto w-full" />
                  <div className="pointer-events-none absolute -right-12 top-10 z-10 rotate-45">
                    <div className="bg-red-600 px-14 py-1.5 text-center text-[9px] font-bold uppercase tracking-wider text-white">
                      Typical Testimonial
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-center text-sm text-text-muted">
                  A five-star review.{" "}
                  <span className="text-text font-medium">Zero results mentioned.</span>
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="group">
                <div className="relative overflow-hidden rounded-2xl shadow-lg transition-transform duration-300 lg:group-hover:scale-[1.02]">
                  <Image src="/images/testimonial-canva.png" alt="Generic Canva testimonial template with vague praise" width={300} height={300} className="h-auto w-full" />
                  <div className="pointer-events-none absolute -right-12 top-10 z-10 rotate-45">
                    <div className="bg-red-600 px-14 py-1.5 text-center text-[9px] font-bold uppercase tracking-wider text-white">
                      Typical Testimonial
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-center text-sm text-text-muted">
                  Thirty minutes in Canva.{" "}
                  <span className="text-text font-medium">Says nothing specific.</span>
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="group">
                <div className="relative overflow-hidden rounded-2xl shadow-lg transition-transform duration-300 lg:group-hover:scale-[1.02]">
                  <Image src="/images/testimonial-text.png" alt="Text message testimonial screenshot that will disappear from feed" width={380} height={310} className="h-auto w-full" />
                  <div className="pointer-events-none absolute -right-12 top-10 z-10 rotate-45">
                    <div className="bg-red-600 px-14 py-1.5 text-center text-[9px] font-bold uppercase tracking-wider text-white">
                      Typical Testimonial
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-center text-sm text-text-muted">
                  Real and heartfelt.{" "}
                  <span className="text-text font-medium">Gone by tomorrow.</span>
                </p>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={400}>
            <p className="mt-12 text-center text-lg leading-relaxed text-text">
              One has no numbers. One has no story. One has no future.{" "}
              <span className="font-semibold">None of them are doing the job.</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ====== THE TWO TOOLS (the hub) ====== */}
      <section id="tools" className="relative overflow-hidden bg-bg mesh-blue px-6 py-16 lg:py-24">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="text-center">
              <p className="font-hand text-3xl font-bold text-primary sm:text-4xl">
                Start free, right now
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
                Two free tools. The two halves of getting a receipt.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
                Get the win you don&apos;t have yet, or make proof from a win you
                already have. Answer four quick questions and both are yours.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {/* The Receipt Request */}
            <ScrollReveal delay={150}>
              <div className="flex h-full flex-col overflow-hidden rounded-[8px] border border-border bg-bg shadow-[0_14px_34px_rgba(32,24,23,0.08)]">
                <div className="flex h-48 flex-col justify-center gap-2.5 bg-sage-light px-6">
                  <div className="max-w-[82%] self-start rounded-[14px] rounded-bl-sm bg-white px-4 py-2.5 text-sm font-semibold leading-snug text-text shadow-sm">
                    What made this win feel like a big deal for you?
                  </div>
                  <div className="max-w-[82%] self-end rounded-[14px] rounded-br-sm bg-primary px-4 py-2.5 text-sm font-semibold leading-snug text-white shadow-sm">
                    Honestly? I finally trust the work I&apos;m putting in.
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-sage">
                    Get the proof
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-text">
                    The Receipt Request
                  </p>
                  <p className="mt-2 flex-1 leading-relaxed text-text-muted">
                    Send one link and an AI assistant interviews your client in a
                    low-pressure chat — no awkward ask, no blank box. You get the
                    story, the best lines, and ready-to-use copy back.
                  </p>
                  <Link
                    href="/receipt-request"
                    className="mt-5 inline-flex w-fit items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                  >
                    Get free access
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* The Receipt Printer */}
            <ScrollReveal delay={200}>
              <div className="flex h-full flex-col overflow-hidden rounded-[8px] border border-border bg-bg shadow-[0_14px_34px_rgba(32,24,23,0.08)]">
                <div className="flex h-48 items-center justify-center bg-gold-callout/60 px-6">
                  <Image
                    src="/images/cards-fan.png"
                    alt="A fan of finished transformation cards"
                    width={898}
                    height={417}
                    className="h-auto w-[230px] select-none drop-shadow-[0_12px_24px_rgba(32,24,23,0.18)]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">
                    Show the proof
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-text">
                    The Receipt Printer
                  </p>
                  <p className="mt-2 flex-1 leading-relaxed text-text-muted">
                    Drop in a win and watch a polished transformation or quote
                    card build itself — coach-branded, editorial-quality, sized
                    for every platform. No Canva, no design work.
                  </p>
                  <Link
                    href="/receipt-printer"
                    className="mt-5 inline-flex w-fit items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                  >
                    Make a free card
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== BEAUTIFUL + REPURPOSABLE OUTPUT ====== */}
      <section className="relative overflow-hidden bg-bg mesh-green px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              One client win.{" "}
              <span className="text-primary">A whole week of content.</span>
            </h2>
          </ScrollReveal>

          <div className="mt-8 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
            <ScrollReveal delay={100}>
              <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
                <p>
                  The proof comes back ready to use, and{" "}
                  <strong className="text-text font-semibold">
                    it looks like you paid a designer.
                  </strong>{" "}
                  Beautiful enough that you&apos;ll actually want to post it.
                </p>
                <p>
                  An Instagram card. A Stories version. A LinkedIn format. Quote
                  cards for the days in between. The same client&apos;s words,
                  pulled out and ready to drop into your captions, your DMs, your
                  sales page.
                </p>
                <p>
                  <strong className="text-text font-semibold">
                    Repurpose one win a dozen ways
                  </strong>{" "}
                  — and never stare at a blank Canva template again.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal
              animation="slide-in-right"
              delay={200}
              className="mt-10 flex justify-center lg:mt-0 lg:items-center"
            >
              <Image
                src="/images/cards-fan.png"
                alt="Marketing cards fanned out"
                width={480}
                height={270}
                className="h-auto select-none"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== SURVEY CTA ====== */}
      <section className="relative overflow-hidden bg-bg mesh-gold px-6 py-16 lg:py-24">
        <div className="relative mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="text-center">
              <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
                Two free tools, one signup.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
                Four quick questions, your email, and both tools are yours. No
                credit card. Bring your client wins.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative mx-auto mt-10 flex max-w-lg flex-col items-center gap-5 text-center">
            <FreeAccessModal
              triggerLabel="Get free access to both tools"
              triggerClassName="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3 text-base font-semibold text-white transition-all hover:bg-primary-hover active:scale-[0.98]"
            />
            <button
              type="button"
              onClick={() => setLetterOpen(true)}
              className="inline-block text-base font-medium text-text underline decoration-primary/50 decoration-2 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              (Where we stand on AI in coaching →)
            </button>
            <div className="pointer-events-none absolute left-[calc(50%+210px)] top-1/2 hidden -translate-y-1/2 lg:block">
              <Image src="/images/fox-cta.png" alt="" width={246} height={514} loading="eager" className="h-auto w-[72px] select-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Founder letter modal */}
      <FounderLetter isOpen={letterOpen} onClose={() => setLetterOpen(false)} />

      {/* ====== FOOTER ====== */}
      <footer className="bg-bg-dark px-6 py-12">
        <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-border-dark to-transparent" />
        <p className="mt-8 text-center text-sm text-text-muted-on-dark">
          &copy; 2026 SweatReceipts. All rights reserved.
        </p>
      </footer>
    </>
  );
}
