"use client";

import { useEffect, useState, useRef, useCallback } from "react";
// Note: Nav re-queries document.querySelectorAll("section") on every
// scroll update (rAF-throttled). We used to cache the node list, but
// that caused stale references when sections were added or removed in
// development (HMR preserved the cache) and created mismatched
// fox-to-section mapping. Re-querying is cheap at this scale and
// guarantees the mapping is always correct.
import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import WaitlistForm from "@/components/waitlist-form";

const foxStates = [
  { image: "/images/fox-overwhelmed.png", text: "Most coaches don't ask...", bubble: "bg-[oklch(85%_0.06_230/0.4)]" },
  { image: "/images/fox-determined.png", text: "Proof changes everything.", bubble: "bg-[oklch(85%_0.06_150/0.4)]" },
  { image: "/images/fox-proud.png", text: "You already have the gold.", bubble: "bg-[oklch(87%_0.06_80/0.4)]" },
  { image: "/images/fox-cringe.png", text: "This is it?", bubble: "bg-[oklch(85%_0.06_230/0.4)]" },
  { image: "/images/fox-frustrated.png", text: "Sound familiar?", bubble: "bg-[oklch(85%_0.06_150/0.4)]" },
  { image: "/images/fox-confident.png", text: "This is the new way.", bubble: "bg-[oklch(87%_0.06_80/0.4)]" },
  { image: "/images/fox-excited.png", text: "It builds itself.", bubble: "bg-[oklch(85%_0.06_230/0.4)]" },
  { image: "/images/fox-cta.png", text: "Let's go!", bubble: "bg-[oklch(85%_0.06_150/0.4)]" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [foxIndex, setFoxIndex] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const rafRef = useRef(0);

  const updateFox = useCallback(() => {
    // Only count sections that are actually visible to the user. The
    // mockup modals keep their children mounted in a closed <dialog>
    // (display: none) — and the hosted-page modals contain <section>
    // tags of their own. A naive querySelectorAll("section") picks
    // those up, their getBoundingClientRect().top is 0 (hidden), and
    // the loop treats them as "already past" which pins the fox to
    // whatever the last index in the list happens to be. offsetParent
    // is null for elements inside display:none ancestors, which is
    // the right filter here.
    const sections = [...document.querySelectorAll("section")].filter(
      (el) => (el as HTMLElement).offsetParent !== null
    );

    let current = 0;
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= 90) {
        current = i;
      }
    }

    // When the user reaches the bottom of the page, force the last
    // fox state. Short final sections can't scroll their top to 90px,
    // so the loop above won't catch them.
    const atBottom =
      window.innerHeight + window.scrollY >= document.body.scrollHeight - 80;
    if (atBottom && sections.length > 0) {
      current = sections.length - 1;
    }

    setFoxIndex((prev) => (prev !== current ? current : prev));
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    function scheduleUpdate() {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateFox);
    }

    window.addEventListener("scroll", scheduleUpdate, { passive: true });

    // Initial update (deferred to rAF to keep set-state out of the effect).
    rafRef.current = requestAnimationFrame(updateFox);

    // Images / fonts / late assets finishing load can reflow the page
    // without emitting a scroll event. That used to leave the fox stuck
    // on whichever pose matched the half-loaded layout until the user
    // scrolled or reloaded. ResizeObserver on document.body catches any
    // body-height change (which is what image loads actually do) and
    // retriggers updateFox.
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.body);

    // Belt-and-suspenders: fire once more after the window has fully
    // loaded, in case an asset finishes without changing body height.
    if (document.readyState !== "complete") {
      window.addEventListener("load", scheduleUpdate, { once: true });
    }

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("load", scheduleUpdate);
      resizeObserver.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [updateFox]);

  const fox = foxStates[Math.min(foxIndex, foxStates.length - 1)];
  const currentIdx = Math.min(foxIndex, foxStates.length - 1);

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Nav background — flat bar */}
      <div
        className={`absolute inset-x-0 top-0 h-[64px] transition-all duration-300 ${
          scrolled
            ? "bg-bg shadow-[0_1px_0_oklch(82%_0.015_25)]"
            : "bg-transparent"
        }`}
      />

      {/* Tab that drops down from the nav — desktop only */}
      <div
        className={`absolute left-1/2 top-[64px] hidden -translate-x-1/2 transition-all duration-300 lg:block ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="h-[46px] w-[300px] rounded-b-2xl border border-t-0 border-[oklch(82%_0.015_25)] bg-bg" />
      </div>

      {/* Nav content row */}
      <nav className="relative">
        <div className="mx-auto flex h-[64px] max-w-6xl items-center px-6">
          <Image src="/images/logo.png" alt="SweatReceipts" width={200} height={50} className="h-[48px] w-auto select-none" />

          <div className="hidden flex-1 md:block" />

          <Link
            href="/articles"
            className="mr-4 hidden rounded-full px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-primary-light md:inline-flex"
          >
            Must Reads
          </Link>

          {/* Desktop: inline email form */}
          <div className="hidden md:block">
            <WaitlistForm variant="light" compact />
          </div>

          {/* Mobile: open bottom sheet */}
          <Link
            href="/articles"
            className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full text-text transition-colors hover:bg-primary-light md:hidden"
            aria-label="Must Reads"
            title="Must Reads"
          >
            <BookOpen className="h-5 w-5" />
          </Link>
          <button
            onClick={() => setSheetOpen(true)}
            className="ml-2 whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover md:hidden"
          >
            Get Early Access
          </button>
        </div>

        {/* Fox + caption in the tab — desktop only, side by side */}
        <div
          className={`pointer-events-none absolute left-1/2 top-[10px] hidden -translate-x-1/2 items-center gap-1 transition-opacity duration-300 lg:flex ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative h-[90px] w-[60px] shrink-0">
            {foxStates.map((state, i) => (
              <Image
                key={state.image + i}
                src={state.image}
                alt=""
                width={60}
                height={90}
                className={`absolute inset-0 h-[90px] w-auto select-none transition-opacity duration-500 ${
                  i === currentIdx ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
          <span
            key={fox.text}
            className={`animate-[fadeIn_400ms_ease-out] whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-bold tracking-wide text-text ${fox.bubble}`}
          >
            {fox.text}
          </span>
        </div>
      </nav>

      {/* Mobile bottom sheet */}
      {sheetOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 animate-[modalFadeIn_200ms_ease-out]"
            onClick={() => setSheetOpen(false)}
          />
          {/* Sheet */}
          <div className="absolute inset-x-0 bottom-0 animate-[sheetSlideUp_300ms_var(--ease-out-expo)] rounded-t-2xl bg-bg px-6 pb-8 pt-6 shadow-[0_-8px_32px_rgba(0,0,0,0.12)]">
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />
            <p className="text-center font-display text-lg font-bold text-text">
              Get early access
            </p>
            <p className="mt-1 text-center text-sm text-text-muted">
              We&apos;ll let you know the moment we launch.
            </p>
            <div className="mt-5">
              <WaitlistForm variant="light" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
