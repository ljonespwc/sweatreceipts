"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/nav";
import ScrollReveal from "@/components/scroll-reveal";
import Carousel from "@/components/carousel";
import WipeSection from "@/components/wipe-section";
import MockupPlaceholder from "@/components/mockup-placeholder";
import MockupModal from "@/components/mockup-modal";
import StepIcon from "@/components/step-icon";
import FounderLetter from "@/components/founder-letter";
import FreeAccessModal from "@/components/free-tools/free-access-modal";
import CarouselCardPicker from "@/components/carousel-card-picker";
import CarouselBrowserFrame from "@/components/carousel-browser-frame";
import TransformationCard, {
  cardThemes,
} from "@/components/mockups/transformation-card";
import QuoteCard, { quoteThemes } from "@/components/mockups/quote-card";
import CaseStudyPage from "@/components/mockups/case-study-page";
import WallOfLovePage from "@/components/mockups/wall-of-love-page";
import ThemePicker from "@/components/mockups/theme-picker";
import {
  coachFixture,
  jessFixture,
  wallClientsFixture,
} from "@/components/mockups/fixtures";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);

  // Independent theme state per hosted-page modal so the user's choice
  // in one doesn't leak to the other.
  const [caseStudyThemeSlug, setCaseStudyThemeSlug] = useState("sage");
  const [wallThemeSlug, setWallThemeSlug] = useState("sage");
  const caseStudyTheme =
    cardThemes.find((t) => t.slug === caseStudyThemeSlug) ?? cardThemes[0];
  const wallTheme =
    cardThemes.find((t) => t.slug === wallThemeSlug) ?? cardThemes[0];
  const MOCKUP_SECTION_PAD_X = "clamp(20px, 5vw, 80px)";

  function openModal(index: number) {
    setModalIndex(index);
    setModalOpen(true);
  }

  /* Carousel modal expanded content — order matches the carousel
     tile order: Wall → Transformation → Case Study → Quote. Cards
     render in a swatch picker; hosted pages render inside a simulated
     browser frame with the ThemePicker below so it's the last thing
     the user scrolls to. */
  const modalContent = [
    <div key="modal-wall">
      <CarouselBrowserFrame
        url="riverastrength.com/results"
        faviconText="R"
      >
        <WallOfLovePage
          coach={coachFixture}
          clients={wallClientsFixture}
          theme={wallTheme}
        />
      </CarouselBrowserFrame>
      <div style={{ marginTop: 24 }}>
        <ThemePicker
          themes={cardThemes}
          selectedSlug={wallThemeSlug}
          onSelect={setWallThemeSlug}
          labelSuffix="Demo photo"
          sectionPaddingX={MOCKUP_SECTION_PAD_X}
        />
      </div>
    </div>,
    <CarouselCardPicker
      key="modal-card"
      mockup={TransformationCard}
      themes={cardThemes}
      defaultSlug="sage"
      coach={coachFixture}
      client={jessFixture}
      caption="Instagram Square · 1080 × 1080"
      labelSuffix="Demo photos"
    />,
    <div key="modal-study">
      <CarouselBrowserFrame
        url="riverastrength.com/success/jess-m"
        faviconText="R"
      >
        <CaseStudyPage
          coach={coachFixture}
          client={jessFixture}
          theme={caseStudyTheme}
        />
      </CarouselBrowserFrame>
      <div style={{ marginTop: 24 }}>
        <ThemePicker
          themes={cardThemes}
          selectedSlug={caseStudyThemeSlug}
          onSelect={setCaseStudyThemeSlug}
          labelSuffix="Demo photos"
          sectionPaddingX={MOCKUP_SECTION_PAD_X}
        />
      </div>
    </div>,
    <CarouselCardPicker
      key="modal-quote"
      mockup={QuoteCard}
      themes={quoteThemes}
      defaultSlug="sage"
      coach={coachFixture}
      client={jessFixture}
      caption="Instagram Square · 1080 × 1080"
    />,
  ];

  // Hosted-page modals (Wall, Case Study) need the wider shell.
  // In the current order those sit at indices 0 and 2.
  const modalSize =
    modalIndex === 0 || modalIndex === 2 ? "wide" : "default";

  return (
    <>
      <Nav showFox />

      {/* ====== HERO (stats-led) ====== */}
      <section className="relative overflow-hidden bg-bg mesh-blue px-6 pt-40 pb-16 lg:pt-48 lg:pb-20">
        <div className="mx-auto w-full max-w-5xl">
          <h1 className="break-words font-display text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-text">
            83% of happy clients would gladly give a testimonial.
            <br />
            <span className="text-primary">
              Only 29% are ever asked.
            </span>
          </h1>

          {/* Decorative accent line */}
          <div className="my-8 h-px max-w-xs bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

          {/* Body copy + mockup side by side */}
          <div className="lg:flex lg:items-center lg:gap-6">
            <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
              <p>
                It&apos;s not that you don&apos;t want to ask.{" "}
                <strong className="text-text font-semibold">It&apos;s that there&apos;s no easy way to do it.</strong>
              </p>
              <p>
                When do you ask? Mid-program feels pushy. At the end, your
                client has already forgotten half of what happened. What do
                you ask for: their words, their numbers, their photos?
              </p>
              <p>
                And how do you turn any of it into something worth posting?
                Most coaches don&apos;t get past the first question.
              </p>
              <p className="text-text font-semibold text-xl">
                Fitness testimonials are different.
              </p>
              <div className="pt-1">
                <a
                  href="#free-tools"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-sm transition-colors hover:border-primary/60 hover:bg-primary-light"
                >
                  Try the free tools
                  <span aria-hidden>↓</span>
                </a>
              </div>
            </div>

            {/* Right: coaching checklist */}
            <ScrollReveal animation="slide-in-right" delay={300} className="mt-12 flex justify-center lg:mt-0 lg:block">
              <Image src="/images/checklist-notebook.png" alt="Coaching checklist with every item crossed off except Ask for testimonial" width={484} height={471} className="h-auto w-[260px] select-none lg:w-[305px]" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== WHY FITNESS ====== */}
      <section className="relative overflow-hidden bg-bg mesh-green px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              In fitness, proof isn&apos;t decoration.{" "}
              <span className="text-primary">It&apos;s the whole business.</span>
            </h2>
          </ScrollReveal>

          <div className="mt-8 lg:flex lg:items-center lg:gap-12">
            <div>
              <ScrollReveal delay={100}>
                <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
                <p>
                  <strong className="text-text font-semibold">Half of all new fitness revenue comes from word of mouth.</strong>{" "}
                  But 97% of consumers read reviews before spending a dollar. 41% do it every single time.
                </p>
                <p>
                  And they&apos;re not just reading. They&apos;re filtering.
                  75% only care about reviews from the last 90 days. Three
                  months, and stale proof stops counting.
                </p>
                <p>
                  What they&apos;re looking for isn&apos;t a five-star rating.
                  It&apos;s someone who looks like them, who started where
                  they started, with numbers that prove the story is real.
                </p>
                <p className="text-text font-semibold text-xl">
                  In fitness, a testimonial has to show the work.
                </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: empty testimonials phone */}
            <ScrollReveal animation="slide-in-right" delay={200} className="mt-10 flex justify-center lg:mt-0">
              <Image src="/images/empty-results-phone.png" alt="Coach's profile page with empty testimonials section showing No testimonials yet" width={220} height={403} className="h-auto w-[155px] select-none lg:w-[165px]" />
            </ScrollReveal>
          </div>
        </div>

      </section>

      {/* ====== YOU'VE GOT THE RECEIPTS (merged hero + material) ====== */}
      <section className="relative overflow-hidden bg-surface mesh-gold px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              You&apos;ve got the receipts.{" "}
              <span className="text-primary">But they&apos;re gone by Friday.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <div className="mt-8 max-w-[65ch] space-y-5 text-lg leading-relaxed text-text-muted">
              <p className="text-xl">
                Other industries get thank-you emails.{" "}
                <strong className="text-text font-semibold">You get a
                client in tears because she finally fits into her
                wedding dress.</strong>
              </p>
              <p>
                That&apos;s proof that changes lives. And you see it every week:
              </p>
            </div>
          </ScrollReveal>

          {/* Bullet list + phone side by side */}
          <div className="mt-4 lg:flex lg:items-center lg:gap-12">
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
                      <span className="-mx-3 inline-flex items-start gap-3 rounded-lg px-3 py-1.5 transition-colors duration-200 lg:hover:bg-[oklch(97%_0.018_150)]">
                        <span className="mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full bg-primary shadow-[0_0_6px_oklch(62%_0.2_25/0.4)]" />
                        <span className="text-lg text-text">{item}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>

            {/* Buried text phone */}
            <ScrollReveal animation="slide-in-right" delay={300} className="mt-10 flex justify-center lg:mt-0 lg:shrink-0">
              <Image src="/images/buried-text-phone-v2.png" alt="Phone lock screen with a client celebration text buried under other notifications" width={713} height={579} className="h-auto w-[300px] select-none lg:w-[415px]" />
            </ScrollReveal>
          </div>

          <ScrollReveal delay={300}>
            <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-text-muted">
              And where does it go? Camera roll. Voxer thread. Google Doc
              nobody opens. <strong className="text-text font-semibold">A text buried under nine newer ones by Friday.</strong>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ====== THE STATUS QUO (before) ====== */}
      <section className="relative overflow-hidden bg-bg mesh-blue px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text text-center">
              And when one does make it out?{" "}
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

      {/* ====== THREE BLOCKERS ====== */}
      <section className="relative overflow-hidden bg-bg mesh-green px-6 py-16 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              Three things stand between you and{" "}
              <span className="text-primary">more clients.</span>
            </h2>
          </ScrollReveal>

          <WipeSection
            transition={
              <ScrollReveal animation="wipe-trigger" delay={100}>
                <div className="mt-14 flex items-center justify-center gap-4">
                  <Image src="/images/lock.png" alt="" width={345} height={480} style={{ width: "auto" }} className="h-[44px] select-none" />
                  <p className="text-center font-display text-[clamp(1.5rem,3.5vw,2.25rem)] font-bold leading-[1.15] tracking-tight text-text">
                    What if they all disappeared?
                  </p>
                  <Image src="/images/key.png" alt="" width={626} height={386} style={{ width: "auto" }} className="h-[36px] select-none" />
                </div>
              </ScrollReveal>
            }
            blockers={
              <div className="space-y-10">
                <ScrollReveal delay={100}>
                  <div className="blocker-item" data-blocker="0">
                    <p className="font-display text-2xl font-bold leading-snug text-text">
                      &ldquo;Asking is awkward.&rdquo;
                    </p>
                    <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-text-muted">
                      83% of happy clients would say yes. Only 29% ever get asked.
                      Not because they&apos;d refuse — because there&apos;s no easy
                      way to ask.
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
                      &ldquo;The best moments vanish.&rdquo;
                    </p>
                    <p className="mt-4 max-w-[65ch] text-lg leading-relaxed text-text-muted">
                      A PR. A dress size. Bloodwork that shocks the doctor. You see
                      it every week. Without a system to capture the photos, the
                      story, the numbers, they stay as memories. Great for your
                      client. Invisible to every prospect who&apos;d sign up if
                      they saw them.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            }
            resolutions={
              <div className="mt-10 space-y-8 lg:mt-0">
                  <div data-resolution="0" className="rounded-2xl border-l-4 border-[oklch(82%_0.055_150)] bg-[oklch(97%_0.018_150)] p-8 transition-opacity duration-150">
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

                  <div data-resolution="1" className="rounded-2xl border-l-4 border-[oklch(82%_0.055_150)] bg-[oklch(97%_0.018_150)] p-8 transition-opacity duration-150">
                    <div className="flex items-start gap-3">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-[oklch(45%_0.14_150)]">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 6v6l4 2" />
                      </svg>
                      <div>
                        <p className="font-display text-xl font-bold text-[oklch(45%_0.14_150)]">
                          Under two minutes, not sixty.
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-text-muted">
                          Their words come in. AI extracts the quotes worth
                          sharing, pairs them with the numbers and photos, and
                          you&apos;re done.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div data-resolution="2" className="rounded-2xl border-l-4 border-[oklch(82%_0.055_150)] bg-[oklch(97%_0.018_150)] p-8 transition-opacity duration-150">
                    <div className="flex items-start gap-3">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0 text-[oklch(45%_0.14_150)]">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                      <div>
                        <p className="font-display text-xl font-bold text-[oklch(45%_0.14_150)]">
                          Nothing gets lost. Everything gets used.
                        </p>
                        <p className="mt-2 text-base leading-relaxed text-text-muted">
                          Every photo, every metric, every word—captured in one
                          place and working for you. Not lost in a camera roll.
                          Not buried in a Voxer thread. Not forgotten by Friday.
                        </p>
                      </div>
                    </div>
                  </div>
              </div>
            }
          />
        </div>
      </section>

      {/* ====== CAROUSEL ====== */}
      <section className="relative overflow-hidden bg-bg mesh-gold px-6 py-16 lg:py-24">
        <div className="relative mx-auto max-w-5xl">
          <ScrollReveal>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
              The testimonial,{" "}
              <span className="text-primary">fully re-imagined by SweatReceipts.</span>
            </h2>
            <p className="mt-4 text-lg text-text-muted">
              Transformation cards. Quote cards. Case study pages. A wall of
              love that updates itself. All from a single client entry.
            </p>
          </ScrollReveal>

          <div className="mt-12">
            <Carousel onItemClick={openModal} variant="light">
              <MockupPlaceholder
                assetType="Wall of Love"
                dimensions="Full web page on your domain"
                description="Your primary social-proof destination."
                bullets={[
                  "Aggregated results that updates itself as you approve new transformations",
                  "Headline, stats bar, masonry grid linking into each case study",
                  "Works on day one with one transformation. Compounds with every win.",
                  "Embed once at yourdomain.com/results. Never touch it again.",
                ]}
                badgeColor="violet"
                variant="dark"
                className="w-[300px] aspect-[4/5] lg:w-[340px]"
              />
              <MockupPlaceholder
                assetType="Transformation Card"
                format="Downloadable PNG · 3 aspect ratios"
                description="Proof that stops the scroll."
                bullets={[
                  "Before/after photos, hero metric, three supporting metrics, one pulled quote",
                  "Platform-native sizes for IG feed, Stories and Reels, LinkedIn",
                  "Coach-branded, editorial-quality. No Canva, no design work.",
                  "Downloaded once. Yours forever.",
                ]}
                badgeColor="blue"
                variant="dark"
                className="w-[300px] aspect-[4/5] lg:w-[340px]"
              />
              <MockupPlaceholder
                assetType="Case Study Page"
                dimensions="Full web page on your domain"
                description="The deep-dive URL for serious prospects."
                bullets={[
                  "Full narrative: problem, approach, results, client voice, program",
                  "Lives at yourdomain.com/success/[client]. Your brand, your URL.",
                  "Link from sales DMs, email, your booking page",
                  "Auto-published the moment a transformation is approved",
                ]}
                badgeColor="amber"
                variant="dark"
                className="w-[300px] aspect-[4/5] lg:w-[340px]"
              />
              <MockupPlaceholder
                assetType="Quote Card"
                format="Downloadable PNG · 2 aspect ratios"
                description="One client's words, share-ready in seconds."
                bullets={[
                  "AI extracts three quotes per testimonial: results, process, emotional.",
                  "Coach reviews and edits before publishing",
                  "Fills the feed between transformation posts without burning material",
                  "Same design system as your cards. One coherent voice.",
                ]}
                badgeColor="sage"
                variant="dark"
                className="w-[300px] aspect-[4/5] lg:w-[340px]"
              />
            </Carousel>
          </div>

          {/* Full-width blockquote with fox — business-case math capstone */}
          <ScrollReveal delay={200}>
            <div className="mt-12 flex items-center gap-4">
              <Image src="/images/fox-whisper.png" alt="" width={560} height={517} style={{ width: "auto" }} className="hidden h-[100px] shrink-0 select-none lg:block" />
              <blockquote className="flex-1 rounded-2xl border-l-4 border-[oklch(82%_0.055_150)] bg-[oklch(97%_0.018_150)] px-8 py-8">
                <p className="text-lg leading-relaxed text-text">
                  Coaches who showcase structured proof convert at{" "}
                  <strong className="text-[oklch(45%_0.15_145)] font-bold">34–40%</strong>.
                  Those who don&apos;t?{" "}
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
        </div>

        {/* Modal for expanded carousel items */}
        <MockupModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          size={modalSize}
        >
          {modalContent[modalIndex]}
        </MockupModal>
      </section>

      {/* ====== LESS TIME IN CANVA (3-step workflow) ====== */}
      <section className="relative overflow-hidden bg-bg mesh-blue px-6 py-16 lg:py-20">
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
                    Send the link. Add the receipts.
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-text-muted">
                    Your client tells their story in their own words. You add the
                    body comp, photos, and measurements—whatever you&apos;ve got,
                    skip what you don&apos;t. Two minutes.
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
      </section>

      {/* ====== ONE TRANSFORMATION. TEN MARKETING ASSETS. ====== */}
      <section className="relative overflow-hidden bg-bg mesh-green px-6 py-16 lg:py-20">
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
                  A wall of love entry that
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
                className="h-auto select-none"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ====== FREE TOOLS ====== */}
      <section id="free-tools" className="relative overflow-hidden bg-bg mesh-gold px-6 py-16 lg:py-24">
        <div className="relative mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="text-center">
              <p className="font-hand text-3xl font-bold text-primary sm:text-4xl">
                Start free, right now
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-text">
                Two free tools, one signup.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
                Make proof from a win you already have, or get the win you
                don&apos;t have yet. No credit card.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <ScrollReveal delay={150}>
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
                  <p className="font-display text-2xl font-bold text-text">
                    The Receipt Printer
                  </p>
                  <p className="mt-2 flex-1 leading-relaxed text-text-muted">
                    Turn a client win into share-ready transformation and quote
                    cards in under two minutes. No login.
                  </p>
                  <Link
                    href="/receipt-printer"
                    className="mt-5 inline-flex w-fit items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                  >
                    Try it free
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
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
                  <p className="font-display text-2xl font-bold text-text">
                    The Receipt Request
                  </p>
                  <p className="mt-2 flex-1 leading-relaxed text-text-muted">
                    Send one link and an AI assistant interviews your client,
                    then hands you usable proof — quotes, summary, and best
                    lines.
                  </p>
                  <Link
                    href="/receipt-request"
                    className="mt-5 inline-flex w-fit items-center justify-center rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
                  >
                    Try it free
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="relative mx-auto mt-12 flex max-w-lg flex-col items-center gap-5 text-center">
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
