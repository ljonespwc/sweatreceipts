/* ============================================
   MOCKUP FIXTURES
   --------------------------------------------
   Shared seed data for the four asset mockups
   (Transformation Card, Quote Card, Case Study
   Page, Wall of Love). One source of truth so
   the /mockups/* routes and the landing-page
   carousel modal render the same hypothetical
   coach + client.
   ============================================ */

export type Coach = {
  brand: string;
  monogram: string;
  tagline: string;
  domain: string;
  location: string;
  email: string;
  coachName: string; // used in CTAs ("Book a consult with Coach Maya")
};

export type Client = {
  name: string;
  meta: string;
  headline: string;
  secondary?: string;
  quote?: string;
  slug: string;
};

export type PullQuote = {
  body: string;
  client: string;
  meta: string;
};

export const coachFixture: Coach = {
  brand: "Rivera Strength Co.",
  monogram: "RS",
  tagline: "Strength coaching for women returning to training.",
  domain: "riverastrength.com",
  location: "Denver, CO",
  email: "hello@riverastrength.com",
  coachName: "Coach Maya",
};

/* ============================================
   Featured client — Jess M.
   Used on all four assets. The richer client
   object includes everything any asset needs.
   ============================================ */
export const jessFixture = {
  name: "Jess M.",
  age: 38,
  program: "Return to Strong",
  programLong: "16-Week Return to Strong Program",
  programDuration: "16 weeks",
  programFrequency: "3 sessions / week",
  programFormat: "Hybrid in-person + remote",
  meta: "Age 38 · Return to Strong · 16 weeks",
  attributionMeta: "Age 38 · 16-Week Return to Strong Client",
  slug: "jess-m",

  // Before/after photos — replaces the gray placeholder slots on the
  // Transformation Card. Paths are served statically from /public.
  beforePhoto: "/images/mockups/before-deadlift.png",
  afterPhoto: "/images/mockups/after-deadlift.png",

  // Metrics — every before/after in one place
  metrics: {
    deadliftBefore: "95",
    deadliftAfter: "205",
    deadliftUnit: "lb",
    weightBefore: "168 lb",
    weightAfter: "149 lb",
    weightChange: "−19 lb",
    bodyFatBefore: "31%",
    bodyFatAfter: "23%",
    bodyFatRange: "31% → 23%",
    waistBefore: '34"',
    waistAfter: '29"',
    waistChange: "−5 in",
    pullUpsBefore: "0",
    pullUpsAfter: "4 strict",
    consistency: "94%",
  },

  // Pre-composed roster strings used on the Wall of Love featured card
  wallHeadline: "Deadlift 95 → 205 lb",
  wallSecondary: "−19 lb · Body fat 31% → 23%",
  wallQuote: "My body came with me.",

  // Card + Case Study headlines
  cardEditorialHeadline:
    "Gained 110 lb on her deadlift and lost 19 lb in 16 weeks.",
  caseStudyHeadline:
    "From postpartum to personal best: Jess M.'s 16-week return to strong.",
  caseStudySubhead:
    "How a new mom went from rebuilding the basics to deadlifting more than twice her bodyweight, and why the numbers mattered more than the scale.",

  // Quotes
  transformationCardQuote:
    "Maya started with where I was. We tracked everything, and the numbers actually changed.",
  quoteCardBefore:
    "For the first time I could see my numbers actually changing — not just the scale, but how much I was lifting, how I was sleeping, how I felt when I picked up my son. ",
  quoteCardEmphasis: "My body came with me.",
  caseStudyPullQuote:
    "I finished this program stronger than I was before I got pregnant. That's what I needed someone to prove to me was possible.",

  // Narrative (Case Study)
  narrative: {
    startingPoint:
      "Jess came to Rivera Strength Co. 14 months after the birth of her second child. She'd tried two other trainers and left both feeling like her postpartum body was a problem to manage rather than an athlete to rebuild. Her goal wasn't weight loss. Her goal was to feel strong again—to pick up her son without thinking about her back, to sleep through the night, to stop negotiating with her own body every morning.",
    approach:
      "The first four weeks were foundation work. No PR attempts, no intensity chasing. We tracked five metrics weekly: body composition, waist circumference, a core lift, sleep quality, and energy on a 1-to-10 scale. The rule was simple: the data told us what to do next. When the numbers said recover, we recovered. When they said push, we pushed. Jess didn't need another program telling her to work harder. She needed one that listened.",
    result:
      "By week 8, Jess had doubled her deadlift from 95 to 195 pounds. By week 12, she hit her first strict pull-up. By week 16, she was lifting more than she had before her first pregnancy, with a 94% session consistency rate, a waist circumference five inches smaller, and sleep scores that had moved from a 5/10 to an 8/10. She didn't just return to strong. She passed herself.",
  },
};

/* ============================================
   Roster — six additional clients shown in the
   Wall of Love grid beside Jess's featured card.
   ============================================ */
export const rosterFixture: Client[] = [
  {
    name: "Priya S.",
    meta: "Age 42 · Perimenopause Strength · 20 weeks",
    headline: "Deadlift +135 lb",
    secondary: "First rep over bodyweight.",
    slug: "priya-s",
  },
  {
    name: "Kenji T.",
    meta: "Age 29 · Recomp + Pull-up Project · 14 weeks",
    headline: "0 → 6 pull-ups",
    secondary: "−27 lb body weight.",
    slug: "kenji-t",
  },
  {
    name: "Allison R.",
    meta: "Age 35 · Post-ACL Return · 18 weeks",
    headline: "Full squat symmetry",
    secondary: "Both sides equal under load.",
    slug: "allison-r",
  },
  {
    name: "Dana L.",
    meta: "Age 45 · Recomp + Habits · 24 weeks",
    headline: "−4% body fat",
    secondary: "+3 lb of lean mass.",
    slug: "dana-l",
  },
  {
    name: "Rosa M.",
    meta: "Age 50 · Bone Density Protocol · 16 weeks",
    headline: "Back squat +80 lb",
    secondary: "DEXA score moved up.",
    slug: "rosa-m",
  },
  {
    name: "Theo B.",
    meta: "Age 31 · New-dad Strength Reset · 12 weeks",
    headline: "Deadlift 315 lb",
    secondary: "−15 lb, back to pre-kid strength.",
    slug: "theo-b",
  },
];

/* Wall of Love pull quotes — two additional voices woven through the grid. */
export const smallQuoteFixture: PullQuote = {
  body: "I stopped flinching at the word \u201Cheavy.\u201D",
  client: "Priya S.",
  meta: "Perimenopause Strength · 20 weeks",
};

export const bigQuoteFixture: PullQuote = {
  body: "I felt like myself again. Just stronger.",
  client: "Theo B.",
  meta: "New-dad Strength Reset · 12 weeks",
};

/* ============================================
   Butter/Champagne theme values — shared by the
   Case Study Page and Wall of Love (single-theme
   hosted assets). Each key maps to a CSS custom
   property on the outer container.
   ============================================ */
export const butterChampagneTheme = {
  gradientStart: "oklch(97% 0.025 95)",
  gradientEnd: "oklch(93% 0.03 75)",
  accent: "oklch(60% 0.14 80)",
};
