"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function FounderLetter({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="modal-backdrop fixed inset-0 m-0 h-dvh max-h-dvh w-dvw max-w-dvw bg-transparent p-0 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:flex open:items-center open:justify-center"
    >
      <div
        className="modal-content paper-texture relative mx-4 max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] lg:mx-0"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-black/5 hover:text-text"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M4 4l12 12M16 4L4 16" />
          </svg>
        </button>

        <article className="px-8 py-12 sm:px-12 sm:py-16 lg:px-16">
          <h2 className="font-display mb-8 text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-[1.15] tracking-tight text-text">
            Coaching is going to get more human,{" "}
            <span className="text-primary">not less.</span>
          </h2>

          <div className="space-y-5 text-[17px] leading-[1.7] text-text">
            <p>
              Every conversation I have in fitness lately seems to circle back to the same question. Sometimes out loud, sometimes not.
            </p>

            <p className="font-semibold italic">
              Is AI coming for my job?
            </p>

            <p>
              The best coaches I&apos;ve met don&apos;t just write programs. They notice when a client isn&apos;t being truthful about their sleep. They text at the exact moment someone is about to quit. They sit with a person through a divorce, a bad week, a diagnosis. None of that is going anywhere. If anything, the coaches who lean into it—who show up as a real person, not a content-producing brand—are the ones who&apos;ll own this next decade.
            </p>

            <p>
              What AI can do is take the unpaid admin work off your plate. The stuff nobody became a coach to do.
            </p>

            <p>
              So here&apos;s exactly how SweatReceipts uses AI, because vague claims don&apos;t cut it anymore.
            </p>

            <p>
              It applies copywriting craft to your client&apos;s raw testimonial—doing in seconds what used to take an afternoon.
            </p>

            <p>
              It structures case study narratives without making anything up. Your client&apos;s numbers stay your client&apos;s numbers. Their words stay their words. The AI organizes the raw material into a problem-approach-results arc that makes prospects say &ldquo;that could be me.&rdquo;
            </p>

            <p>
              It pulls the right quotes for the right purpose. The quote that belongs on your website hero isn&apos;t the same one that belongs in a DM. SweatReceipts tags each one so you don&apos;t have to sit there deciding.
            </p>

            <p>
              That&apos;s the whole list. No AI-generated client faces. No fake transformations. No &ldquo;AI coach&rdquo; pretending to replace you. You are the coach. Your client is real. The work you did together is the work.
            </p>

            <p>
              On our side, we&apos;re a small team. That means we ship fast, keep pricing honest, and answer our own email. No board demanding 10x growth. Feature requests can land next week, not next quarter. And when a prospect finally decides to buy from you, because your marketing looks like it belongs to someone who knows what they&apos;re doing, that was you. Not us. Not AI.
            </p>

            <p>
              Thanks for reading. We hope the product earns your trust when it ships.
            </p>
          </div>

          {/* Signature */}
          <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-center">
            <Image
              src="/images/fox-and-tina.png"
              alt="Tina and the SweatReceipts fox, arm in arm"
              width={539}
              height={979}
              className="h-auto w-[120px] shrink-0 select-none sm:w-[140px]"
            />
            <div className="text-center sm:text-left">
              <div>
                <p
                  className="text-[clamp(2rem,4.5vw,2.75rem)] leading-none text-text"
                  style={{ fontFamily: "var(--font-hand)" }}
                >
                  Tina I.
                </p>
                <p className="mt-2 text-sm text-text-muted">
                  Co-founder, SweatReceipts.com
                </p>
                <p className="mt-1 text-sm text-text-muted">
                  PN-certified nutrition coach
                </p>
              </div>
              <div className="mt-6">
                <p
                  className="text-[clamp(2rem,4.5vw,2.75rem)] leading-none text-text"
                  style={{ fontFamily: "var(--font-hand)" }}
                >
                  Lance J.
                </p>
                <p className="mt-2 text-sm text-text-muted">
                  Co-founder, SweatReceipts.com
                </p>
                <p className="mt-1 text-sm text-text-muted">
                  Former marketing lead, Precision Nutrition
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </dialog>
  );
}
