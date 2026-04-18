"use client";

import { useState } from "react";
import Image from "next/image";
import Nav from "@/components/nav";
import WaitlistForm from "@/components/waitlist-form";
import ScrollReveal from "@/components/scroll-reveal";
import Carousel from "@/components/carousel";
import WipeSection from "@/components/wipe-section";
import MockupPlaceholder from "@/components/mockup-placeholder";
import MockupModal from "@/components/mockup-modal";
import StepIcon from "@/components/step-icon";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  function openModal(index: number) {
    setModalIndex(index);
    setModalOpen(true);
  }

  return (
    <>
      <Nav />

      {/* ====== HERO (stats-led) ====== */}
      <section className="relative bg-bg mesh-blue px-6 pt-40 pb-24 lg:pt-48 lg:pb-32">
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-text">
            83% of happy clients would gladly give a testimonial.
            <br />
            <span className="text-primary">
              Only 29% are ever asked.
            </span>
          </h1>

          {/* Decorative accent line */}
          <div className="my-8 h-px max-w-xs bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

          {/* Body copy + mockup side by side */}
          <div className="lg:grid lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
            <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
              <p>
                It&apos;s not that you don&apos;t want to ask.{" "}
                <strong className="text-text font-semibold">It&apos;s that there&apos;s no easy way to do it.</strong>
              </p>
              <p>
                And the cost of ignoring it is steep.
                Testimonials lift landing page conversion by 34%.
                Before and after imagery lifts it 83%.{" "}
                <strong className="text-text font-semibold">Testimonials with actual numbers win 61% more clients.</strong>
              </p>
              <p>
                92% of buyers read reviews before spending a dollar.{" "}
                88% trust a stranger&apos;s review as much as a friend&apos;s
                recommendation.
              </p>
              <p>
                Most industries treat testimonials as decoration.{" "}
                A nice logo wall. A quote in the footer.
              </p>
              <p className="text-text font-semibold text-xl">
                Fitness is different.
              </p>
            </div>

            {/* Right: case study mockup, aligned with body text */}
            <ScrollReveal animation="slide-in-right" delay={300} className="mt-12 flex justify-center lg:mt-0 lg:block">
              <div>
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <Image src="/images/testimonial-website.png" alt="Typical website testimonial card" width={360} height={296} className="w-[320px] lg:w-[360px]" />
                  <div className="pointer-events-none absolute -right-12 top-10 z-10 rotate-45">
                    <div className="bg-red-600 px-14 py-1.5 text-center text-[9px] font-bold uppercase tracking-wider text-white">
                      Typical Testimonial
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-center text-xs italic text-text-muted">A nice review. But it doesn&apos;t show a single result.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== WHY FITNESS ====== */}
      <section className="relative bg-bg mesh-green px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              In fitness, proof isn&apos;t decoration.{" "}
              <span className="text-primary">It&apos;s the whole business.</span>
            </h2>
          </ScrollReveal>

          <div className="mt-8 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-16">
            <div>
              <ScrollReveal delay={100}>
                <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
                <p>
                  <strong className="text-text font-semibold">Half of all new fitness revenue comes from word of mouth.</strong>{" "}
                  Referred clients stay 37% longer and spend 16% more.
                  But 82% of wellness buyers have moved past &ldquo;just trust me&rdquo;
                  marketing.{" "}
                  <strong className="text-text font-semibold">They want proof.</strong>
                </p>
                <p>
                  Your prospects have been burned before. Other coaches, other
                  programs, other promises that didn&apos;t deliver. By the time
                  they find you, they&apos;re skeptical of everyone—even the
                  coaches who actually get results.
                  The only thing that cuts
                  through?{" "}
                  <strong className="text-text font-semibold">Someone who looks like them, who started where they
                  started, with numbers that tell the real story.</strong>
                </p>
                <p className="text-text font-semibold text-xl">
                  That&apos;s a testimonial. That&apos;s a receipt.
                </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: quote card mockup */}
            <ScrollReveal animation="slide-in-right" delay={200} className="mt-10 flex justify-center lg:mt-0">
              <div>
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <Image src="/images/testimonial-canva.png" alt="Typical Canva testimonial post" width={300} height={300} className="w-[280px] lg:w-[320px]" />
                  <div className="pointer-events-none absolute -right-12 top-10 z-10 rotate-45">
                    <div className="bg-red-600 px-14 py-1.5 text-center text-[9px] font-bold uppercase tracking-wider text-white">
                      Typical Testimonial
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-center text-xs italic text-text-muted">Looks professional. Says nothing specific.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Full-width blockquote with fox */}
        <ScrollReveal delay={200}>
          <div className="mx-auto mt-12 flex max-w-5xl items-center gap-4">
            <Image src="/images/fox-whisper.png" alt="" width={100} height={100} className="hidden h-[100px] w-auto shrink-0 select-none lg:block" />
          <blockquote className="flex-1 rounded-2xl border-l-4 border-[oklch(75%_0.12_80)] bg-[oklch(94%_0.04_80)] px-8 py-8">
            <p className="text-lg leading-relaxed text-text">
              Coaches who showcase structured proof convert at{" "}
              <strong className="text-[oklch(45%_0.15_145)] font-bold">34–40%</strong>.
              Coaches who don&apos;t?{" "}
              <strong className="text-[oklch(45%_0.22_20)] font-bold">10–20%</strong>. Same leads. Same
              effort. Two to three times the revenue.
            </p>
            <p className="mt-4 text-base text-text-muted">
              The difference isn&apos;t your programming. It isn&apos;t your
              prices. It&apos;s whether a prospect can{" "}
              <em>see</em> what you actually do.
            </p>
          </blockquote>
          </div>
        </ScrollReveal>
      </section>

      {/* ====== YOU'VE GOT THE RECEIPTS (merged hero + material) ====== */}
      <section className="relative bg-surface mesh-gold px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              You&apos;ve got the receipts.{" "}
              <span className="text-primary">Now show them off.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="mt-8 max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
              <p className="text-xl">
                Other industries get thank-you emails.{" "}
                <strong className="text-text font-semibold">You get a
                woman in tears because she finally fits into her
                wedding dress.</strong>
              </p>
              <p>
                That&apos;s proof that changes lives. And you see it every week:
              </p>
            </div>
          </ScrollReveal>

          {/* Bullet list + Stories mockup side by side */}
          <div className="mt-4 lg:grid lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
            <div>
              <ScrollReveal delay={200}>
                <ul className="space-y-4">
                  {[
                    "A 40-pound squat PR, logged week by week",
                    "4% body fat dropped, measured three different ways",
                    "Before and after photos, 90 days apart",
                    "An 84-day habit streak that didn't break once",
                    "A resting heart rate down 12 bpm",
                    'A spouse who messages you: "I have my wife back"',
                  ].map((item, i) => (
                    <li key={i}>
                      <span className="-mx-3 inline-flex items-start gap-3 rounded-lg px-3 py-1.5 transition-colors duration-200 lg:hover:bg-[oklch(88%_0.08_80/0.5)]">
                        <span className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-primary shadow-[0_0_6px_oklch(62%_0.2_25/0.4)]" />
                        <span className="text-lg text-text">{item}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <p className="mt-10 max-w-[65ch] text-lg leading-relaxed text-text-muted">
                  And where does it go? Camera roll. Voxer thread. Google Doc
                  nobody opens. <strong className="text-text font-semibold">A text buried under nine newer ones by Friday.</strong>
                </p>
              </ScrollReveal>
            </div>

            {/* Stories mockup */}
            <ScrollReveal animation="slide-in-right" delay={300} className="mt-10 flex justify-center lg:mt-0">
              <div>
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <Image src="/images/testimonial-text.png" alt="Typical text message testimonial" width={380} height={310} className="w-[300px] lg:w-[380px]" />
                  <div className="pointer-events-none absolute -right-12 top-10 z-10 rotate-45">
                    <div className="bg-red-600 px-14 py-1.5 text-center text-[9px] font-bold uppercase tracking-wider text-white">
                      Typical Testimonial
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-center text-xs italic text-text-muted">Real and heartfelt. Gone from your feed by tomorrow.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== THE STATUS QUO (before) ====== */}
      <section className="relative bg-bg mesh-blue px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text text-center">
              This is what your best results{" "}
              <span className="text-primary">look like right now.</span>
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            <ScrollReveal delay={100}>
              <div className="group">
                <div className="relative overflow-hidden rounded-2xl shadow-lg transition-transform duration-300 lg:group-hover:scale-[1.02]">
                  <Image src="/images/testimonial-website.png" alt="Generic five-star website testimonial with no specific results" width={360} height={296} className="w-full" />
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
                  <Image src="/images/testimonial-canva.png" alt="Generic Canva testimonial template with vague praise" width={300} height={300} className="w-full" />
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
                  <Image src="/images/testimonial-text.png" alt="Text message testimonial screenshot that will disappear from feed" width={380} height={310} className="w-full" />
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
        </div>
      </section>

      {/* ====== THREE BLOCKERS ====== */}
      <section className="relative bg-bg mesh-green px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              Three things standing between you and{" "}
              <span className="text-primary">more clients.</span>
            </h2>
          </ScrollReveal>

          <WipeSection
            transition={
              <ScrollReveal animation="wipe-trigger" delay={100}>
                <div className="mt-14 flex items-center justify-center gap-4">
                  <Image src="/images/lock.png" alt="" width={48} height={48} className="h-[44px] w-auto select-none" />
                  <p className="text-center font-display text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-text">
                    What if all three disappeared?
                  </p>
                  <Image src="/images/key.png" alt="" width={64} height={40} className="h-[36px] w-auto select-none" />
                </div>
              </ScrollReveal>
            }
            blockers={
              <div className="space-y-10">
                <ScrollReveal delay={100}>
                  <div className="blocker-item" data-blocker="0">
                    <p className="font-display text-2xl font-bold leading-snug text-text">
                      &ldquo;You don&apos;t ask. Not the way you should.&rdquo;
                    </p>
                    <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-text-muted">
                      83% of your satisfied clients will say yes to a testimonial if
                      you ask. Only 29% ever do. Not because they don&apos;t want
                      to. Because nobody made it easy to say yes.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="blocker-item" data-blocker="1">
                    <p className="font-display text-2xl font-bold leading-snug text-text">
                      &ldquo;It takes forever.&rdquo;
                    </p>
                    <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-text-muted">
                      You know you should be posting client results. But every
                      transformation post means opening Canva, hunting for a
                      template, dragging photos, typing numbers, writing a caption,
                      resizing for three platforms. Thirty to sixty minutes. For
                      something that disappears from a feed in 24 hours.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={300}>
                  <div className="blocker-item" data-blocker="2">
                    <p className="font-display text-2xl font-bold leading-snug text-text">
                      &ldquo;Your best results have no home.&rdquo;
                    </p>
                    <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-text-muted">
                      Your clients are hitting PRs, dropping dress sizes, getting
                      bloodwork back that shocks their doctor. Those moments happen
                      every week. But without a system to capture the photos, the
                      story, the numbers, they stay as memories. Great for your
                      client. Invisible to every prospect who needs to see them.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            }
            resolutions={
              <div className="mt-10 space-y-8 lg:mt-0">
                  <div data-resolution="0" className="rounded-2xl border-l-4 border-[oklch(55%_0.12_150)] bg-bg p-8 transition-opacity duration-150">
                    <div className="flex items-start gap-3">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-[oklch(45%_0.14_150)]">
                        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                      </svg>
                      <div>
                        <p className="font-display text-xl font-bold text-[oklch(45%_0.14_150)]">
                          A link asks for you.
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-text-muted">
                          Send a magic link after any milestone. Your client fills out a
                          simple form (their story, their words) on their own time.
                          No awkward conversation.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div data-resolution="1" className="rounded-2xl border-l-4 border-[oklch(62%_0.15_75)] bg-bg p-8 transition-opacity duration-150">
                    <div className="flex items-start gap-3">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-[oklch(48%_0.15_75)]">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                      <div>
                        <p className="font-display text-xl font-bold text-[oklch(48%_0.15_75)]">
                          Under two minutes, not sixty.
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-text-muted">
                          Enter the data once. Get cards, case study pages, quotes, and
                          gallery entries. Done.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div data-resolution="2" className="rounded-2xl border-l-4 border-primary bg-bg p-8 transition-opacity duration-150">
                    <div className="flex items-start gap-3">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-primary">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                      <div>
                        <p className="font-display text-xl font-bold text-primary">
                          Nothing gets lost. Everything gets used.
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-text-muted">
                          The photos, the metrics, the story — they go straight into a
                          case study, a card, and a gallery on your site. Every result
                          accounted for. None forgotten.
                        </p>
                      </div>
                    </div>
                  </div>
              </div>
            }
          />
        </div>
      </section>

      {/* ====== WHAT'S POSSIBLE ====== */}
      <section className="relative bg-bg mesh-gold px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              One transformation. Ten marketing assets.{" "}
              <span className="text-primary">
                Working for you around the clock.
              </span>
            </h2>
          </ScrollReveal>

          <div className="mt-8 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
            <ScrollReveal delay={100}>
              <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
                <p>
                  That client win you celebrated last week?{" "}
                  <strong className="text-text font-semibold">It doesn&apos;t make one Instagram post. It makes ten.</strong>
                </p>
                <p>
                  A LinkedIn carousel. An Instagram card. A Reel. A case study
                  page on your website. Three extracted quotes for your email
                  signature, your sales page, your DMs.
                  A gallery entry that
                  updates your website automatically.{" "}
                  <strong className="text-text font-semibold">All from one client&apos;s results.</strong>
                </p>
                <p>
                  The coaches filling their rosters right now aren&apos;t working
                  harder than you.
                  They&apos;re turning every client result into
                  marketing that runs without them.
                  On their website. In their email.{" "}
                  <strong className="text-text font-semibold">Across every platform. Twenty-four hours a day.</strong>
                </p>
              </div>
            </ScrollReveal>

            {/* Cards fan image */}
            <ScrollReveal animation="slide-in-right" delay={200} className="mt-10 flex justify-center lg:mt-0 lg:items-center">
              <Image
                src="/images/cards-fan.png"
                alt="Marketing cards fanned out"
                width={480}
                height={270}
                className="select-none"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== CAROUSEL (GREEN) ====== */}
      <section className="relative bg-bg mesh-blue px-6 py-28 lg:py-36">
        <div className="relative mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              The testimonial,{" "}
              <span className="text-primary">reimagined.</span>
            </h2>
            <p className="mt-4 text-lg text-text-muted">
              Transformation cards. Case study pages. Extracted quotes. A wall of
              love that updates itself. All from a single client entry.
            </p>
          </ScrollReveal>

          <div className="mt-12">
            <Carousel onItemClick={openModal} variant="light">
              <MockupPlaceholder
                assetType="Transformation Card"
                format="Instagram Square"
                dimensions="1080 × 1080"
                description="Before photo (left), After photo (right). Client 'Sarah K.' centered below. Metrics: -22 lbs | BF 28% → 19% | 12 weeks. Coach branding bar."
                badgeColor="coral"
                variant="dark"
                className="w-[300px] aspect-square lg:w-[340px]"
              />
              <MockupPlaceholder
                assetType="Case Study"
                format="Web Page"
                dimensions="Full Page"
                description="Hero image, 'From postpartum to pull-ups: Jess M.'s 16-week journey'. Metrics dashboard, before/after comparison, testimonial quote, weekly timeline."
                badgeColor="teal"
                variant="dark"
                className="w-[300px] aspect-square lg:w-[340px]"
              />
              <MockupPlaceholder
                assetType="Quote Card"
                format="Social Share"
                dimensions="1080 × 1080"
                description="Large quotation marks. 'I tried three trainers before Coach Rivera. This was the first time I actually saw my numbers change.' — Jess M. Coach branding."
                badgeColor="amber"
                variant="dark"
                className="w-[300px] aspect-square lg:w-[340px]"
              />
              <MockupPlaceholder
                assetType="Wall of Love"
                format="Embed Page"
                dimensions="Full Width"
                description="Grid of 6-8 transformation card thumbnails. Page header: '14 client transformations.' Aggregate stats bar. Filter controls."
                badgeColor="violet"
                variant="dark"
                className="w-[300px] aspect-square lg:w-[340px]"
              />
              <MockupPlaceholder
                assetType="Gallery Widget"
                format="Embeddable Block"
                dimensions="Responsive"
                description="Aggregate stats at top (avg weight lost, total transformations). Rotating transformation preview in center. 'View all →' link at bottom."
                badgeColor="sage"
                variant="dark"
                className="w-[300px] aspect-square lg:w-[340px]"
              />
            </Carousel>
          </div>
        </div>

        {/* Modal for expanded carousel items */}
        <MockupModal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
          {carouselModalContent[modalIndex]}
        </MockupModal>
      </section>

      {/* ====== HOW IT WORKS + CTA (GOLD) ====== */}
      <section id="waitlist" className="relative bg-bg mesh-green px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              Less time in Canva.{" "}
              <span className="text-primary">More time with clients.</span>
            </h2>
          </ScrollReveal>

          <div className="relative mt-14">
            {/* Connecting line behind steps (desktop) */}
            <div className="absolute top-8 left-[32px] right-[32px] hidden h-px border-t-2 border-dashed border-primary/20 lg:block" />

            <div className="grid gap-10 md:grid-cols-3">
              <ScrollReveal delay={100}>
                <div className="relative text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start">
                    <StepIcon step={1} />
                  </div>
                  <p className="mt-4 text-lg font-semibold text-text">
                    Enter your client&apos;s transformation.
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-text-muted">
                    Whatever you&apos;ve got—body comp, photos, measurements, a
                    testimonial—add what you have. Skip what you don&apos;t. Two
                    minutes.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="relative text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start">
                    <StepIcon step={2} />
                  </div>
                  <p className="mt-4 text-lg font-semibold text-text">
                    Your marketing library builds itself.
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-text-muted">
                    Structured case studies, extracted quotes, professional cards
                    in three formats: Instagram, Facebook, LinkedIn. Ready to use.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="relative text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start">
                    <StepIcon step={3} />
                  </div>
                  <p className="mt-4 text-lg font-semibold text-text">
                    Download. Embed. Share.
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-text-muted">
                    Cards download instantly. Case studies and your wall of love
                    embed on your site. Your domain, your brand, updating as you
                    add clients.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>

        {/* CTA area — same section, no break */}
        <div className="relative mx-auto mt-32 max-w-4xl">
          {/* Fox mascot - welcoming (absolute on desktop, inline on mobile) */}
          <div className="pointer-events-none absolute right-8 bottom-4 hidden lg:block">
            <Image src="/images/fox-cta.png" alt="" width={110} height={160} className="h-[140px] w-auto select-none" />
          </div>
          <ScrollReveal delay={100}>
            <div className="relative text-center">
              <p className="font-display text-[clamp(1.25rem,3vw,1.75rem)] font-bold text-text">
                Stop losing clients to coaches who show their work.
                <br />
                Start showing yours.
              </p>
              <div className="mx-auto mt-8 max-w-md">
                <WaitlistForm variant="light" />
                <p className="mt-3 text-sm text-text-muted">
                  We&apos;ll let you know the moment we launch.
                </p>
              </div>
              {/* Fox below form on mobile/tablet */}
              <div className="mt-6 flex justify-center lg:hidden">
                <Image src="/images/fox-cta.png" alt="" width={90} height={130} className="h-[110px] w-auto select-none" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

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

/* Carousel modal expanded content */
const carouselModalContent = [
  <MockupPlaceholder
    key="modal-card"
    assetType="Transformation Card"
    format="Instagram Square"
    dimensions="1080 × 1080"
    description="Before photo (left half), After photo (right half). Client name 'Sarah K.' centered below photos. Metrics row: -22 lbs | BF 28% → 19% | 12 weeks. Coach branding bar at bottom with logo area. Coral accent color on metrics. Clean, bold typography."
    badgeColor="coral"
    variant="dark"
    className="aspect-square w-full max-w-lg mx-auto"
  />,
  <MockupPlaceholder
    key="modal-study"
    assetType="Case Study"
    format="Web Page"
    dimensions="Full Scrollable Page"
    description="Hero image area at top. Headline: 'From postpartum to pull-ups: Jess M.'s 16-week journey'. Metrics dashboard: weight, body fat, strength gains. Before/after photo comparison section. Pull quote: 'I tried three trainers before Coach Rivera.' Weekly milestones timeline. Coach CTA footer with booking link."
    badgeColor="teal"
    variant="dark"
    className="aspect-[3/4] w-full max-w-lg mx-auto"
  />,
  <MockupPlaceholder
    key="modal-quote"
    assetType="Quote Card"
    format="Social Share"
    dimensions="1080 × 1080"
    description="Large decorative quotation marks at top. Quote text: 'I tried three trainers before Coach Rivera. This was the first time I actually saw my numbers change.' Attribution: Jess M., 16-week client. Result highlight: -22 lbs, BF 28% → 19%. Coach logo and branding at bottom."
    badgeColor="amber"
    variant="dark"
    className="aspect-square w-full max-w-lg mx-auto"
  />,
  <MockupPlaceholder
    key="modal-wall"
    assetType="Wall of Love"
    format="Embed Page"
    dimensions="Full Width, Scrollable"
    description="Page header: 'Coach Rivera's Client Transformations'. Aggregate stats bar: 14 transformations, avg -18 lbs, avg 12 weeks. Grid of 6-8 transformation card thumbnails with client photos, names, and headline metrics. Filter controls: by goal, by timeframe. Each card clickable for full case study."
    badgeColor="violet"
    variant="dark"
    className="aspect-[4/3] w-full max-w-2xl mx-auto"
  />,
  <MockupPlaceholder
    key="modal-gallery"
    assetType="Gallery Widget"
    format="Embeddable Block"
    dimensions="Responsive, ~400px tall"
    description="Compact embeddable widget for coach's homepage or sidebar. Top: aggregate stats (28 transformations, 4.9★ avg rating). Center: rotating transformation preview showing current client photo, name, headline result. Bottom: 'View all transformations →' link. Fits in any website sidebar or section."
    badgeColor="sage"
    variant="dark"
    className="aspect-[4/3] w-full max-w-2xl mx-auto"
  />,
];
