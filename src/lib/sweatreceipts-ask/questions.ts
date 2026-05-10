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
    label: "A fresh win",
    description: "Something good just happened and you want to capture it while it's fresh.",
    suggestedQuestions: [
      {
        id: "fresh-win-what-happened",
        text: "What happened that made this feel like such a big win for you?",
        purpose: "Gets the client to name the win in their own words.",
      },
      {
        id: "fresh-win-now-possible",
        text: "What can you do now that you couldn't do before?",
        purpose: "Turns the win into a clear before-and-after change.",
      },
      {
        id: "fresh-win-specific-details",
        text: "What did you notice that told you something had really changed?",
        purpose: "Pulls out the client-side details behind the visible result.",
      },
      {
        id: "fresh-win-real-life",
        text: "Where have you noticed this showing up outside the gym or program?",
        purpose: "Connects the result to real life.",
      },
    ],
  },
  {
    id: "transformation",
    label: "A bigger transformation",
    description: "The client has changed meaningfully over time and there's a clear before and after.",
    suggestedQuestions: [
      {
        id: "transformation-before",
        text: "Before we started working together, what felt hardest or most frustrating?",
        purpose: "Captures the before state in language a future client can recognize.",
      },
      {
        id: "transformation-hesitation",
        text: "What almost stopped you from getting started?",
        purpose: "Surfaces the hesitation before the client took action.",
      },
      {
        id: "transformation-now-possible",
        text: "What can you do now that you couldn't do before?",
        purpose: "Shows the transformation as a lived outcome.",
      },
      {
        id: "transformation-feels-different",
        text: "How does life or training feel different now than when you started?",
        purpose: "Captures the emotional payoff in plain language.",
      },
    ],
  },
  {
    id: "hesitation",
    label: "A common hesitation",
    description: "The client had a doubt, fear, or objection that future clients may also have.",
    suggestedQuestions: [
      {
        id: "hesitation-almost-stopped",
        text: "What almost stopped you from getting started?",
        purpose: "Names the worry or objection that almost prevented action.",
      },
      {
        id: "hesitation-tried-before",
        text: "What had you tried before, and why didn't it stick?",
        purpose: "Shows why this attempt was different from past failures.",
      },
      {
        id: "hesitation-believed-before",
        text: "Before you started, what were you worried might be true for you?",
        purpose: "Finds the self-doubt beneath the objection without making it feel heavy.",
      },
      {
        id: "hesitation-same-worry",
        text: "What would you tell someone who has that same worry?",
        purpose: "Creates natural recommendation language for a similar prospect.",
      },
    ],
  },
  {
    id: "process-belief",
    label: "Why the process worked",
    description: "The client's result came from your process, support, or way of coaching.",
    suggestedQuestions: [
      {
        id: "process-belief-surprised",
        text: "What surprised you most about the process?",
        purpose: "Reveals what made the coaching different from what the client expected.",
      },
      {
        id: "process-belief-easier",
        text: "What made the plan feel easier to follow than you expected?",
        purpose: "Makes the process feel practical and believable.",
      },
      {
        id: "process-belief-supported",
        text: "Was there a moment when you felt especially supported?",
        purpose: "Captures a concrete moment of coaching support.",
      },
      {
        id: "process-belief-weekly-routine",
        text: "What changed in your week-to-week routine?",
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
