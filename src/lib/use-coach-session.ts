import { useEffect, useState } from "react";

/* ============================================
   useCoachSession
   --------------------------------------------
   Client-side check for an accepted coach
   session. Returns false until the
   /api/coach/session check resolves, and on any
   failure (e.g. auth unavailable). Used to skip
   the survey/email gate for coaches who already
   have access.
   ============================================ */

export function useCoachSession(): boolean {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/coach/session", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { acceptedCoach?: boolean } | null) => {
        if (!cancelled && data) setLoggedIn(Boolean(data.acceptedCoach));
      })
      .catch(() => {
        // Stay signed-out if the session check is unavailable.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return loggedIn;
}
