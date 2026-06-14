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

const foxStates = [
  { image: "/images/fox-overwhelmed.png", width: 242, height: 517, text: "Most coaches don't ask...", bubble: "bg-[oklch(85%_0.06_230/0.4)]" },
  { image: "/images/fox-determined.png", width: 261, height: 529, text: "Proof changes everything.", bubble: "bg-[oklch(85%_0.06_150/0.4)]" },
  { image: "/images/fox-proud.png", width: 266, height: 517, text: "You already have the gold.", bubble: "bg-[oklch(87%_0.06_80/0.4)]" },
  { image: "/images/fox-cringe.png", width: 256, height: 533, text: "This is it?", bubble: "bg-[oklch(85%_0.06_230/0.4)]" },
  { image: "/images/fox-frustrated.png", width: 366, height: 512, text: "Sound familiar?", bubble: "bg-[oklch(85%_0.06_150/0.4)]" },
  { image: "/images/fox-confident.png", width: 272, height: 523, text: "This is the new way.", bubble: "bg-[oklch(87%_0.06_80/0.4)]" },
  { image: "/images/fox-excited.png", width: 285, height: 516, text: "It builds itself.", bubble: "bg-[oklch(85%_0.06_230/0.4)]" },
  { image: "/images/fox-cta.png", width: 246, height: 514, text: "Let's go!", bubble: "bg-[oklch(85%_0.06_150/0.4)]" },
];

export default function Nav({ showFox = false }: { showFox?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [foxIndex, setFoxIndex] = useState(0);
  const [hasCoachSession, setHasCoachSession] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const rafRef = useRef(0);
  const toolsRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const updateFox = useCallback(() => {
    setScrolled(window.scrollY > 40);
    // The fox + tab are home-page-only. Elsewhere we still track `scrolled`
    // (for the bar's bottom border) but skip all the section/pose work.
    if (!showFox) return;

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
  }, [showFox]);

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

  useEffect(() => {
    let cancelled = false;

    async function checkCoachSession() {
      try {
        const response = await fetch("/api/coach/session", {
          cache: "no-store",
        });
        if (!response.ok) return;

        const data = (await response.json()) as { acceptedCoach?: boolean };
        if (!cancelled) setHasCoachSession(Boolean(data.acceptedCoach));
      } catch {
        // Keep the signed-out CTA if the session check is unavailable.
      }
    }

    checkCoachSession();

    return () => {
      cancelled = true;
    };
  }, []);

  // Close the Free tools dropdown / mobile menu on outside click or Escape.
  useEffect(() => {
    if (!toolsOpen && !menuOpen) return;
    function onPointerDown(event: MouseEvent) {
      const target = event.target as Node;
      if (toolsRef.current && !toolsRef.current.contains(target)) setToolsOpen(false);
      if (menuRef.current && !menuRef.current.contains(target)) setMenuOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setToolsOpen(false);
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [toolsOpen, menuOpen]);

  const fox = foxStates[Math.min(foxIndex, foxStates.length - 1)];
  const currentIdx = Math.min(foxIndex, foxStates.length - 1);

  return (
    <div className="fixed left-0 right-0 top-0 z-50">
      {/* Nav background — flat bar */}
      <div
        className={`absolute inset-x-0 top-0 h-[64px] transition-all duration-300 ${
          scrolled
            ? "bg-bg shadow-[0_1px_0_oklch(82%_0.015_25)]"
            : "bg-transparent"
        }`}
      />

      {/* Tab that drops down from the nav — home page only, desktop only */}
      {showFox && (
        <div
          className={`absolute left-1/2 top-[64px] hidden -translate-x-1/2 transition-all duration-300 lg:block ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="h-[46px] w-[300px] rounded-b-2xl border border-t-0 border-[oklch(82%_0.015_25)] bg-bg" />
        </div>
      )}

      {/* Nav content row */}
      <nav className="relative">
        <div className="mx-auto flex h-[64px] max-w-6xl items-center gap-1.5 px-3 sm:gap-2 sm:px-6 lg:pr-24">
          <Link href="/" aria-label="SweatReceipts home" className="shrink-0">
            <Image
              src="/images/logo.png"
              alt="SweatReceipts"
              width={2091}
              height={495}
              priority
              loading="eager"
              className="h-auto w-[160px] select-none"
            />
          </Link>

          {/* Tablet / desktop inline nav */}
          <div className="ml-auto hidden items-center gap-1.5 sm:flex sm:gap-2">
            <Link
              href="/articles"
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-text transition-colors hover:bg-primary-light hover:text-primary"
            >
              The Playbook
            </Link>

            {hasCoachSession ? (
              // Signed in: the dashboard hubs both tools, so it's the only
              // primary action — no redundant Free tools dropdown.
              <Link
                href="/coach"
                className="inline-flex shrink-0 whitespace-nowrap rounded-full bg-primary px-2.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-primary-hover sm:px-4 sm:py-2.5 sm:text-sm"
              >
                Your Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/coach/login"
                  className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-text transition-colors hover:bg-primary-light hover:text-primary"
                >
                  Sign In
                </Link>

                <div ref={toolsRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setToolsOpen((open) => !open)}
                    aria-haspopup="menu"
                    aria-expanded={toolsOpen}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-primary px-2.5 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-primary-hover sm:px-4 sm:py-2.5 sm:text-sm"
                  >
                    Free tools
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        toolsOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  {toolsOpen && (
                    <div
                      role="menu"
                      className="absolute right-0 top-[calc(100%+10px)] w-64 overflow-hidden rounded-[12px] border border-border bg-bg shadow-[0_12px_32px_oklch(30%_0.02_240/0.16)]"
                    >
                      <Link
                        href="/receipt-printer"
                        role="menuitem"
                        onClick={() => setToolsOpen(false)}
                        className="block px-4 py-3 transition-colors hover:bg-primary-light"
                      >
                        <span className="block text-sm font-semibold text-text">
                          The Receipt Printer
                        </span>
                        <span className="mt-0.5 block text-xs text-text-muted">
                          Make a transformation card now
                        </span>
                      </Link>
                      <Link
                        href="/receipt-request"
                        role="menuitem"
                        onClick={() => setToolsOpen(false)}
                        className="block border-t border-border/60 px-4 py-3 transition-colors hover:bg-primary-light"
                      >
                        <span className="block text-sm font-semibold text-text">
                          The Receipt Request
                        </span>
                        <span className="mt-0.5 block text-xs text-text-muted">
                          Let your client tell the story
                        </span>
                      </Link>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Mobile menu — the inline links don't fit on a phone */}
          <div ref={menuRef} className="relative ml-auto sm:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-label="Menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-primary transition-colors hover:bg-primary-light"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-[calc(100%+8px)] w-64 overflow-hidden rounded-[12px] border border-border bg-bg shadow-[0_12px_32px_oklch(30%_0.02_240/0.16)]"
              >
                {!hasCoachSession && (
                  <>
                    <p className="px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-[0.08em] text-text-muted">
                      Free tools
                    </p>
                    <Link
                      href="/receipt-printer"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2.5 transition-colors hover:bg-primary-light"
                    >
                      <span className="block text-sm font-semibold text-text">
                        The Receipt Printer
                      </span>
                      <span className="mt-0.5 block text-xs text-text-muted">
                        Make a transformation card now
                      </span>
                    </Link>
                    <Link
                      href="/receipt-request"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2.5 transition-colors hover:bg-primary-light"
                    >
                      <span className="block text-sm font-semibold text-text">
                        The Receipt Request
                      </span>
                      <span className="mt-0.5 block text-xs text-text-muted">
                        Let your client tell the story
                      </span>
                    </Link>
                    <div className="my-1 border-t border-border/60" />
                  </>
                )}
                <Link
                  href="/articles"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-primary-light"
                >
                  The Playbook
                </Link>
                <Link
                  href={hasCoachSession ? "/coach" : "/coach/login"}
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-primary-light"
                >
                  {hasCoachSession ? "Your Dashboard" : "Sign In"}
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Fox + caption in the tab — home page only, desktop only */}
        {showFox && (
        <div
          className={`pointer-events-none absolute left-1/2 top-[10px] hidden -translate-x-1/2 items-center gap-1 transition-opacity duration-300 lg:flex ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative h-[90px] w-[70px] shrink-0">
            {foxStates.map((state, i) => (
              <Image
                key={state.image + i}
                src={state.image}
                alt=""
                width={state.width}
                height={state.height}
                className={`absolute right-0 top-0 h-[90px] w-auto select-none transition-opacity duration-500 ${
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
        )}
      </nav>
    </div>
  );
}
