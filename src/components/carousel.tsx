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
  const itemWidthRef = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalItems = Children.count(children);

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;

    if (!itemWidthRef.current && track.firstElementChild) {
      itemWidthRef.current =
        (track.firstElementChild as HTMLElement).offsetWidth +
        (parseInt(getComputedStyle(track).gap) || 0);
    }

    const width = itemWidthRef.current || 1;
    const next = Math.round(track.scrollLeft / width);
    if (next !== activeIndex) setActiveIndex(next);
  }

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="carousel-track px-6 lg:px-0"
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
              <p className={`mt-2 text-center text-xs ${variant === "dark" ? "text-text-muted-on-dark/50" : "text-text-muted/50"}`}>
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
                  : `w-2 ${variant === "dark" ? "bg-text-muted-on-dark/30" : "bg-text-muted/30"}`
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
