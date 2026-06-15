import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createClient } from "@/lib/supabase/server";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

const FROM_NOTIFICATION = "SweatReceipts <notifications@send.sweatreceipts.com>";

const CLIENT_COUNT_OPTIONS = new Set([
  "0-2",
  "3-10",
  "11-25",
  "26+",
]);

const DESTINATION_OPTIONS = new Set([
  "folder",
  "google_reviews",
  "instagram",
  "texts_dms",
  "website",
  "not_collecting",
]);

const PAIN_OPTIONS = new Set([
  "asking_awkward",
  "takes_too_long",
  "dont_know_what_to_ask",
  "clients_dont_follow_through",
  "forget_to_ask",
]);

const ASK_PROMPT_OPTIONS = new Set([
  "better_questions",
  "right_timing",
  "ready_message",
  "simple_client_form",
  "usage_clarity",
]);

type First100ApplicationPayload = {
  email?: unknown;
  clientCount?: unknown;
  testimonialDestinations?: unknown;
  testimonialPain?: unknown;
  askPromptSignal?: unknown;
  sourcePath?: unknown;
  utmSource?: unknown;
  utmMedium?: unknown;
  utmCampaign?: unknown;
  utmContent?: unknown;
};

function isEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

function optionalString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function stringArray(value: unknown) {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function isEmailRateLimitError(error: { code?: string; status?: number }) {
  return error.code === "over_email_send_rate_limit" || error.status === 429;
}

function accessStartedSubject(sourcePath: string | null, email: string) {
  if (sourcePath?.startsWith("/pn-coaches"))
    return `PN coach access started: ${email}`;
  if (sourcePath?.startsWith("/receipt-request"))
    return `Receipt Request access started: ${email}`;
  if (sourcePath?.startsWith("/receipt-printer"))
    return `Receipt Printer access started: ${email}`;

  return `SweatReceipts access started: ${email}`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as First100ApplicationPayload;

    if (!isEmail(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const email = body.email.trim().toLowerCase();
    const clientCount =
      typeof body.clientCount === "string" ? body.clientCount : "";
    const testimonialDestinations = stringArray(body.testimonialDestinations);
    const testimonialPains = stringArray(body.testimonialPain);
    const askPromptSignals = stringArray(body.askPromptSignal);

    if (
      !CLIENT_COUNT_OPTIONS.has(clientCount) ||
      testimonialDestinations.length === 0 ||
      testimonialDestinations.some((value) => !DESTINATION_OPTIONS.has(value)) ||
      testimonialPains.length === 0 ||
      testimonialPains.some((value) => !PAIN_OPTIONS.has(value)) ||
      askPromptSignals.length === 0 ||
      askPromptSignals.some((value) => !ASK_PROMPT_OPTIONS.has(value))
    ) {
      return NextResponse.json(
        { error: "Please answer each question." },
        { status: 400 }
      );
    }

    const serviceSupabase = createServiceRoleClient();
    const { error: insertError } = await serviceSupabase
      .from("first100_applications")
      .insert({
        email,
        client_count: clientCount,
        testimonial_destinations: testimonialDestinations,
        testimonial_pain: testimonialPains.join(", "),
        ask_prompt_signal: askPromptSignals.join(", "),
        source_path: optionalString(body.sourcePath),
        utm_source: optionalString(body.utmSource),
        utm_medium: optionalString(body.utmMedium),
        utm_campaign: optionalString(body.utmCampaign),
        utm_content: optionalString(body.utmContent),
      });

    if (insertError) {
      console.error("[first-100] Supabase insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to save your access request." },
        { status: 500 }
      );
    }

    const { error: coachError } = await serviceSupabase
      .from("coaches")
      .upsert(
        {
          email,
          access_status: "accepted",
        },
        { onConflict: "email" }
      );

    if (coachError) {
      console.error("[first-100] coach upsert error:", coachError);
      await serviceSupabase
        .from("first100_applications")
        .delete()
        .eq("email", email);

      return NextResponse.json(
        { error: "Failed to create coach access." },
        { status: 500 }
      );
    }

    const supabase = await createClient();
    const requestUrl = new URL(request.url);
    const { error: magicLinkError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${requestUrl.origin}/auth/callback?next=/coach`,
      },
    });

    if (magicLinkError) {
      console.error("[first-100] magic link send error:", magicLinkError);
      await serviceSupabase.from("coaches").delete().eq("email", email);
      await serviceSupabase
        .from("first100_applications")
        .delete()
        .eq("email", email);

      return NextResponse.json(
        {
          error: isEmailRateLimitError(magicLinkError)
            ? "Supabase is temporarily limiting sign-in emails. Wait a few minutes, then try again."
            : "The sign-in email could not be sent. Please try again.",
        },
        { status: isEmailRateLimitError(magicLinkError) ? 429 : 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    try {
      const { data, error } = await resend.contacts.create({ email });
      if (error) {
        console.error("[first-100] contacts.create Resend error:", error);
      } else {
        console.log("[first-100] contact created, id:", data?.id);
      }
    } catch (err) {
      console.error("[first-100] contacts.create threw:", err);
    }

    const founderEmail = process.env.FOUNDER_NOTIFICATION_EMAIL;
    if (founderEmail) {
      try {
        const sourcePath = optionalString(body.sourcePath);
        const { data, error } = await resend.emails.send({
          from: FROM_NOTIFICATION,
          to: founderEmail,
          subject: accessStartedSubject(sourcePath, email),
          text: [
            `${email} got free access to both free tools in SweatReceipts (The Receipt Printer + The Receipt Request).`,
            `Time: ${new Date().toISOString()}`,
            "",
            `Active clients: ${clientCount}`,
            `Current testimonial destinations: ${testimonialDestinations.join(", ")}`,
            `Hardest part: ${testimonialPains.join(", ")}`,
            `Would make asking easier: ${askPromptSignals.join(", ")}`,
            `Source path: ${sourcePath || "unknown"}`,
            `UTM source: ${optionalString(body.utmSource) || "none"}`,
            `UTM medium: ${optionalString(body.utmMedium) || "none"}`,
            `UTM campaign: ${optionalString(body.utmCampaign) || "none"}`,
            `UTM content: ${optionalString(body.utmContent) || "none"}`,
          ].join("\n"),
        });
        if (error) {
          console.error("[first-100] notification Resend error:", error);
        } else {
          console.log("[first-100] notification sent, id:", data?.id);
        }
      } catch (err) {
        console.error("[first-100] notification send threw:", err);
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[first-100] handler error:", err);
    return NextResponse.json(
      { error: "Failed to start your free access." },
      { status: 500 }
    );
  }
}
