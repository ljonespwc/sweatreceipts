import { NextResponse } from "next/server";
import { Resend } from "resend";

// Both "from" addresses use the verified subdomain send.sweatreceipts.com.
// Replies to the confirmation are routed via reply-to to Lance's actual
// inbox (FOUNDER_NOTIFICATION_EMAIL) so any response reaches him directly.
const FROM_CONFIRMATION = "Lance <lance@send.sweatreceipts.com>";
const FROM_NOTIFICATION = "SweatReceipts <notifications@send.sweatreceipts.com>";

const CONFIRMATION_SUBJECT = "You're on the SweatReceipts list.";

const CONFIRMATION_BODY = `Hey — Lance here.

You just joined the SweatReceipts waitlist. Thanks for that.

I'm building this because every fitness coach I talk to spends 30+ minutes in Canva making a single transformation post — and that post disappears from the feed 24 hours later. There's a far better way to turn client wins into marketing, and I'm close to showing you.

I'll email when early access opens. In the meantime, if you want to tell me what's broken in your current testimonial or transformation workflow, just hit reply. Every one of those replies shapes what I build next.

— Lance
Founder, SweatReceipts
https://sweatreceipts.com
`;

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    // 1. Confirmation email to the signup — primary operation for the visitor.
    // Reply-to routes to the founder's real inbox so replies actually land.
    const replyTo =
      process.env.FOUNDER_NOTIFICATION_EMAIL || "lance@send.sweatreceipts.com";
    try {
      const { data, error } = await resend.emails.send({
        from: FROM_CONFIRMATION,
        to: email,
        replyTo,
        subject: CONFIRMATION_SUBJECT,
        text: CONFIRMATION_BODY,
      });
      if (error) {
        console.error("[waitlist] confirmation Resend error:", error);
      } else {
        console.log("[waitlist] confirmation sent, id:", data?.id);
      }
    } catch (err) {
      console.error("[waitlist] confirmation send threw:", err);
    }

    // 2. Add to Resend contacts so the Audience page has a record of
    // every waitlist signup. Best-effort — if the SDK complains about a
    // missing audienceId we log and continue; emails are the primary job.
    try {
      const { data, error } = await resend.contacts.create({ email });
      if (error) {
        console.error("[waitlist] contacts.create Resend error:", error);
      } else {
        console.log("[waitlist] contact created, id:", data?.id);
      }
    } catch (err) {
      console.error("[waitlist] contacts.create threw:", err);
    }

    // 3. Founder notification — only if FOUNDER_NOTIFICATION_EMAIL is set.
    const founderEmail = process.env.FOUNDER_NOTIFICATION_EMAIL;
    if (founderEmail) {
      try {
        const { data, error } = await resend.emails.send({
          from: FROM_NOTIFICATION,
          to: founderEmail,
          subject: `New SweatReceipts signup: ${email}`,
          text: `${email} joined the waitlist.\nTime: ${new Date().toISOString()}`,
        });
        if (error) {
          console.error("[waitlist] notification Resend error:", error);
        } else {
          console.log("[waitlist] notification sent, id:", data?.id);
        }
      } catch (err) {
        console.error("[waitlist] notification send threw:", err);
      }
    } else {
      console.warn(
        "[waitlist] FOUNDER_NOTIFICATION_EMAIL not set — skipping founder notification"
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[waitlist] handler error:", err);
    return NextResponse.json(
      { error: "Failed to add to waitlist" },
      { status: 500 }
    );
  }
}
