export const OUTREACH_EMAIL_TEMPLATES = [
  {
    key: "founder_research",
    label: "Founder Research",
    subject: "Quick question about a client win",
    description: "Transparent founder note, not a campaign.",
  },
  {
    key: "free_asset",
    label: "Free Asset",
    subject: "Want me to turn one client win into a case study?",
    description: "Leads with the concrete done-for-you offer.",
  },
  {
    key: "unused_proof",
    label: "Unused Proof",
    subject: "Are your best client wins easy to share?",
    description: "Points at the hidden pain: good proof not getting used.",
  },
  {
    key: "coach_process",
    label: "Coach Process",
    subject: "How do you collect client testimonials?",
    description: "Research-forward and respectful of their expertise.",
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

  const bodies: Record<OutreachEmailTemplateKey, string> = {
    founder_research: `${greeting}

${personalIntro}

I'm a software developer, and my wife is a PN-certified nutrition coach, so I'm close enough to this world to know client wins matter.

I'm looking for coaches who either already share client wins or have a few they haven't turned into useful proof yet.

If you have one client result in mind, I'd be happy to use an early version of my software to turn it into a downloadable testimonial card you can use on your website or in social posts.

In return, I'd love 15 minutes to ask how you collect testimonials, get permission, and decide what's worth sharing.

Would that be useful?

Lance`,
    free_asset: `${greeting}

${personalIntro}

I have a small offer that might be useful: if you have one client win in mind, I'll use an early version of my software to turn it into a downloadable testimonial card you can use on your website or in social posts.

That could mean leveling up something you're already sharing, or finally using a result that's been sitting in your notes, photos, texts, or memory.

All I'd ask in return is 15 minutes to hear how you collect testimonials, ask for permission, and decide which client results are worth posting.

Want me to make one for you?

Lance
SweatReceipts.com`,
    unused_proof: `${greeting}

${personalIntro}

One thing I'm trying to understand: most good coaches seem to have better client proof than their marketing actually shows.

The wins happen, but turning them into a post, testimonial, or case study takes time and often gets pushed aside.

If you have one result that deserves to be easier to share, I'd be happy to use an early version of my software to turn it into a downloadable testimonial card you can use on your website or in social posts.

In return, I'd love 15 minutes to ask how you collect testimonials, get permission, and decide what's worth sharing.

Would that be useful?

Lance`,
    coach_process: `${greeting}

${personalIntro}

I'm trying to learn from coaches who already have client wins and a real process behind those results.

I'm a software developer, and my wife is a PN-certified nutrition coach, so I'm close enough to this world to know client wins matter.

I'm especially interested in how you collect testimonials, ask for permission, and decide which outcomes are worth sharing publicly.

If you have one client result you'd be open to sharing, I'd be happy to use an early version of my software to turn it into a downloadable testimonial card you can use on your website or in social posts.

In return, I'd love 15 minutes to hear what makes that process easy or annoying.

Would you be open to that?

Lance`,
  };

  return {
    key: template.key,
    label: template.label,
    subject: template.subject,
    body: bodies[template.key],
  };
}
