export const OUTREACH_EMAIL_TEMPLATES = [
  {
    key: "founder_research",
    label: "Client Win",
    subject: "Turn one client win into proof",
    description: "Leads with the core Client Story Request offer.",
  },
  {
    key: "free_asset",
    label: "Awkward Ask",
    subject: "A less awkward way to ask for testimonials",
    description: "Names the awkward testimonial ask and offers a lighter workflow.",
  },
  {
    key: "unused_proof",
    label: "Blank Box",
    subject: "Your client should not have to write from scratch",
    description: "Focuses on clients freezing when asked for a testimonial.",
  },
  {
    key: "coach_process",
    label: "Better Proof",
    subject: "Generic praise does not sell coaching",
    description: "Frames the workflow as a way to collect stronger proof.",
  },
] as const;

export type OutreachEmailTemplateKey = (typeof OUTREACH_EMAIL_TEMPLATES)[number]["key"];

export const DEFAULT_OUTREACH_EMAIL_TEMPLATE: OutreachEmailTemplateKey = "founder_research";

export function getOutreachEmailTemplate(key: string | null | undefined) {
  return OUTREACH_EMAIL_TEMPLATES.find((template) => template.key === key) ?? OUTREACH_EMAIL_TEMPLATES[0];
}

function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || "there";
}

export function renderOutreachEmail(templateKey: string | null | undefined, name: string) {
  const template = getOutreachEmailTemplate(templateKey);
  const greeting = `Hi ${firstName(name)},`;
  const personalIntro = "Quick note from my personal email. This isn't an automated campaign.";
  const first100Reason = "I'm giving the first 100 coaches free access because the workflow only gets better when it's used on real client wins.";
  const cta = "No credit card. You can use it once, or use it for 10 clients if you want to collect more stories.\n\nGet free access here:\nhttps://sweatreceipts.com/first-100";
  const ps = "P.S. The whole point is to make the ask easier for both you and your client.";

  const bodies: Record<OutreachEmailTemplateKey, string> = {
    founder_research: `${greeting}

${personalIntro}

I'm building SweatReceipts for fitness and nutrition coaches who already have client wins, but need an easier way to turn those wins into proof they can actually use.

The first free workflow is called Client Story Request.

Instead of asking a client to "write a testimonial," you create a short guided request around one real win. Your client gets a secure link, answers naturally, and you get the story behind the result: what changed, why it mattered, best lines, and usable testimonial copy.

${first100Reason}

${cta}

Lance

${ps}`,
    free_asset: `${greeting}

${personalIntro}

I'm building SweatReceipts because asking for testimonials can feel weird, even when the client is happy.

The client got the result. You know the story matters. But "Can you write me a testimonial?" can feel like homework for them and self-promotion for you.

So I built a free workflow called Client Story Request.

You choose one client win, send one secure link, and the client gets a guided conversation instead of a blank testimonial box. They can answer naturally, skip anything, and avoid trying to sound polished.

${first100Reason}

${cta}

Lance

${ps}`,
    unused_proof: `${greeting}

${personalIntro}

I'm building SweatReceipts for coaches who have real client wins sitting in texts, DMs, check-ins, photos, and memory.

The problem is usually not that clients are unwilling to help.

It's that a blank testimonial box makes people freeze.

The first free workflow is Client Story Request. You create a request around one real client win, send a secure link, and your client answers guided questions like they're texting you. SweatReceipts pulls out the proof summary, useful lines, and testimonial copy from the conversation.

${first100Reason}

${cta}

Lance

${ps}`,
    coach_process: `${greeting}

${personalIntro}

I'm building SweatReceipts because the best fitness testimonials are not just nice quotes.

They show the result, the starting point, the hesitation, the turning point, and why the coaching worked.

The first free workflow is Client Story Request. It helps you turn one real client win into a guided client conversation, then gives you back usable proof: a summary, stronger testimonial copy, best lines, suggested uses, and the full transcript.

${first100Reason}

${cta}

Lance

${ps}`,
  };

  return {
    key: template.key,
    label: template.label,
    subject: template.subject,
    body: bodies[template.key],
  };
}
