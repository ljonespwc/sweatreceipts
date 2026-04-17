"use client";

import { useEffect, useState } from "react";
import WaitlistForm from "@/components/waitlist-form";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg/90 backdrop-blur-md shadow-[0_1px_0_var(--color-border)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <span className="font-[family-name:var(--font-bricolage)] text-xl font-bold tracking-tight text-text">
          SweatReceipts
        </span>

        {/* Desktop: inline email form */}
        <div className="hidden md:block">
          <WaitlistForm variant="light" compact />
        </div>

        {/* Mobile: scroll to bottom CTA */}
        <a
          href="#waitlist"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover md:hidden"
        >
          Get Early Access
        </a>
      </div>
    </nav>
  );
}
