import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import CoachMagicLinkForm from "@/components/sweatreceipts-ask/coach-magic-link-form";
import CoachAuthHashHandler from "@/components/sweatreceipts-ask/coach-auth-hash-handler";
import { createClient } from "@/lib/supabase/server";
import {
  getAcceptedCoachForUser,
  getAuthenticatedUser,
} from "@/lib/sweatreceipts-ask/coach-access";

export const metadata: Metadata = {
  title: "Coach Login | SweatReceipts",
};

export default async function CoachLoginPage() {
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);

  if (user && (await getAcceptedCoachForUser(supabase, user))) {
    redirect("/coach");
  }

  return (
    <main className="mesh-blue flex min-h-screen items-center justify-center px-6 py-12">
      <CoachAuthHashHandler />
      <section className="w-full max-w-md rounded-[8px] border border-border bg-bg p-7 shadow-xl">
        <Link href="/" className="inline-flex items-center">
          <Image
            src="/images/logo.png"
            alt="SweatReceipts"
            width={2091}
            height={495}
            priority
            loading="eager"
            className="h-auto w-[190px] select-none"
          />
        </Link>
        <h1 className="mt-8 font-display text-3xl font-bold text-text">
          Coach access
        </h1>
        <p className="mt-2 text-text-muted">
          Enter the email Lance accepted for the First 100.
        </p>
        <div className="mt-7">
          <CoachMagicLinkForm />
        </div>
      </section>
    </main>
  );
}
