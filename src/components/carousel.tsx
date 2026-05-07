"use client";

import { useRef, useState, Children, type ReactNode } from "react";

export default function Carousel({
  children,
  onItemClick,
  variant = "dark",
}: {
  children: ReactNode;
  onItemClick?: (index: number) => void;
  variant?: "light" | "dark";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalItems = Children.count(children);

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;

    const progress = track.scrollLeft / maxScroll;
    const next = Math.round(progress * (totalItems - 1));

    setActiveIndex((prev) => (prev !== next ? next : prev));
  }

  function scrollToIndex(i: number) {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    const targetScroll = (i / (totalItems - 1)) * maxScroll;

    track.scrollTo({ left: targetScroll, behavior: "smooth" });
    setActiveIndex(i);
  }

  return (
    <div>
      <div className="overflow-hidden">
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="carousel-track"
        >
          {Children.map(children, (child, i) =>
            onItemClick ? (
              <button
                key={i}
                type="button"
                onClick={() => onItemClick(i)}
                className="shrink-0 cursor-pointer text-left transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {child}
                <p className={`mt-2 text-center text-xs transition-colors duration-300 ${
                  i === activeIndex
                    ? "text-primary font-semibold"
                    : variant === "dark" ? "text-text-muted-on-dark/50" : "text-text-muted/50"
                }`}>
                  Click to expand
                </p>
              </button>
            ) : (
              <div key={i} className="shrink-0">
                {child}
              </div>
            )
          )}
        </div>
      </div>
      {totalItems > 1 && (
        <div className="mt-6 flex justify-center gap-1">
          {Array.from({ length: totalItems }).map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => scrollToIndex(i)}
              className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center"
            >
              <span className={`block h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "bg-primary"
                  : `${variant === "dark" ? "bg-text-muted-on-dark/30" : "bg-text-muted/30"}`
              }`} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
