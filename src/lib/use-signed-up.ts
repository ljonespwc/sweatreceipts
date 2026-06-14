import { useEffect, useState } from "react";

/* ============================================
   useSignedUpThisDevice
   --------------------------------------------
   Same-device recognition. Returns true once this
   browser has completed the free-access survey on
   any surface (or unlocked the Receipt Printer).
   Used to stop re-asking the four-question survey
   to a returning visitor who signed up but hasn't
   clicked their magic link yet (so there's no
   session). Device-local only — never a session,
   never access control. The real sign-in still
   requires the magic link.
   ============================================ */

export const SIGNED_UP_KEY = "sr-signed-up";
// Legacy flag the Receipt Printer set on its own email/survey unlock — honored
// so coaches who signed up via the Printer are recognized too.
const PRINTER_UNLOCK_KEY = "sr-receipt-printer-unlocked";

export function useSignedUpThisDevice(): boolean {
  const [signedUp, setSignedUp] = useState(false);

  useEffect(() => {
    let cancelled = false;
    // Defer the read off the effect body (matches useCoachSession) so state is
    // set after mount, avoiding a hydration mismatch on the server-rendered
    // signed-out markup.
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        if (
          localStorage.getItem(SIGNED_UP_KEY) === "1" ||
          localStorage.getItem(PRINTER_UNLOCK_KEY) === "1"
        ) {
          setSignedUp(true);
        }
      } catch {
        // localStorage unavailable (private mode) — treat as not signed up.
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return signedUp;
}
