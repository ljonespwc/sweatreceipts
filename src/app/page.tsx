import Nav from "@/components/nav";
import WaitlistForm from "@/components/waitlist-form";
import ScrollReveal from "@/components/scroll-reveal";
import Carousel from "@/components/carousel";
import StatCounter from "@/components/stat-counter";
import WipeSection from "@/components/wipe-section";

export default function Home() {
  return (
    <>
      <Nav />

      {/* ====== HERO ====== */}
      <section className="relative flex min-h-screen flex-col items-center justify-center bg-bg px-6 pt-20 pb-16 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-[family-name:var(--font-bricolage)] text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-text">
            You&apos;ve got the receipts.
            <br />
            Now show them.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-muted">
            Your clients are getting real results. SweatReceipts turns their
            data—body comp, photos, testimonials—into professional cards, case
            studies, and showcase pages. One entry. A full marketing library.
          </p>
          <div id="waitlist" className="mx-auto mt-10 max-w-md">
            <WaitlistForm variant="light" />
            <p className="mt-3 text-sm text-text-muted">
              Free to join. Be first when we launch.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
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
      </section>

      {/* ====== STATS (DARK) ====== */}
      <section className="bg-bg-dark px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-text-on-dark">
              <StatCounter value={83} />
              {" "}of your happy clients would hand you a testimonial.
              <br />
              <span className="text-primary">
                Only <StatCounter value={29} /> ever get asked.
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="mt-10 max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted-on-dark">
              <p>
                That gap isn&apos;t a gratitude problem. It&apos;s a systems
                problem.
              </p>
              <p>
                And the cost of ignoring it is steep. Testimonials lift landing
                page conversion by 34%. Before/after imagery lifts it 83%.
                Testimonials with actual numbers in them—&ldquo;lost 22 lbs in
                12 weeks&rdquo; instead of &ldquo;great coach!&rdquo;—close 61%
                more deals.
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
      </section>

      {/* ====== WHY FITNESS ====== */}
      <section className="bg-bg px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-text">
              In fitness, proof isn&apos;t decoration.{" "}
              <span className="text-primary">It&apos;s the whole business.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="mt-10 max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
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

          <ScrollReveal delay={200}>
            <blockquote className="mt-12 rounded-2xl bg-primary-light px-8 py-8">
              <p className="text-lg leading-relaxed text-text">
                Coaches who showcase structured proof convert at{" "}
                <strong className="text-primary font-bold">34–40%</strong>.
                Coaches who don&apos;t?{" "}
                <strong className="font-bold">10–20%</strong>. Same leads. Same
                effort. Two to three times the revenue.
              </p>
              <p className="mt-4 text-text-muted">
                The difference isn&apos;t your programming. It isn&apos;t your
                prices. It&apos;s whether a prospect can{" "}
                <em>see</em> what you actually do.
              </p>
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      {/* ====== YOUR MATERIAL IS GOLD ====== */}
      <section className="bg-surface px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-text">
              You already have what every other industry{" "}
              <span className="text-primary">wants.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="mt-10 max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
              <p>
                A SaaS company gets &ldquo;great software, highly
                recommend.&rdquo;
              </p>
              <p className="text-text font-medium text-xl">
                You get a woman in tears—happy tears—because she finally fits
                into her wedding dress.
              </p>
              <p>Those aren&apos;t the same thing.</p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="mt-10 text-lg text-text-muted">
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
                  <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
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
      </section>

      {/* ====== WHAT'S POSSIBLE ====== */}
      <section className="bg-bg px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-text">
              One transformation. Ten marketing assets.{" "}
              <span className="text-primary">
                Working for you around the clock.
              </span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="mt-10 max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
              <p>
                That single client result you just read about? It doesn&apos;t
                make one Instagram post. It makes ten.
              </p>
              <p>
                A LinkedIn carousel. An Instagram card. A Reel. A case study
                page on your website. Three extracted quotes for your email
                signature, your sales page, your DMs. A gallery entry that
                updates your website automatically. All from one client&apos;s
                results.
              </p>
              <p>
                Case studies built as stories are 22 times more memorable than
                raw facts. And systematic repurposing—same asset, reformatted
                for each platform—boosts reach by 300%.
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
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-text">
              Three things standing between you and{" "}
              <span className="text-primary">more clients.</span>
            </h2>
          </ScrollReveal>

          <WipeSection
            blockers={
              <div className="mt-14 space-y-12">
                <ScrollReveal delay={100}>
                  <div className="blocker-item">
                    <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-text">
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
                    <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-text">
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
                    <p className="font-[family-name:var(--font-bricolage)] text-2xl font-bold text-text">
                      &ldquo;Your best results have no home.&rdquo;
                    </p>
                    <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-text-muted">
                      Your clients are hitting PRs, dropping dress sizes, getting
                      bloodwork back that shocks their doctor. Those moments happen
                      every week. But without a system to capture them—the photos,
                      the story, the numbers—they stay as memories. Great for your
                      client. Invisible to every prospect who needs to see them.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            }
            transition={
              <ScrollReveal animation="wipe-trigger" delay={100}>
                <p className="mt-20 text-center font-[family-name:var(--font-bricolage)] text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold text-text">
                  What if all three disappeared?
                </p>
              </ScrollReveal>
            }
            resolutions={
              <div className="mt-14 space-y-10">
                <ScrollReveal animation="resolution-card" delay={200}>
                  <div className="rounded-2xl bg-bg p-8">
                    <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-primary">
                      A link asks for you.
                    </p>
                    <p className="mt-2 text-lg text-text-muted">
                      Send a magic link after any milestone. Your client fills out a
                      simple form—photos, their story, permission—on their own time.
                      No awkward conversation.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="resolution-card" delay={400}>
                  <div className="rounded-2xl bg-bg p-8">
                    <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-primary">
                      Under two minutes, not sixty.
                    </p>
                    <p className="mt-2 text-lg text-text-muted">
                      Enter the data once. Get cards, case study pages, quotes, and
                      gallery entries. Done.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal animation="resolution-card" delay={600}>
                  <div className="rounded-2xl bg-bg p-8">
                    <p className="font-[family-name:var(--font-bricolage)] text-xl font-bold text-primary">
                      Every result gets a home.
                    </p>
                    <p className="mt-2 text-lg text-text-muted">
                      Your client adds the photos, the story, the numbers. It
                      becomes a case study, a card, a quote—something that works for
                      you long after the session ends.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            }
          />
        </div>
      </section>

      {/* ====== CAROUSEL (DARK) ====== */}
      <section className="bg-bg-dark px-0 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="px-6 font-[family-name:var(--font-bricolage)] text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-text-on-dark lg:px-0">
              This is what your clients&apos; results{" "}
              <span className="text-primary">could look like.</span>
            </h2>
            <p className="mt-4 px-6 text-lg text-text-muted-on-dark lg:px-0">
              Transformation cards. Case study pages. Extracted quotes. A wall of
              love that updates itself. All from a single client entry.
            </p>
          </ScrollReveal>

          <div className="mt-12">
            <Carousel>
              <MockupCard
                type="Transformation Card"
                title="Sarah K."
                subtitle="12 weeks · Lost 22 lbs · Body fat 28% → 19%"
                accent="coral"
              />
              <MockupCard
                type="Case Study"
                title="From postpartum to pull-ups"
                subtitle="Jess M.'s 16-week journey"
                accent="teal"
              />
              <MockupCard
                type="Quote Card"
                title={`"I tried three trainers before Coach Rivera. This was the first time I actually saw my numbers change."`}
                subtitle="— Jess M."
                accent="amber"
              />
              <MockupCard
                type="Wall of Love"
                title="14 client transformations"
                subtitle="One page. Always current."
                accent="violet"
              />
            </Carousel>
          </div>
        </div>
      </section>

      {/* ====== HOW IT WORKS (LIGHT) ====== */}
      <section className="bg-bg px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-bricolage)] text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight text-text">
              Built for coaches who&apos;d rather{" "}
              <span className="text-primary">coach than design.</span>
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            <ScrollReveal delay={100}>
              <div>
                <span className="font-[family-name:var(--font-bricolage)] text-4xl font-extrabold text-primary">
                  1
                </span>
                <p className="mt-3 text-lg font-semibold text-text">
                  Enter your client&apos;s transformation.
                </p>
                <p className="mt-2 text-text-muted">
                  Whatever you&apos;ve got—body comp, photos, measurements, a
                  testimonial. Add what you have. Skip what you don&apos;t. Two
                  minutes.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div>
                <span className="font-[family-name:var(--font-bricolage)] text-4xl font-extrabold text-primary">
                  2
                </span>
                <p className="mt-3 text-lg font-semibold text-text">
                  Your marketing library builds itself.
                </p>
                <p className="mt-2 text-text-muted">
                  Structured case studies, extracted quotes, professional cards
                  in three formats—Instagram, Stories, LinkedIn. Ready to use.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div>
                <span className="font-[family-name:var(--font-bricolage)] text-4xl font-extrabold text-primary">
                  3
                </span>
                <p className="mt-3 text-lg font-semibold text-text">
                  Download. Embed. Share.
                </p>
                <p className="mt-2 text-text-muted">
                  Cards download instantly. Case studies and your wall of love
                  embed on your site—your domain, your brand, updating as you
                  add clients.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== FINAL CTA (DARK) ====== */}
      <section className="bg-bg-dark px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal delay={100}>
            <div className="text-center">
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
      <footer className="bg-bg-dark px-6 py-8 text-center text-sm text-text-muted-on-dark">
        &copy; 2026 SweatReceipts. All rights reserved.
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

function MockupCard({
  type,
  title,
  subtitle,
  accent,
}: {
  type: string;
  title: string;
  subtitle: string;
  accent: "coral" | "teal" | "amber" | "violet";
}) {
  const accentColors = {
    coral: "from-[oklch(62%_0.2_25)] to-[oklch(55%_0.18_35)]",
    teal: "from-[oklch(62%_0.12_180)] to-[oklch(55%_0.1_195)]",
    amber: "from-[oklch(72%_0.15_75)] to-[oklch(65%_0.13_85)]",
    violet: "from-[oklch(55%_0.18_290)] to-[oklch(48%_0.16_300)]",
  };

  return (
    <div className="w-[320px] shrink-0 overflow-hidden rounded-2xl bg-surface-dark lg:w-[380px]">
      {/* Accent gradient bar */}
      <div className={`h-40 bg-gradient-to-br ${accentColors[accent]}`}>
        <div className="flex h-full flex-col justify-end p-6">
          <span className="inline-block rounded-full bg-black/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/80">
            {type}
          </span>
        </div>
      </div>
      {/* Content */}
      <div className="p-6">
        <p className="font-[family-name:var(--font-bricolage)] text-lg font-bold leading-snug text-text-on-dark">
          {title}
        </p>
        <p className="mt-2 text-sm text-text-muted-on-dark">{subtitle}</p>
      </div>
    </div>
  );
}
