"use client";

import { useState } from "react";
import Nav from "@/components/nav";
import WaitlistForm from "@/components/waitlist-form";
import ScrollReveal from "@/components/scroll-reveal";
import Carousel from "@/components/carousel";
import StatCounter from "@/components/stat-counter";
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

      {/* ====== HERO ====== */}
      <section className="relative flex min-h-screen items-center bg-bg px-6 pt-20 pb-16">
        <div className="mx-auto w-full max-w-6xl lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
          {/* Left: copy + form */}
          <div className="max-w-xl">
            <h1 className="font-[family-name:var(--font-bricolage)] text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-text">
              You&apos;ve got the receipts.
              <br />
              Now show them.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-text-muted">
              Your clients are getting real results. SweatReceipts takes what
              you already collect (body comp, photos, testimonials) and turns it
              into professional cards, case studies, and showcase pages. One
              entry. A full marketing library.
            </p>
            <div id="waitlist" className="mt-10 max-w-md">
              <WaitlistForm variant="light" />
              <p className="mt-3 text-sm text-text-muted">
                Free to join. Be first when we launch.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ScrollReveal animation="stat-reveal" delay={200}>
                <StatBadge number="92%" label="read testimonials before buying" />
              </ScrollReveal>
              <ScrollReveal animation="stat-reveal" delay={350}>
                <StatBadge number="34%" label="conversion lift from testimonials" />
              </ScrollReveal>
              <ScrollReveal animation="stat-reveal" delay={500}>
                <StatBadge number="83%" label="boost from before/after imagery" />
              </ScrollReveal>
            </div>
          </div>

          {/* Right: hero mockup */}
          <ScrollReveal animation="slide-in-right" delay={300} className="mt-12 flex justify-center lg:mt-0">
            <div className="relative">
              <div className="absolute -inset-8 rounded-3xl bg-[radial-gradient(ellipse_at_center,oklch(62%_0.2_25/0.08),transparent)]" />
              <MockupPlaceholder
                assetType="Transformation Card"
                format="Instagram Square"
                dimensions="1080 × 1080"
                description="Before/after photos side by side. Client name 'Sarah K.', metrics: -22 lbs, body fat 28% → 19%, 12-week timeframe. Coach branding at bottom."
                badgeColor="coral"
                className="relative w-[320px] aspect-square shadow-xl shadow-primary/10 lg:w-[380px] lg:rotate-2 lg:hover:rotate-0 transition-transform duration-500"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ====== STATS (DARK) ====== */}
      <section className="relative bg-bg-dark px-6 py-28 lg:py-36">
        <div className="glow-coral absolute inset-0 pointer-events-none" />
        <div className="relative mx-auto max-w-5xl lg:grid lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
          {/* Left: stats copy */}
          <div>
            <ScrollReveal>
              <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text-on-dark">
                <StatCounter value={83} />
                {" "}of your happy clients would hand you a testimonial.
                <br />
                <span className="text-primary bg-primary/15 px-1.5 rounded-sm">
                  Only <StatCounter value={29} /> ever get asked.
                </span>
              </h2>
            </ScrollReveal>

            {/* Decorative accent line */}
            <div className="my-8 h-px max-w-xs bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

            <ScrollReveal delay={100}>
              <div className="max-w-[65ch] space-y-5 text-lg leading-[1.7] text-text-muted-on-dark">
                <p>
                  That gap isn&apos;t a gratitude problem. It&apos;s a systems
                  problem.
                </p>
                <p>
                  And the cost of ignoring it is steep. Testimonials lift landing
                  page conversion by 34%. Before/after imagery lifts it 83%.
                  Testimonials with actual numbers close 61% more deals.
                  &ldquo;Lost 22 lbs in 12 weeks&rdquo; instead of &ldquo;great
                  coach!&rdquo;
                </p>
                <p>
                  270% higher purchase likelihood when reviews are present. 92% of
                  buyers read them before spending a dollar. 88% trust a
                  stranger&apos;s review as much as a friend&apos;s
                  recommendation.
                </p>
                <p>
                  Most industries treat testimonials as decoration. A nice logo
                  wall. A quote in the footer.
                </p>
                <p className="text-text-on-dark font-semibold text-xl">
                  Fitness is different.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: case study mockup */}
          <ScrollReveal animation="slide-in-right" delay={200} className="mt-10 hidden lg:mt-0 lg:block">
            <MockupPlaceholder
              assetType="Case Study"
              format="Web Page"
              dimensions="Full Page"
              description="Client hero photo, 'Sarah K.'s 12-Week Journey', metrics progression chart, before/after comparison, pull quote, weekly milestones timeline. Coach branding header."
              badgeColor="teal"
              variant="dark"
              className="w-[280px] aspect-[3/4]"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* ====== WHY FITNESS ====== */}
      <section className="bg-bg px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-16">
          {/* Left: copy */}
          <div>
            <ScrollReveal>
              <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
                In fitness, proof isn&apos;t decoration.{" "}
                <span className="text-primary bg-primary/10 px-1.5 rounded-sm">It&apos;s the whole business.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="mt-8 max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
                <p>
                  Half of all new fitness revenue comes from word of mouth.
                  Referred clients stay 37% longer and spend 16% more. But 82% of
                  wellness buyers have moved past &ldquo;just trust me&rdquo;
                  marketing. They want proof.
                </p>
                <p>
                  Your prospects have been burned before. Other coaches, other
                  programs, other promises that didn&apos;t deliver. By the time
                  they find you, they&apos;re skeptical of everyone—even the
                  coaches who actually get results. The only thing that cuts
                  through? Someone who looks like them, who started where they
                  started, with numbers that tell the real story.
                </p>
                <p className="text-text font-semibold text-xl">
                  That&apos;s a testimonial. That&apos;s a receipt.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: quote card mockup */}
          <ScrollReveal animation="slide-in-right" delay={200} className="mt-10 flex justify-center lg:mt-0">
            <div className="relative">
              <div className="glass-glow-light pointer-events-none absolute -inset-8 rounded-3xl" />
              <MockupPlaceholder
                assetType="Quote Card"
                format="Social Share"
                dimensions="1080 × 1080"
                description="Large quotation marks. 'I tried three trainers before Coach Rivera. This was the first time I actually saw my numbers change.' Attribution: Jess M., 16-week client. Coach branding at bottom."
                badgeColor="amber"
                className="relative w-[280px] aspect-square lg:w-[340px]"
              />
            </div>
          </ScrollReveal>
        </div>

        {/* Full-width blockquote below the two columns */}
        <ScrollReveal delay={200}>
          <blockquote className="mx-auto mt-12 max-w-5xl rounded-2xl border-l-4 border-primary bg-primary-light px-8 py-8">
            <p className="text-lg leading-relaxed text-text">
              Coaches who showcase structured proof convert at{" "}
              <strong className="text-primary font-bold">34–40%</strong>.
              Coaches who don&apos;t?{" "}
              <strong className="font-bold">10–20%</strong>. Same leads. Same
              effort. Two to three times the revenue.
            </p>
            <p className="mt-4 text-base text-text-muted">
              The difference isn&apos;t your programming. It isn&apos;t your
              prices. It&apos;s whether a prospect can{" "}
              <em>see</em> what you actually do.
            </p>
          </blockquote>
        </ScrollReveal>
      </section>

      {/* ====== YOUR MATERIAL IS GOLD ====== */}
      <section className="bg-surface px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              You already have what every other industry{" "}
              <span className="text-primary bg-primary/10 px-1.5 rounded-sm">wants.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="mt-10 max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
              <p>
                A SaaS company gets &ldquo;great software, highly
                recommend.&rdquo;
              </p>
              <p className="text-text font-semibold text-xl">
                You get a woman in tears—happy tears—because she finally fits
                into her wedding dress.
              </p>
              <p>Those aren&apos;t the same thing.</p>
            </div>
          </ScrollReveal>

          {/* Bullet list + Stories mockup side by side */}
          <div className="mt-10 lg:grid lg:grid-cols-[1fr_auto] lg:items-start lg:gap-12">
            <div>
              <ScrollReveal delay={200}>
                <p className="text-lg text-text-muted">
                  On a random Tuesday, one of your clients hands you:
                </p>
                <ul className="mt-6 space-y-4">
                  {[
                    "A 40-pound squat PR, logged week by week",
                    "4% body fat dropped, measured three different ways",
                    "Before and after photos, 90 days apart",
                    "An 84-day habit streak that didn't break once",
                    "A resting heart rate down 12 bpm",
                    'A 7am text: "I cried in the dressing room today"',
                    'A spouse who messages you: "I have my wife back"',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-1.5 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-primary shadow-[0_0_6px_oklch(62%_0.2_25/0.4)]" />
                      <span className="text-lg text-text">{item}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="mt-10 max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
                  <p>
                    That&apos;s more hard proof than a B2B company gets from a whole
                    quarter of customers.
                  </p>
                  <p>
                    And where does it go? Camera roll. Voxer thread. Google Doc
                    nobody opens. A text buried under nine newer ones by Friday.
                  </p>
                  <p className="text-text font-semibold">
                    Capture the win, and it sells for you long after the session
                    ends.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Stories mockup */}
            <ScrollReveal animation="slide-in-right" delay={300} className="mt-10 hidden lg:mt-0 lg:flex lg:justify-center">
              <div className="relative">
                <div className="glass-glow-light pointer-events-none absolute -inset-8 rounded-3xl" />
                <MockupPlaceholder
                  assetType="Transformation Card"
                  format="Stories"
                  dimensions="1080 × 1920"
                  description="Full-height layout. Before/after photos stacked vertically, client name, metrics: -22 lbs, BF 28% → 19%, Squat PR +40 lbs. Swipe-up CTA. Coach branding."
                  badgeColor="coral"
                  className="relative w-[220px] aspect-[9/16] lg:rotate-1 lg:hover:rotate-0 transition-transform duration-500"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== WHAT'S POSSIBLE ====== */}
      <section className="bg-bg px-6 py-28 lg:py-36">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              One transformation. Ten marketing assets.{" "}
              <span className="text-primary bg-primary/10 px-1.5 rounded-sm">
                Working for you around the clock.
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <p className="mt-6 max-w-[65ch] text-lg leading-relaxed text-text-muted">
              That single client result you just read about? It doesn&apos;t
              make one Instagram post. It makes ten.
            </p>
          </ScrollReveal>

          {/* 5-asset type showcase grid */}
          <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-5 lg:gap-6">
            <ScrollReveal delay={100}>
              <MockupPlaceholder
                assetType="Transformation Card"
                dimensions="1080 × 1080"
                description="IG Square. Before/after + metrics."
                badgeColor="coral"
                className="aspect-square"
              />
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <MockupPlaceholder
                assetType="Case Study"
                dimensions="Full Page"
                description="Story, photos, metrics timeline."
                badgeColor="teal"
                className="aspect-[3/4]"
              />
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <MockupPlaceholder
                assetType="Quote Card"
                dimensions="1080 × 1080"
                description="Extracted quote, social-ready."
                badgeColor="amber"
                className="aspect-square"
              />
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <MockupPlaceholder
                assetType="Wall of Love"
                dimensions="Embed Page"
                description="Multiple transformations, one page."
                badgeColor="violet"
                className="aspect-[4/3]"
              />
            </ScrollReveal>
            <ScrollReveal delay={500} className="col-span-2 lg:col-span-1">
              <MockupPlaceholder
                assetType="Gallery Widget"
                dimensions="Embeddable"
                description="Stats + rotating results block."
                badgeColor="sage"
                className="aspect-[4/3]"
              />
            </ScrollReveal>
          </div>

          {/* Remaining body copy */}
          <ScrollReveal delay={200}>
            <div className="mx-auto mt-16 max-w-3xl space-y-5 text-lg leading-relaxed text-text-muted">
              <p>
                A LinkedIn carousel. An Instagram card. A Reel. A case study
                page on your website. Three extracted quotes for your email
                signature, your sales page, your DMs. A gallery entry that
                updates your website automatically. All from one client&apos;s
                results.
              </p>
              <p>
                Case studies built as stories are 22 times more memorable than
                raw facts. Systematic repurposing boosts reach by 300%. Same
                asset, reformatted for each platform.
              </p>
              <p>
                The coaches filling their rosters right now aren&apos;t working
                harder than you. They&apos;re turning every client result into
                marketing that runs without them. On their website. In their
                email. Across every platform. Twenty-four hours a day.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ====== THREE BLOCKERS ====== */}
      <section className="bg-surface px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              Three things standing between you and{" "}
              <span className="text-primary bg-primary/10 px-1.5 rounded-sm">more clients.</span>
            </h2>
          </ScrollReveal>

          <WipeSection
            transition={
              <ScrollReveal animation="wipe-trigger" delay={100}>
                <p className="mt-14 text-center font-[family-name:var(--font-bricolage)] text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-text">
                  What if all three disappeared?
                </p>
              </ScrollReveal>
            }
            blockers={
              <div className="space-y-10">
                <ScrollReveal delay={100}>
                  <div className="blocker-item">
                    <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold leading-snug text-text">
                      &ldquo;You don&apos;t ask. At least not on purpose.&rdquo;
                    </p>
                    <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-text-muted">
                      83% of your satisfied clients will say yes to a testimonial if
                      you ask. Only 29% ever do. Not because they don&apos;t want
                      to. Because nobody made it easy to say yes.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="blocker-item">
                    <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold leading-snug text-text">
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
                  <div className="blocker-item">
                    <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold leading-snug text-text">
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
                <ScrollReveal animation="resolution-card" delay={200}>
                  <div className="rounded-2xl border-l-4 border-primary bg-bg p-8">
                    <div className="flex items-start gap-3">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-primary">
                        <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                        <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
                      </svg>
                      <div>
                        <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-primary">
                          A link asks for you.
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-text-muted">
                          Send a magic link after any milestone. Your client fills out a
                          simple form (photos, their story, permission) on their own time.
                          No awkward conversation.
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="resolution-card" delay={400}>
                  <div className="rounded-2xl border-l-4 border-primary bg-bg p-8">
                    <div className="flex items-start gap-3">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-primary">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                      <div>
                        <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-primary">
                          Under two minutes, not sixty.
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-text-muted">
                          Enter the data once. Get cards, case study pages, quotes, and
                          gallery entries. Done.
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="resolution-card" delay={600}>
                  <div className="rounded-2xl border-l-4 border-primary bg-bg p-8">
                    <div className="flex items-start gap-3">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-primary">
                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                      </svg>
                      <div>
                        <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-primary">
                          Every result gets a home.
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-text-muted">
                          Your client adds the photos, the story, the numbers. It
                          becomes a case study, a card, a quote—something that works for
                          you long after the session ends.
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            }
          />
        </div>
      </section>

      {/* ====== CAROUSEL (DARK) ====== */}
      <section className="relative bg-bg-dark px-0 py-28 lg:py-36">
        <div className="glow-coral absolute inset-0 pointer-events-none" />
        <div className="relative mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="px-6 font-[family-name:var(--font-bricolage)] text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text-on-dark lg:px-0">
              This is what your clients&apos; results{" "}
              <span className="text-primary bg-primary/15 px-1.5 rounded-sm">could look like.</span>
            </h2>
            <p className="mt-4 px-6 text-lg text-text-muted-on-dark lg:px-0">
              Transformation cards. Case study pages. Extracted quotes. A wall of
              love that updates itself. All from a single client entry.
            </p>
          </ScrollReveal>

          <div className="mt-12">
            <Carousel onItemClick={openModal}>
              <MockupPlaceholder
                assetType="Transformation Card"
                format="Instagram Square"
                dimensions="1080 × 1080"
                description="Before photo (left), After photo (right). Client 'Sarah K.' centered below. Metrics: -22 lbs | BF 28% → 19% | 12 weeks. Coach branding bar."
                badgeColor="coral"
                variant="dark"
                className="w-[320px] aspect-[4/5] lg:w-[380px]"
              />
              <MockupPlaceholder
                assetType="Case Study"
                format="Web Page"
                dimensions="Full Page"
                description="Hero image, 'From postpartum to pull-ups: Jess M.'s 16-week journey'. Metrics dashboard, before/after comparison, testimonial quote, weekly timeline."
                badgeColor="teal"
                variant="dark"
                className="w-[320px] aspect-[3/4] lg:w-[380px]"
              />
              <MockupPlaceholder
                assetType="Quote Card"
                format="Social Share"
                dimensions="1080 × 1080"
                description="Large quotation marks. 'I tried three trainers before Coach Rivera. This was the first time I actually saw my numbers change.' — Jess M. Coach branding."
                badgeColor="amber"
                variant="dark"
                className="w-[320px] aspect-square lg:w-[380px]"
              />
              <MockupPlaceholder
                assetType="Wall of Love"
                format="Embed Page"
                dimensions="Full Width"
                description="Grid of 6-8 transformation card thumbnails. Page header: '14 client transformations.' Aggregate stats bar. Filter controls."
                badgeColor="violet"
                variant="dark"
                className="w-[320px] aspect-[4/3] lg:w-[380px]"
              />
              <MockupPlaceholder
                assetType="Gallery Widget"
                format="Embeddable Block"
                dimensions="Responsive"
                description="Aggregate stats at top (avg weight lost, total transformations). Rotating transformation preview in center. 'View all →' link at bottom."
                badgeColor="sage"
                variant="dark"
                className="w-[320px] aspect-[4/3] lg:w-[380px]"
              />
            </Carousel>
          </div>
        </div>

        {/* Modal for expanded carousel items */}
        <MockupModal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
          {carouselModalContent[modalIndex]}
        </MockupModal>
      </section>

      {/* ====== HOW IT WORKS (LIGHT) ====== */}
      <section className="bg-bg px-6 py-20 lg:py-28">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              Built for coaches who&apos;d rather{" "}
              <span className="text-primary bg-primary/10 px-1.5 rounded-sm">coach than design.</span>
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
                    Whatever you&apos;ve got: body comp, photos, measurements, a
                    testimonial. Add what you have. Skip what you don&apos;t. Two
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
                    in three formats: Instagram, Stories, LinkedIn. Ready to use.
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
      </section>

      {/* ====== FINAL CTA (DARK) ====== */}
      <section className="relative bg-bg-dark px-6 py-16 lg:py-24">
        <div className="glow-coral absolute inset-0 pointer-events-none" />
        <div className="relative mx-auto max-w-4xl">
          <ScrollReveal delay={100}>
            <div className="relative text-center">
              {/* Flanking mockups (desktop only) */}
              <div className="pointer-events-none absolute -left-20 top-1/2 hidden -translate-y-1/2 lg:block">
                <MockupPlaceholder
                  assetType="Card"
                  dimensions="1080²"
                  description="Transformation card preview"
                  badgeColor="coral"
                  variant="dark"
                  className="w-[180px] aspect-square -rotate-6 opacity-40 blur-[1px]"
                />
              </div>
              <div className="pointer-events-none absolute -right-20 top-1/2 hidden -translate-y-1/2 lg:block">
                <MockupPlaceholder
                  assetType="Quote"
                  dimensions="1080²"
                  description="Quote card preview"
                  badgeColor="amber"
                  variant="dark"
                  className="w-[180px] aspect-square rotate-6 opacity-40 blur-[1px]"
                />
              </div>

              {/* Accent line */}
              <div className="mx-auto mb-8 h-px w-[200px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

              <p className="font-[family-name:var(--font-bricolage)] text-[clamp(1.25rem,3vw,1.75rem)] font-bold text-text-on-dark">
                Your clients&apos; results deserve better than a Canva
                template.
                <br />
                Be the first to give them that.
              </p>
              <div className="mx-auto mt-8 max-w-md">
                <WaitlistForm variant="dark" />
                <p className="mt-3 text-sm text-text-muted-on-dark">
                  Free. No credit card. We&apos;ll let you know the moment we
                  launch.
                </p>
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

/* ====== Sub-components ====== */

function StatBadge({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-[family-name:var(--font-bricolage)] text-2xl font-extrabold text-primary">
        {number}
      </span>
      <span className="text-sm text-text-muted">{label}</span>
    </div>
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
