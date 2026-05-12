export const OUTREACH_EMAIL_TEMPLATES = [
  {
    key: "founder_research",
    label: "Tina Awkward Ask",
    subject: "a less awkward way to ask for testimonials...",
    description: "Tina origin story focused on the awkwardness of asking.",
  },
  {
    key: "free_asset",
    label: "Tina Better Prompt",
    subject: "a less awkward way to ask for testimonials...",
    description: "Tina origin story focused on happy clients needing better prompts.",
  },
  {
    key: "unused_proof",
    label: "Tina Lost Proof",
    subject: "a less awkward way to ask for testimonials...",
    description: "Tina origin story focused on client proof disappearing in texts and check-ins.",
  },
  {
    key: "coach_process",
    label: "Tina One Coach",
    subject: "a less awkward way to ask for testimonials...",
    description: "Tina origin story focused on building the first version for one coach.",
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
  const reason = "I built it for Tina first. Now I want to see whether it helps other coaches with the same awkward ask before I turn it into a fuller product.";
  const ps = "P.S. The whole point is to make the ask easier for both you and your client.";

  const bodies: Record<OutreachEmailTemplateKey, string> = {
    founder_research: `${greeting}

My wife Tina is a certified nutrition coach, and one thing she kept running into was how awkward it felt to ask happy clients for testimonials.

The client would get the win. Tina would know the story mattered. But the actual ask still felt weird, like she was asking them to do homework or praise her on command.

So I built a simple testimonial request tool for her.

Instead of asking a client to write a testimonial from scratch, you create a short guided request around one real win. Your client gets a secure link, answers naturally, and you get back the story behind the result.

Tina tried it with real clients and was surprised by how much easier the ask felt.

${reason}

No credit card. You can use it once, or use it for as many client stories as you want to collect.

Get free access here:
https://sweatreceipts.com/first-100

Lance

${ps}`,
    free_asset: `${greeting}

I built SweatReceipts after watching my wife Tina, a certified nutrition coach, struggle with something that seems small until you have to do it:

asking a happy client for a testimonial.

The issue wasn't that her clients were unwilling to help. It was that "Could you write me a testimonial?" puts a lot on the client. They have to remember the story, decide what matters, and make it sound polished.

So I built Tina a better way to ask.

The core feature lets a coach send one secure link after a real client win. The client answers guided questions naturally, more like a conversation than a blank form. The result is usable proof: summary, best lines, testimonial copy, and suggested uses.

Tina tried it with real clients and the response was much easier than the old ask.

${reason}

No credit card. Try it with one client, or use it to collect several stories.

Get free access here:
https://sweatreceipts.com/first-100

Lance

${ps}`,
    unused_proof: `${greeting}

My wife Tina is a certified nutrition coach, and I kept noticing how much good client proof lived in places that were easy to lose.

A text after a good week. A quick check-in. A client casually saying something that would help another person trust the coaching.

The win was real, but turning it into something useful was still a chore.

So I built a simple testimonial request tool for her.

You start with one client win, send a secure guided link, and your client answers in their own words. The tool pulls out what changed, why it mattered, the best lines, and testimonial copy you can actually use.

Tina tried it with real clients, and it made the testimonial ask feel much lighter.

${reason}

No credit card. You can use it once, or use it for 10 clients if you want to build a stronger proof library.

Get free access here:
https://sweatreceipts.com/first-100

Lance

${ps}`,
    coach_process: `${greeting}

I didn't start SweatReceipts as a big software idea.

I started it because my wife Tina is a certified nutrition coach, and she had real client wins that deserved better than a vague testimonial ask or another blank form.

She needed a simple way to ask at the right moment, help the client answer naturally, and get back something useful without spending an afternoon turning raw notes into proof.

So I built a simple testimonial request tool for her.

You create a request around one client win, send one secure link, and your client answers guided questions. You get back the proof summary, stronger testimonial copy, best lines, suggested uses, and the full transcript.

Tina tried it with real clients and was surprised by how easy it made the ask.

${reason}

No credit card. Use it once, or keep using it while you collect more stories.

Get free access here:
https://sweatreceipts.com/first-100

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
