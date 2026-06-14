"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import First100ApplicationForm from "@/components/first-100/first-100-application-form";
import { useCoachSession } from "@/lib/use-coach-session";
import { useSignedUpThisDevice } from "@/lib/use-signed-up";

/* ============================================
   FREE ACCESS MODAL
   --------------------------------------------
   The shared "get free access to both tools"
   entry point. A trigger button opens a modal
   with the four-question survey (the existing
   signup form), so visitors can start without
   leaving the page. Reused on the home page; the
   same survey lives inline on the Receipt Request
   landing.

   Note: full "ask once" suppression keys off the
   coach session, which becomes reliable when
   session-on-submit ships (plan Phase 7). For now
   this is the signup entry; the form emails a
   magic link as today.
   ============================================ */

export default function FreeAccessModal({
  triggerLabel,
  triggerClassName,
}: {
  triggerLabel: string;
  triggerClassName: string;
}) {
  const [open, setOpen] = useState(false);
  const loggedIn = useCoachSession();
  const signedUp = useSignedUpThisDevice();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // An accepted coach already has access — send them to the dashboard
  // instead of re-asking the survey.
  if (loggedIn) {
    return (
      <Link href="/coach" className={triggerClassName}>
        Go to your dashboard
      </Link>
    );
  }

  // Signed up on this device but no session yet — they just need their magic
  // link. Point them to sign-in instead of re-asking the survey.
  if (signedUp) {
    return (
      <Link href="/coach/login" className={triggerClassName}>
        Check your email to sign in
      </Link>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={triggerClassName}
      >
        {triggerLabel}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-[oklch(20%_0.02_30/0.55)] p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Get free access to the free tools"
            onClick={(event) => event.stopPropagation()}
            className="relative my-4 w-full max-w-lg rounded-[12px] border border-border bg-bg p-6 shadow-[0_30px_80px_oklch(20%_0.02_30/0.35)] sm:p-8"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-primary-light hover:text-primary"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="font-hand text-2xl font-bold text-primary">
              Get free access to both tools
            </p>
            <p className="mt-2 text-sm leading-6 text-text-muted">
              Answer four quick questions and we&apos;ll email your secure
              sign-in link. Then The Receipt Printer and The Receipt Request are
              both yours.
            </p>

            <div className="mt-5">
              <First100ApplicationForm />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
