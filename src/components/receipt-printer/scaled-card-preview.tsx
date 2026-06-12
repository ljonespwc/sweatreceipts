"use client";

import { useLayoutEffect, useRef, useState } from "react";

/* ============================================
   SCALED CARD PREVIEW
   --------------------------------------------
   Renders a native-size (1080px-wide) card
   scaled down to fit its wrapper — same
   ResizeObserver pattern as the landing-page
   CarouselCardPicker. The preview is deliberately
   small: the only full-size pixels come from the
   watermarked server render.
   ============================================ */

export default function ScaledCardPreview({
  nativeWidth,
  nativeHeight,
  maxWidth,
  children,
}: {
  nativeWidth: number;
  nativeHeight: number;
  maxWidth: number;
  children: React.ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(maxWidth / nativeWidth);

  useLayoutEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentRect.width;
        if (width > 0) setScale(width / nativeWidth);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [nativeWidth]);

  return (
    <div
      ref={wrapperRef}
      className="relative overflow-hidden rounded-2xl shadow-[0_24px_80px_oklch(30%_0.02_240/0.12)]"
      style={{
        width: `min(${maxWidth}px, 100%)`,
        aspectRatio: `${nativeWidth} / ${nativeHeight}`,
      }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width: nativeWidth,
          height: nativeHeight,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
