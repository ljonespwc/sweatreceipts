"use client";

import First100ApplicationForm from "@/components/first-100/first-100-application-form";
import AlreadySignedUpPanel from "@/components/free-tools/already-signed-up";
import { useSignedUpThisDevice } from "@/lib/use-signed-up";

/* The signup slot on the Receipt Request landing. A logged-in coach never gets
   here (the page redirects them to the dashboard). For a visitor who already
   signed up on this device but hasn't clicked their magic link yet, show the
   sign-in recovery panel instead of re-asking the four-question survey. */
export default function RequestAccessSlot() {
  const signedUp = useSignedUpThisDevice();

  if (signedUp) return <AlreadySignedUpPanel />;

  return <First100ApplicationForm />;
}
