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
      <div className={wiped ? "blockers-dimmed" : ""}>{blockers}</div>
      <div ref={transitionRef}>{transition}</div>
      <div>{resolutions}</div>
    </div>
  );
}
