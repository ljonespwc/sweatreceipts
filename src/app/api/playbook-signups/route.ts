import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createClient } from "@/lib/supabase/server";

const FROM_CONFIRMATION = "Lance <lance@send.sweatreceipts.com>";
const FROM_NOTIFICATION = "SweatReceipts <notifications@send.sweatreceipts.com>";
const PLAYBOOK_URL = "https://sweatreceipts.com/downloads/testimonial-playbook.pdf";

const CLIENT_COUNT_OPTIONS = new Set([
  "0-2",
  "3-10",
  "11-25",
  "26+",
]);

const DESTINATION_OPTIONS = new Set([
  "instagram",
  "website",
  "google_reviews",
  "folder",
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
  "ready_message",
  "right_timing",
  "simple_client_form",
  "automatic_reminders",
  "usage_clarity",
]);

type PlaybookSignupPayload = {
  email?: unknown;
  clientCount?: unknown;
  testimonialDestinations?: unknown;
  testimonialPain?: unknown;
  askPromptSignal?: unknown;
  sourcePath?: unknown;
  utmSource?: unknown;
  utmMedium?: unknown;
  utmCampaign?: unknown;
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

function getConfirmationBody() {
  return `Hey — Lance here.

Here is your copy of The Fitness Coach's Testimonial Playbook:

${PLAYBOOK_URL}

The playbook is built to help you ask better questions, collect stronger client stories, and turn real transformations into proof that can actually help fill your roster.

If you read it and realize your current testimonial workflow is clunkier than it needs to be, hit reply and tell me where it breaks. I read those replies personally.

— Lance
Founder, SweatReceipts
https://sweatreceipts.com
`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as PlaybookSignupPayload;

    if (!isEmail(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const email = body.email.trim().toLowerCase();
    const clientCount =
      typeof body.clientCount === "string" ? body.clientCount : "";
    const testimonialPain =
      typeof body.testimonialPain === "string" ? body.testimonialPain : "";
    const askPromptSignal =
      typeof body.askPromptSignal === "string" ? body.askPromptSignal : "";
    const testimonialDestinations = Array.isArray(
      body.testimonialDestinations
    )
      ? body.testimonialDestinations.filter(
          (value): value is string => typeof value === "string"
        )
      : [];

    if (
      !CLIENT_COUNT_OPTIONS.has(clientCount) ||
      testimonialDestinations.length === 0 ||
      testimonialDestinations.some((value) => !DESTINATION_OPTIONS.has(value)) ||
      !PAIN_OPTIONS.has(testimonialPain) ||
      !ASK_PROMPT_OPTIONS.has(askPromptSignal)
    ) {
      return NextResponse.json(
        { error: "Please answer each playbook question." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const { error: insertError } = await supabase
      .from("playbook_signups")
      .insert({
        email,
        client_count: clientCount,
        testimonial_destinations: testimonialDestinations,
        testimonial_pain: testimonialPain,
        ask_prompt_signal: askPromptSignal,
        source_path: optionalString(body.sourcePath),
        utm_source: optionalString(body.utmSource),
        utm_medium: optionalString(body.utmMedium),
        utm_campaign: optionalString(body.utmCampaign),
      });

    if (insertError) {
      console.error("[playbook] Supabase insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to save your signup." },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const replyTo =
      process.env.FOUNDER_NOTIFICATION_EMAIL || "lance@send.sweatreceipts.com";

    try {
      const { data, error } = await resend.emails.send({
        from: FROM_CONFIRMATION,
        to: email,
        replyTo,
        subject: "Your Fitness Coach's Testimonial Playbook",
        text: getConfirmationBody(),
      });
      if (error) {
        console.error("[playbook] confirmation Resend error:", error);
      } else {
        console.log("[playbook] confirmation sent, id:", data?.id);
      }
    } catch (err) {
      console.error("[playbook] confirmation send threw:", err);
    }

    try {
      const { data, error } = await resend.contacts.create({ email });
      if (error) {
        console.error("[playbook] contacts.create Resend error:", error);
      } else {
        console.log("[playbook] contact created, id:", data?.id);
      }
    } catch (err) {
      console.error("[playbook] contacts.create threw:", err);
    }

    const founderEmail = process.env.FOUNDER_NOTIFICATION_EMAIL;
    if (founderEmail) {
      try {
        const { data, error } = await resend.emails.send({
          from: FROM_NOTIFICATION,
          to: founderEmail,
          subject: `New playbook signup: ${email}`,
          text: [
            `${email} requested the testimonial playbook.`,
            `Time: ${new Date().toISOString()}`,
            "",
            `Active clients: ${clientCount}`,
            `Current testimonial destinations: ${testimonialDestinations.join(", ")}`,
            `Hardest part: ${testimonialPain}`,
            `Would make asking easier: ${askPromptSignal}`,
            `Source path: ${optionalString(body.sourcePath) || "unknown"}`,
            `UTM source: ${optionalString(body.utmSource) || "none"}`,
            `UTM medium: ${optionalString(body.utmMedium) || "none"}`,
            `UTM campaign: ${optionalString(body.utmCampaign) || "none"}`,
          ].join("\n"),
        });
        if (error) {
          console.error("[playbook] notification Resend error:", error);
        } else {
          console.log("[playbook] notification sent, id:", data?.id);
        }
      } catch (err) {
        console.error("[playbook] notification send threw:", err);
      }
    }

    return NextResponse.json({ success: true, playbookUrl: PLAYBOOK_URL });
  } catch (err) {
    console.error("[playbook] handler error:", err);
    return NextResponse.json(
      { error: "Failed to request the playbook." },
      { status: 500 }
    );
  }
}
