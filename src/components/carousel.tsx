"use client";

import { useRef, useState, Children, type ReactNode } from "react";

export default function Carousel({
  children,
  onItemClick,
}: {
  children: ReactNode;
  onItemClick?: (index: number) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalItems = Children.count(children);

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const scrollLeft = track.scrollLeft;
    const itemWidth = track.firstElementChild
      ? (track.firstElementChild as HTMLElement).offsetWidth +
        parseInt(getComputedStyle(track).gap)
      : 1;
    setActiveIndex(Math.round(scrollLeft / itemWidth));
  }

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="carousel-track px-6 lg:px-0"
      >
        {Children.map(children, (child, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onItemClick?.(i)}
            className="shrink-0 cursor-pointer text-left transition-transform duration-300 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {child}
            {/* Expand hint */}
            {onItemClick && (
              <p className="mt-2 text-center text-xs text-text-muted-on-dark/50">
                Click to expand
              </p>
            )}
          </button>
        ))}
      </div>
      {totalItems > 1 && (
        <div className="mt-6 flex justify-center gap-2">
          {Array.from({ length: totalItems }).map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => {
                const track = trackRef.current;
                if (!track) return;
                const item = track.children[i] as HTMLElement;
                item?.scrollIntoView({
                  behavior: "smooth",
                  block: "nearest",
                  inline: "start",
                });
              }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-8 bg-primary"
                  : "w-2 bg-text-muted-on-dark/30"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
