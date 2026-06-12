import { NextResponse } from "next/server";
import { Resend } from "resend";
import { createServiceRoleClient } from "@/lib/supabase/service-role";

/* ============================================
   RECEIPT PRINTER — lead capture
   --------------------------------------------
   The download gate. Stores the email in
   free_card_leads, mirrors it into Resend
   contacts, and pings Lance. No magic link, no
   account — this is a list builder, not auth.
   ============================================ */

function isEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  );
}

function optionalString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    if (!isEmail(body.email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    const email = body.email.trim().toLowerCase();

    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.SUPABASE_SERVICE_ROLE_KEY
    ) {
      // Local dev without .env.local — let the download flow proceed.
      console.warn("[receipt-printer] Supabase not configured — lead not stored.");
      return NextResponse.json({ success: true });
    }

    const supabase = createServiceRoleClient();
    const { error: insertError } = await supabase.from("free_card_leads").insert({
      email,
      card_type: optionalString(body.cardType),
      format: optionalString(body.format),
      source_path: optionalString(body.sourcePath),
      utm_source: optionalString(body.utmSource),
      utm_medium: optionalString(body.utmMedium),
      utm_campaign: optionalString(body.utmCampaign),
      utm_content: optionalString(body.utmContent),
    });

    if (insertError) {
      console.error("[receipt-printer] lead insert error:", insertError);
      return NextResponse.json(
        { error: "Failed to save your email. Please try again." },
        { status: 500 }
      );
    }

    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);

      try {
        const { error } = await resend.contacts.create({ email });
        if (error) {
          console.error("[receipt-printer] contacts.create error:", error);
        }
      } catch (err) {
        console.error("[receipt-printer] contacts.create threw:", err);
      }

      const founderEmail = process.env.FOUNDER_NOTIFICATION_EMAIL;
      if (founderEmail) {
        try {
          const { error } = await resend.emails.send({
            from: "SweatReceipts <notifications@send.sweatreceipts.com>",
            to: founderEmail,
            subject: `Receipt Printer lead: ${email}`,
            text: [
              `${email} downloaded a card from the Receipt Printer.`,
              `Card: ${optionalString(body.cardType) || "unknown"} · ${optionalString(body.format) || "unknown"}`,
              `Time: ${new Date().toISOString()}`,
            ].join("\n"),
          });
          if (error) {
            console.error("[receipt-printer] notification error:", error);
          }
        } catch (err) {
          console.error("[receipt-printer] notification threw:", err);
        }
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[receipt-printer] lead handler error:", err);
    return NextResponse.json(
      { error: "Failed to save your email." },
      { status: 500 }
    );
  }
}
