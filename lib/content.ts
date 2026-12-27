import type {
  HandoutLayout,
  HandoutSection,
  ModuleContent,
  Note,
  PracticeKind,
  Stage,
} from "./types";

/**
 * Checks and tidies module content sent by the editor. Unknown fields are
 * dropped. Problems name the editor section so staff can find them.
 */
export type SectionId =
  | "overview"
  | "prepare"
  | "checkIn"
  | "monitoring"
  | "skill"
  | "practice"
  | "debrief"
  | "goal"
  | "wrapUp"
  | "safety"
  | "handout"
  | "plan"
  | "media";

export type ContentProblem = { section: SectionId; message: string };

export const sectionTitles: Record<SectionId, string> = {
  overview: "Overview",
  prepare: "Before the call",
  checkIn: "Check in and review",
  monitoring: "Monitoring patterns",
  skill: "Introduce the skills",
  practice: "Practice exercise",
  debrief: "Debrief",
  goal: "Next step and barriers",
  wrapUp: "Wrap up",
  safety: "Safety and role boundaries",
  handout: "Handout page 1",
  plan: "Handout page 2",
  media: "PDF, image and video",
};

const sectionIds = Object.keys(sectionTitles) as SectionId[];

const practiceKinds: PracticeKind[] = ["senses", "steps", "sort", "worksheet"];
const handoutLayouts: HandoutLayout[] = ["steps", "list", "blanks", "senses"];
const longestText = 2000;
const longestList = 14;

type Loose = Record<string, unknown>;

function asObject(value: unknown): Loose {
  return value && typeof value === "object" ? (value as Loose) : {};
}

function text(value: unknown) {
  return typeof value === "string" ? value.trim().slice(0, longestText) : "";
}

function textList(value: unknown) {
  if (!Array.isArray(value)) return [];
  return value.map(text).filter(Boolean).slice(0, longestList);
}

function noteList(value: unknown): Note[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      const note = asObject(item);
      return { heading: text(note.heading), text: text(note.text) };
    })
    .filter((note) => note.heading || note.text)
    .slice(0, longestList);
}

function stage(value: unknown): Stage {
  const input = asObject(value);
  return {
    minutes: text(input.minutes),
    say: textList(input.say),
    coach: textList(input.coach),
  };
}

function handoutSections(value: unknown): HandoutSection[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 4).map((item) => {
    const section = asObject(item);
    return {
      label: text(section.label),
      heading: text(section.heading),
      text: text(section.text),
      steps: textList(section.steps),
      tip: text(section.tip),
      layout:
        handoutLayouts.find((layout) => layout === section.layout) ?? "steps",
    };
  });
}

export function cleanContent(value: unknown): ModuleContent {
  const input = asObject(value);
  const practice = asObject(input.practice);
  const handout = asObject(input.handout);
  const media = asObject(input.media);
  return {
    title: text(input.title).slice(0, 120),
    summary: text(input.summary),
    purpose: text(input.purpose),
    minutes: text(input.minutes),
    objectives: textList(input.objectives),
    preparation: textList(input.preparation),
    approach: text(input.approach),
    checkIn: stage(input.checkIn),
    monitoring: stage(input.monitoring),
    skill: stage(input.skill),
    talkingPoints: noteList(input.talkingPoints),
    practice: {
      kind: practiceKinds.find((kind) => kind === practice.kind) ?? "worksheet",
      title: text(practice.title),
      intro: text(practice.intro),
      columns: textList(practice.columns),
      items: textList(practice.items),
      alternativeTitle: text(practice.alternativeTitle),
      alternative: text(practice.alternative),
    },
    debrief: stage(input.debrief),
    goal: stage(input.goal),
    exampleGoal: text(input.exampleGoal),
    barriers: noteList(input.barriers),
    wrapUp: stage(input.wrapUp),
    closingChecklist: textList(input.closingChecklist),
    safety: textList(input.safety),
    handout: {
      title: text(handout.title),
      openingHeading: text(handout.openingHeading),
      opening: text(handout.opening),
      sections: handoutSections(handout.sections),
      planTitle: text(handout.planTitle),
      planIntro: text(handout.planIntro),
      choicesHeading: text(handout.choicesHeading),
      choices: textList(handout.choices),
      questions: textList(handout.questions),
      reminder: text(handout.reminder),
    },
    media: {
      pdfId: text(media.pdfId),
      imageId: text(media.imageId),
      imageAlt: text(media.imageAlt).slice(0, 200),
      videoUrl: text(media.videoUrl).slice(0, 500),
      videoTitle: text(media.videoTitle).slice(0, 120),
    },
  };
}

/** Everything that must be fixed before a module can be published. */
export function findProblems(content: ModuleContent): ContentProblem[] {
  const problems: ContentProblem[] = [];
  function need(ok: unknown, section: SectionId, message: string) {
    if (!ok) problems.push({ section, message });
  }

  need(content.title, "overview", "Add a title.");
  need(content.summary, "overview", "Add a description for the manual list.");
  need(content.purpose, "overview", "Add the session purpose.");
  need(content.objectives.length, "overview", "Add at least one objective.");
  need(
    content.preparation.length,
    "prepare",
    "Add at least one preparation step.",
  );

  const stages = [
    ["checkIn", content.checkIn],
    ["monitoring", content.monitoring],
    ["skill", content.skill],
    ["debrief", content.debrief],
    ["goal", content.goal],
    ["wrapUp", content.wrapUp],
  ] as const;
  for (const [section, value] of stages) {
    need(value.say.length, section, "Add at least one prompt to say aloud.");
  }

  const { practice, handout, media } = content;
  need(practice.title, "practice", "Add a title for the exercise.");
  need(practice.items.length, "practice", "Add at least one exercise item.");
  need(
    practice.alternative,
    "practice",
    "Describe an alternative, so the exercise stays optional.",
  );
  if (practice.kind === "sort") {
    need(practice.columns.length >= 2, "practice", "Add at least two columns.");
  }
  if (practice.kind === "senses") {
    need(
      practice.columns.length === 3 && practice.items.length === 3,
      "practice",
      "The 3-2-1 layout needs exactly three senses and three examples.",
    );
  }

  need(content.safety.length, "safety", "Add the safety and role boundaries.");
  need(handout.title, "handout", "Add a handout title.");
  need(handout.opening, "handout", "Add an opening message.");
  need(handout.sections.length, "handout", "Add at least one section.");
  need(
    handout.sections.every((section) => section.heading),
    "handout",
    "Give every section a heading.",
  );
  need(handout.questions.length, "plan", "Add at least one question.");
  need(
    !media.imageId || media.imageAlt,
    "media",
    "Describe the image for people who cannot see it.",
  );
  need(
    !media.videoUrl || media.videoTitle,
    "media",
    "Give the training video a title.",
  );
  return problems;
}

/** The parts of the content that each editor section controls. */
function sectionParts(content: ModuleContent): Record<SectionId, unknown> {
  const { handout } = content;
  return {
    overview: [
      content.title,
      content.summary,
      content.purpose,
      content.minutes,
      content.objectives,
    ],
    prepare: [content.preparation, content.approach],
    checkIn: content.checkIn,
    monitoring: content.monitoring,
    skill: [content.skill, content.talkingPoints],
    practice: content.practice,
    debrief: content.debrief,
    goal: [content.goal, content.exampleGoal, content.barriers],
    wrapUp: [content.wrapUp, content.closingChecklist],
    safety: content.safety,
    handout: [
      handout.title,
      handout.openingHeading,
      handout.opening,
      handout.sections,
    ],
    plan: [
      handout.planTitle,
      handout.planIntro,
      handout.choicesHeading,
      handout.choices,
      handout.questions,
      handout.reminder,
    ],
    media: content.media,
  };
}

export function changedSections(before: ModuleContent, after: ModuleContent) {
  const first = sectionParts(before);
  const second = sectionParts(after);
  return sectionIds.filter(
    (id) => JSON.stringify(first[id]) !== JSON.stringify(second[id]),
  );
}
