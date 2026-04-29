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

  const bodies: Record<OutreachEmailTemplateKey, string> = {
    founder_research: `${greeting}

I'm reaching out from my personal email because this is a real founder research note, not an automated campaign.

I'm a software developer, and my wife is a certified nutrition coach, so I'm close enough to this world to know client wins matter but often don't get turned into useful marketing proof.

I'm trying to learn from health and fitness coaches who already have client wins.

Whether you already share client wins or have a few sitting around untouched, I'm trying to understand how coaches turn real results into marketing proof that actually helps people take the next step.

Do you have a client result you've been meaning to turn into a post, testimonial, or short case study, but just haven't gotten around to yet?

If you do, I'd be happy to turn one into a polished piece you can use.

In return, I'd love 15 minutes to ask how you currently collect testimonials, get client permission, and decide what results are worth sharing.

Would that be useful?

Lance`,
    free_asset: `${greeting}

I have a small offer that might be useful.

If you have a client result sitting in your notes, photos, texts, or memory somewhere, I'd be happy to turn it into a polished testimonial or short case study you can use in your marketing.

I'm building SweatReceipts for health and fitness coaches, and I'm trying to understand how coaches turn real results into marketing proof that actually helps people take the next step.

That could mean leveling up testimonials you're already sharing, or finally using a client win that's been sitting around untouched.

All I'd ask in return is 15 minutes to hear how you currently collect testimonials, ask for permission, and decide which client results are worth posting.

Do you have one client win you'd want me to turn into something usable?

Lance
SweatReceipts.com`,
    unused_proof: `${greeting}

One thing I'm trying to understand: most good coaches seem to have better client proof than their marketing actually shows.

The wins happen, but turning them into a post, testimonial, or case study takes time and usually gets pushed aside.

Whether you already share client wins or have a few sitting around untouched, I'm trying to understand how coaches turn real results into marketing proof that actually helps people take the next step.

I'm working on SweatReceipts to help coaches turn those client wins into usable marketing proof without making it a whole project.

If you have a client result you've been meaning to share, I'd be happy to turn one into a polished piece you can use.

In return, I'd love 15 minutes to ask how you currently collect testimonials, get client permission, and decide what results are worth sharing.

Would that be useful?

Lance`,
    coach_process: `${greeting}

I'm trying to learn from health and fitness coaches who already have client wins and a real process behind those results.

I'm a software developer, and my wife is a certified nutrition coach, so I'm close enough to this world to know client wins matter but often don't get turned into useful marketing proof.

I'm especially interested in how coaches collect testimonials, ask clients for permission, and decide which outcomes are worth sharing publicly.

Whether you already share client wins or have a few sitting around untouched, I'm trying to understand how coaches turn real results into marketing proof that actually helps people take the next step.

If you have a client result you've been meaning to turn into a post, testimonial, or short case study, I'd be happy to produce one for you that you can use.

In return, I'd love 15 minutes to hear how you normally handle client results and what makes that process easy or annoying.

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
