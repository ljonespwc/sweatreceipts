import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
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
          className="text-sm font-semibold text-primary hover:text-primary-hover"
        >
          Back to coach home
        </Link>
        <div className="mt-6 rounded-[8px] border border-border bg-bg p-6 md:p-8">
          <p className="text-sm font-semibold text-primary">
            New client link
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-text">
            Ask for one stronger testimonial
          </h1>
          <p className="mt-3 max-w-2xl text-text-muted">
            Pick the proof you want, choose the questions, then send the generated link manually.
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
