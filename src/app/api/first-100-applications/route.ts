import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createClient } from "@/lib/supabase/server";

const FROM_CONFIRMATION = "Lance <lance@send.sweatreceipts.com>";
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

function getConfirmationBody() {
  return `Hey - Lance here.

Thanks for raising your hand for the first 100.

I'm reviewing these personally. If the SweatReceipts Ask is a fit for your coaching practice, I'll follow up within 24 hours and get you set up to test a new way to ask one client for a stronger testimonial.

No credit card, no obligation. Just a real test with a real client win.

If there is a specific client result you already have in mind, hit reply and tell me the short version.

Lance
Founder, SweatReceipts
https://sweatreceipts.com
`;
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
        { error: "Please answer each first-100 question." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const { error: insertError } = await supabase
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
      });

    if (insertError) {
      console.error("[first-100] Supabase insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to save your application." },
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
        subject: "You're on the first 100 list",
        text: getConfirmationBody(),
      });
      if (error) {
        console.error("[first-100] confirmation Resend error:", error);
      } else {
        console.log("[first-100] confirmation sent, id:", data?.id);
      }
    } catch (err) {
      console.error("[first-100] confirmation send threw:", err);
    }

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
        const { data, error } = await resend.emails.send({
          from: FROM_NOTIFICATION,
          to: founderEmail,
          subject: `First 100 application: ${email}`,
          text: [
            `${email} asked to join the first 100 for the SweatReceipts Ask.`,
            `Time: ${new Date().toISOString()}`,
            "",
            `Active clients: ${clientCount}`,
            `Current testimonial destinations: ${testimonialDestinations.join(", ")}`,
            `Hardest part: ${testimonialPains.join(", ")}`,
            `Would make asking easier: ${askPromptSignals.join(", ")}`,
            `Source path: ${optionalString(body.sourcePath) || "unknown"}`,
            `UTM source: ${optionalString(body.utmSource) || "none"}`,
            `UTM medium: ${optionalString(body.utmMedium) || "none"}`,
            `UTM campaign: ${optionalString(body.utmCampaign) || "none"}`,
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
      { error: "Failed to join the first 100." },
      { status: 500 }
    );
  }
}
