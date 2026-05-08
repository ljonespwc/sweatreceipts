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

export default async function NewRequestPage() {
  const supabase = await createClient();
  const user = await getAuthenticatedUser(supabase);

  if (!user) redirect("/coach/login");

  const coach = await getAcceptedCoachForUser(supabase, user);
  if (!coach) redirect("/coach/login");

  return (
    <main className="mesh-blue min-h-screen bg-bg px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/coach"
          className="inline-flex items-center gap-2 rounded-full bg-bg/80 px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Coach Home
        </Link>
        <div className="mt-6 rounded-[8px] border border-border bg-bg p-6 md:p-8">
          <h1 className="font-display text-4xl font-bold text-text">
            Capture the win while it&apos;s still fresh 🎉
          </h1>
          <p className="mt-3 max-w-2xl text-text-muted">
            Choose the kind of proof you need, pick a few questions, and send your client one simple link.
          </p>
        </div>

        <section className="mt-6 rounded-[8px] border border-border bg-bg p-5 md:p-6">
          <RequestForm
            defaultCoachName={coach.name || ""}
            defaultBusinessName={coach.business_name || ""}
          />
        </section>
      </div>
    </main>
  );
}
