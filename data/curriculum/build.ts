import type {
  Handout,
  HandoutSection,
  ModuleContent,
  Practice,
} from "../../lib/types";

/**
 * Compact authoring format for the drafted sessions. Everything a coach or
 * Veteran reads for one topic lives in one place. buildModule() adds the parts
 * that every session shares, so shared guidance is written once.
 */
export type DraftedModule = {
  title: string;
  purpose: string;
  objectives: string[];
  prepare: string;
  checkIn: { say: string[]; coach: string };
  monitoring: { say: string; coach: string };
  points: [heading: string, text: string][];
  invite: string;
  practice: Pick<Practice, "kind" | "title" | "intro" | "items"> & {
    columns?: string[];
    alternative: string;
  };
  debrief: string[];
  goal: { say: string[]; example: string };
  barriers: [barrier: string, strategy: string][];
  wrap: string;
  safety: string;
  handout: {
    title: string;
    opening: [heading: string, text: string];
    sections: Partial<HandoutSection>[];
    choices: string[];
    questions: string[];
    reminder: string;
  };
};

export type DomainDefaults = {
  /** Named in the preparation checklist, for example "sleep". */
  trendName: string;
  monitoringGuidance: string[];
  safety: string[];
};

export const coachingApproach =
  "Ask permission before sharing information or leading an exercise. Use open questions, affirmations, reflective listening, and summaries. Participation and goal setting are always collaborative.";

export const emptyMedia = {
  pdfId: "",
  imageId: "",
  imageAlt: "",
  videoUrl: "",
  videoTitle: "",
};

export function buildHandout(handout: DraftedModule["handout"]): Handout {
  const [openingHeading, opening] = handout.opening;
  return {
    title: handout.title,
    openingHeading,
    opening,
    sections: handout.sections.map((section) => ({
      label: "",
      heading: "",
      text: "",
      steps: [],
      tip: "",
      layout: "steps",
      ...section,
    })),
    planTitle: "My Practice Plan",
    planIntro: "Choose what feels comfortable and useful for you",
    choicesHeading: "What would I like to try?",
    choices: handout.choices,
    questions: handout.questions,
    reminder: handout.reminder,
  };
}

export function buildModule(
  draft: DraftedModule,
  summary: string,
  domain: DomainDefaults,
): ModuleContent {
  return {
    title: draft.title,
    summary,
    purpose: draft.purpose,
    minutes: "25–35 minutes",
    objectives: draft.objectives,
    preparation: [
      draft.prepare,
      `Check available ${domain.trendName} trends, recognizing that device estimates are imperfect.`,
      "Have the Veteran handout ready and review escalation procedures.",
    ],
    approach: coachingApproach,
    checkIn: {
      minutes: "4–5 min",
      say: draft.checkIn.say,
      coach: [draft.checkIn.coach],
    },
    monitoring: {
      minutes: "3–5 min",
      say: [draft.monitoring.say],
      coach: [draft.monitoring.coach, ...domain.monitoringGuidance],
    },
    skill: {
      minutes: "5 min",
      say: [draft.invite],
      coach: [
        "Share the talking points in your own words, one at a time. Pause after each and ask what fits.",
      ],
    },
    talkingPoints: draft.points.map(([heading, text]) => ({ heading, text })),
    practice: {
      kind: draft.practice.kind,
      title: draft.practice.title,
      intro: draft.practice.intro,
      columns: draft.practice.columns ?? [],
      items: draft.practice.items,
      alternativeTitle: "Talk it through instead",
      alternative: draft.practice.alternative,
    },
    debrief: {
      minutes: "4–6 min",
      say: draft.debrief,
      coach: [
        "Reflect back what you hear before offering anything new. Do not promise a particular result. What helps one person may not help another.",
      ],
    },
    goal: {
      minutes: "5 min",
      say: draft.goal.say,
      coach: [
        "The Veteran may choose not to set a goal. That is a complete outcome and needs no explanation.",
      ],
    },
    exampleGoal: draft.goal.example,
    barriers: draft.barriers.map(([heading, text]) => ({ heading, text })),
    wrapUp: {
      minutes: "3–4 min",
      say: [draft.wrap],
      coach: [
        "Summarize what mattered to the Veteran, the agreed goal or the choice not to set one, likely barriers, and next contact. Record only in the study-approved system.",
      ],
    },
    closingChecklist: [
      "Ask the Veteran to summarize the main idea in their own words.",
      "Confirm the goal or the decision not to set one.",
      "Discuss any practical barriers or needed adaptations.",
      "Confirm next contact and how to get appropriate support if concerns arise.",
    ],
    safety: [draft.safety, ...domain.safety],
    handout: buildHandout(draft.handout),
    media: emptyMedia,
  };
}
