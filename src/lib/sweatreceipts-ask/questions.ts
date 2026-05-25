export type ProofJobId = "fresh-win" | "transformation" | "hesitation" | "process-belief";

export type SweatReceiptsAskQuestion = {
  id: string;
  text: string;
  clientText: string;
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
        clientText:
          "What happened that made this feel like a real win? You can describe the moment, what changed, or what made you think, \"Okay, this is different.\"",
        purpose: "Gets the client to name the win in their own words.",
      },
      {
        id: "fresh-win-now-possible",
        text: "What can you do now that you couldn't do before?",
        clientText:
          "What can you do now that felt harder, out of reach, or less realistic before?",
        purpose: "Turns the win into a clear before-and-after change.",
      },
      {
        id: "fresh-win-specific-details",
        text: "What did you notice that told you something had really changed?",
        clientText:
          "What was one specific thing you noticed that told you something had changed? It could be something you did, felt, repeated, lifted, chose, or handled differently.",
        purpose: "Pulls out the client-side details behind the visible result.",
      },
      {
        id: "fresh-win-real-life",
        text: "Where have you noticed this showing up outside the gym or program?",
        clientText:
          "Have you noticed this win showing up anywhere in everyday life, like energy, confidence, clothes, sleep, work, family, or how you feel in your body?",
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
        clientText:
          "Before you started working with your coach, what felt hardest, most frustrating, or most stuck for you?",
        purpose: "Captures the before state in language a future client can recognize.",
      },
      {
        id: "transformation-hesitation",
        text: "What almost stopped you from getting started?",
        clientText:
          "Was there anything that almost stopped you from getting started, or made you unsure if this would work for you?",
        purpose: "Surfaces the hesitation before the client took action.",
      },
      {
        id: "transformation-now-possible",
        text: "What can you do now that you couldn't do before?",
        clientText:
          "What can you do now that you could not do, or did not believe you could do, before?",
        purpose: "Shows the transformation as a lived outcome.",
      },
      {
        id: "transformation-feels-different",
        text: "How does life or training feel different now than when you started?",
        clientText:
          "How does life, training, eating, or taking care of yourself feel different now compared with when you started?",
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
        clientText:
          "Before you started, was there anything that made you hesitate or wonder if this was the right move for you?",
        purpose: "Names the worry or objection that almost prevented action.",
      },
      {
        id: "hesitation-tried-before",
        text: "What had you tried before, and why didn't it stick?",
        clientText:
          "Had you tried anything before this? If so, what made those attempts hard to keep going?",
        purpose: "Shows why this attempt was different from past failures.",
      },
      {
        id: "hesitation-believed-before",
        text: "Before you started, what were you worried might be true for you?",
        clientText:
          "Before you started, what were you worried might be true for you, your body, your schedule, or your ability to follow through?",
        purpose: "Finds the self-doubt beneath the objection without making it feel heavy.",
      },
      {
        id: "hesitation-same-worry",
        text: "What would you tell someone who has that same worry?",
        clientText:
          "If someone else had that same worry, what would you tell them based on your experience?",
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
        clientText:
          "What surprised you most about working this way? It could be something about the plan, the support, or how the process felt.",
        purpose: "Reveals what made the coaching different from what the client expected.",
      },
      {
        id: "process-belief-easier",
        text: "What made the plan feel easier to follow than you expected?",
        clientText:
          "What made the plan easier to follow than you expected, even on normal busy days?",
        purpose: "Makes the process feel practical and believable.",
      },
      {
        id: "process-belief-supported",
        text: "Was there a moment when you felt especially supported?",
        clientText:
          "Was there a moment when you felt especially supported by your coach? What happened?",
        purpose: "Captures a concrete moment of coaching support.",
      },
      {
        id: "process-belief-weekly-routine",
        text: "What changed in your week-to-week routine?",
        clientText:
          "What changed in your regular week because of this coaching? Think about habits, choices, planning, workouts, meals, check-ins, or recovery.",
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
