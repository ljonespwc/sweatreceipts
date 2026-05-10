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

type CoachLoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getStatusMessage(params: Record<string, string | string[] | undefined>) {
  if (params.sent === "1") {
    return {
      message:
        "Check your email for a secure sign-in link. It may take a minute to arrive.",
      error: "",
    };
  }

  if (params.error === "invalid-email") {
    return { message: "", error: "Enter a valid email address." };
  }

  if (params.error === "not-accepted") {
    return {
      message: "",
      error: "That email has not been approved for coach access yet.",
    };
  }

  if (params.error === "access-check-failed") {
    return { message: "", error: "Could not check coach access." };
  }

  if (params.error === "send-failed") {
    return { message: "", error: "Could not send the sign-in link." };
  }

  return { message: "", error: "" };
}

export default async function CoachLoginPage({
  searchParams,
}: CoachLoginPageProps) {
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);
  const params = await searchParams;
  const status = getStatusMessage(params);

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
          Access your coach workspace
        </h1>
        <p className="mt-2 text-text-muted">
          Use the email you signed up with and we&apos;ll send you a secure
          sign-in link.
        </p>
        <div className="mt-7">
          <CoachMagicLinkForm
            initialMessage={status.message}
            initialError={status.error}
          />
        </div>
      </section>
    </main>
  );
}
