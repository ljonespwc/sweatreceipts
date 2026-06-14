import Link from "next/link";

/* Shown in place of the survey when this device has already signed up but has
   no session yet (they haven't clicked their magic link). Points them to the
   login page, where they can get a fresh link — no survey, no session granted
   here. */
export default function AlreadySignedUpPanel() {
  return (
    <div className="rounded-[8px] border border-sage/30 bg-sage-light p-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
      <p className="font-display text-2xl font-bold text-text">
        You&apos;re already in.
      </p>
      <p className="mx-auto mt-2 max-w-md text-base leading-relaxed text-text-muted">
        You signed up on this device. Check your email for your secure sign-in
        link — or grab a fresh one below.
      </p>
      <Link
        href="/coach/login"
        className="mt-5 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-primary-hover"
      >
        Sign in
      </Link>
    </div>
  );
}
