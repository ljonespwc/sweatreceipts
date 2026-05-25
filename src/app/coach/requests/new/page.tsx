import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import RequestForm from "@/components/sweatreceipts-ask/request-form";
import { createClient } from "@/lib/supabase/server";
import {
  getAcceptedCoachForUser,
  getAuthenticatedUser,
} from "@/lib/sweatreceipts-ask/coach-access";

export const metadata: Metadata = {
  title: "New Client Link | SweatReceipts",
};

type NewRequestPageProps = {
  searchParams: Promise<{
    fresh?: string;
  }>;
};

export default async function NewRequestPage({
  searchParams,
}: NewRequestPageProps) {
  const { fresh } = await searchParams;
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);

  if (!user) redirect("/coach/login");

  const coach = await getAcceptedCoachForUser(supabase, user);
  if (!coach) redirect("/coach/login");

  return (
    <main className="mesh-blue min-h-screen bg-bg px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/coach"
          className="inline-flex items-center gap-2 rounded-full bg-bg/85 px-4 py-2 text-sm font-semibold text-text shadow-sm transition-colors hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Your Dashboard
        </Link>
        <div className="mt-6 overflow-hidden rounded-[8px] border border-border bg-bg shadow-[0_24px_80px_rgba(32,24,23,0.10)]">
          <header className="bg-bg px-5 pt-6 sm:px-7 md:px-8 md:pt-8">
            <p className="font-hand text-3xl font-bold leading-none text-primary">
              SweatReceipts
            </p>
            <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold leading-tight text-text">
              Create a Client Story Request 🎉
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-text-muted">
              Choose the kind of proof you need, pick a few questions, and send your
              client one simple link.
            </p>
          </header>

          <section className="bg-bg px-5 py-6 sm:px-7 md:px-8 md:py-8">
            <RequestForm
              defaultCoachName={coach.name || ""}
              defaultBusinessName={coach.business_name || ""}
              freshStart={fresh === "1"}
            />
          </section>
        </div>
      </div>
    </main>
  );
}
