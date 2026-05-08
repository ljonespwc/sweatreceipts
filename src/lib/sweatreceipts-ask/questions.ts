export type ProofJobId = "fresh-win" | "transformation" | "hesitation" | "process-belief";

export type SweatReceiptsAskQuestion = {
  id: string;
  text: string;
  purpose: string;
};

export type ProofJob = {
  id: ProofJobId;
  label: string;
  description: string;
  suggestedQuestions: SweatReceiptsAskQuestion[];
};

export const proofJobs: ProofJob[] = [
  {
    id: "fresh-win",
    label: "Fresh win",
    description: "Capture a client milestone while the details are still easy to remember.",
    suggestedQuestions: [
      {
        id: "fresh-win-what-happened",
        text: "What happened that made this feel like a win?",
        purpose: "Names the fresh client result in their own words.",
      },
      {
        id: "fresh-win-now-possible",
        text: "What can you do now that you couldn't do 90 days ago?",
        purpose: "Turns the win into a concrete before-and-after change.",
      },
      {
        id: "fresh-win-specific-details",
        text: "What specific numbers, milestones, or details changed?",
        purpose: "Pulls out measurable or vivid proof.",
      },
      {
        id: "fresh-win-real-life",
        text: "Where did you notice this outside the gym or program?",
        purpose: "Connects the result to real life.",
      },
    ],
  },
  {
    id: "transformation",
    label: "Transformation",
    description: "Build a fuller before-and-after story with context, result, and emotional payoff.",
    suggestedQuestions: [
      {
        id: "transformation-before",
        text: "What were you struggling with before we started working together?",
        purpose: "Captures the before state a future client can recognize.",
      },
      {
        id: "transformation-hesitation",
        text: "What almost stopped you from signing up?",
        purpose: "Surfaces the decision barrier before the client started.",
      },
      {
        id: "transformation-now-possible",
        text: "What can you do now that you couldn't do 90 days ago?",
        purpose: "Shows the client transformation as a lived outcome.",
      },
      {
        id: "transformation-specific-numbers",
        text: "What specific numbers changed?",
        purpose: "Adds concrete evidence to the story.",
      },
      {
        id: "transformation-feels-different",
        text: "How does this feel different from where you started?",
        purpose: "Captures the emotional payoff without forcing polished copy.",
      },
    ],
  },
  {
    id: "hesitation",
    label: "Hesitation",
    description: "Collect proof that speaks to a nervous prospect with the same concern.",
    suggestedQuestions: [
      {
        id: "hesitation-almost-stopped",
        text: "What almost stopped you from signing up?",
        purpose: "Names the objection that almost prevented action.",
      },
      {
        id: "hesitation-tried-before",
        text: "What had you tried before this, and why didn't it stick?",
        purpose: "Shows why this attempt was different from past failures.",
      },
      {
        id: "hesitation-believed-before",
        text: "What did you believe about yourself before you started?",
        purpose: "Finds the self-doubt or identity barrier beneath the objection.",
      },
      {
        id: "hesitation-same-worry",
        text: "What would you tell someone with the same worry?",
        purpose: "Creates natural recommendation language for a similar prospect.",
      },
    ],
  },
  {
    id: "process-belief",
    label: "Process belief",
    description: "Show that the coaching felt doable, personal, and realistic week to week.",
    suggestedQuestions: [
      {
        id: "process-belief-surprised",
        text: "What surprised you most about the process?",
        purpose: "Reveals what made the coaching different from expectations.",
      },
      {
        id: "process-belief-easier",
        text: "What made the plan easier to follow?",
        purpose: "Makes the process feel practical and believable.",
      },
      {
        id: "process-belief-supported",
        text: "When did you feel supported during the process?",
        purpose: "Captures a concrete moment of coaching support.",
      },
      {
        id: "process-belief-weekly-routine",
        text: "What changed in your weekly routine?",
        purpose: "Shows the practical behavior change behind the result.",
      },
    ],
  },
];

export const defaultProofJobId: ProofJobId = "fresh-win";

export function getProofJob(id: string): ProofJob | undefined {
  return proofJobs.find((proofJob) => proofJob.id === id);
}

export function isProofJobId(id: string): id is ProofJobId {
  return getProofJob(id) !== undefined;
}
