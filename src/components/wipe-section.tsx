"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function WipeSection({
  blockers,
  transition,
  resolutions,
}: {
  blockers: ReactNode;
  transition: ReactNode;
  resolutions: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const blockerEls = useRef<HTMLElement[]>([]);
  const resolutionEls = useRef<HTMLElement[]>([]);
  const rafRef = useRef(0);
  const lastValues = useRef<number[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    blockerEls.current = Array.from(
      container.querySelectorAll<HTMLElement>("[data-blocker]")
    );
    resolutionEls.current = Array.from(
      container.querySelectorAll<HTMLElement>("[data-resolution]")
    );

    function calcFade(top: number, vh: number, fadeOut: boolean): number {
      const fadeStart = vh * 0.75;
      const fadeEnd = vh * 0.25;

      if (top >= fadeStart) return fadeOut ? 1 : 0.15;
      if (top <= fadeEnd) return fadeOut ? 0.15 : 1;

      const progress = (fadeStart - top) / (fadeStart - fadeEnd);
      return fadeOut ? 1 - progress * 0.85 : 0.15 + progress * 0.85;
    }

    function update() {
      const vh = window.innerHeight;
      const all = [
        ...blockerEls.current.map((el) => ({ el, fadeOut: true })),
        ...resolutionEls.current.map((el) => ({ el, fadeOut: false })),
      ];
      let changed = false;

      const newValues = all.map(({ el, fadeOut }, i) => {
        const top = el.getBoundingClientRect().top;
        const opacity = calcFade(top, vh, fadeOut);

        if (Math.abs(opacity - (lastValues.current[i] ?? (fadeOut ? 1 : 0.15))) > 0.01) {
          changed = true;
        }
        return opacity;
      });

      if (changed) {
        lastValues.current = newValues;
        all.forEach(({ el }, i) => {
          el.style.opacity = newValues[i].toFixed(2);
        });
      }
    }

    function handleScroll() {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div ref={containerRef}>
      <div>{transition}</div>

      <div className="mt-14 lg:grid lg:grid-cols-2 lg:gap-16">
        <div>{blockers}</div>
        <div>{resolutions}</div>
      </div>
    </div>
  );
}
