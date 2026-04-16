"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function WipeSection({
  blockers,
  transition,
  resolutions,
}: {
  blockers: ReactNode;
  transition: ReactNode;
  resolutions: ReactNode;
}) {
  const transitionRef = useRef<HTMLDivElement>(null);
  const [wiped, setWiped] = useState(false);

  useEffect(() => {
    const el = transitionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setWiped(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* Mobile: stacked. Desktop: side-by-side */}
      <div ref={transitionRef}>{transition}</div>

      <div className="mt-14 lg:grid lg:grid-cols-2 lg:gap-16">
        {/* Left: blockers */}
        <div className={wiped ? "blockers-dimmed" : ""}>{blockers}</div>
        {/* Right: resolutions */}
        <div>{resolutions}</div>
      </div>
    </div>
  );
}
