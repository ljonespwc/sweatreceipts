import { Resend } from "resend";

const FROM_RESULT = "Lance <lance@send.sweatreceipts.com>";

type SendCoachResultEmailParams = {
  coachEmail: string;
  coachName: string;
  clientFirstName: string;
  resultOrWin: string;
  resultUrl: string;
};

function getResultEmailBody({
  coachName,
  clientFirstName,
  resultOrWin,
  resultUrl,
}: SendCoachResultEmailParams) {
  return `Hey ${coachName} -

${clientFirstName} finished their testimonial.

"${resultOrWin}"

I pulled out the proof summary, testimonial copy, best lines, suggested uses, and the full transcript.

Here is the private results page:
${resultUrl}

Lance
Co-founder, sweatreceipts.com
`;
}

export async function sendCoachResultEmail(params: SendCoachResultEmailParams) {
  if (!process.env.RESEND_API_KEY) {
    console.error("[testimonial result email] missing RESEND_API_KEY");
    return { sent: false, id: null };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const replyTo =
    process.env.FOUNDER_NOTIFICATION_EMAIL || "lance@send.sweatreceipts.com";

  try {
    const { data, error } = await resend.emails.send({
      from: FROM_RESULT,
      to: params.coachEmail,
      replyTo,
      subject: `New SweatReceipts testimonial from ${params.clientFirstName}`,
      text: getResultEmailBody(params),
    });

    if (error) {
      console.error("[testimonial result email] Resend error:", error);
      return { sent: false, id: null };
    } else {
      console.log("[testimonial result email] sent, id:", data?.id);
      return { sent: true, id: data?.id || null };
    }
  } catch (error) {
    console.error("[testimonial result email] send threw:", error);
    return { sent: false, id: null };
  }
}
