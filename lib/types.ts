export type Role = "coach" | "editor" | "investigator" | "admin";
export type SessionStatus = "draft" | "completed" | "not_completed";
export type ModuleKind = "session" | "review" | "plan";
export type PracticeKind = "senses" | "steps" | "sort" | "worksheet";

export type Note = { heading: string; text: string };

/** One conversation stage. "say" is read aloud, "coach" is never shown to a Veteran. */
export type Stage = { minutes: string; say: string[]; coach: string[] };

export type Practice = {
  kind: PracticeKind;
  title: string;
  intro: string;
  /** Column names. Used only by the "sort" and "senses" layouts. */
  columns: string[];
  /** Steps, cards to sort, worksheet prompts or sense examples, depending on kind. */
  items: string[];
  alternativeTitle: string;
  alternative: string;
};

/** Numbered steps, a plain list, prompts with space to write, or the 3-2-1 panels. */
export type HandoutLayout = "steps" | "list" | "blanks" | "senses";

export type HandoutSection = {
  label: string;
  heading: string;
  text: string;
  steps: string[];
  tip: string;
  layout: HandoutLayout;
};

export type Handout = {
  title: string;
  openingHeading: string;
  opening: string;
  sections: HandoutSection[];
  planTitle: string;
  planIntro: string;
  choicesHeading: string;
  choices: string[];
  questions: string[];
  reminder: string;
};

export type ModuleMedia = {
  pdfId: string;
  imageId: string;
  imageAlt: string;
  videoUrl: string;
  videoTitle: string;
};

export type ModuleContent = {
  title: string;
  summary: string;
  purpose: string;
  minutes: string;
  objectives: string[];
  preparation: string[];
  approach: string;
  checkIn: Stage;
  monitoring: Stage;
  skill: Stage;
  talkingPoints: Note[];
  practice: Practice;
  debrief: Stage;
  goal: Stage;
  exampleGoal: string;
  barriers: Note[];
  wrapUp: Stage;
  closingChecklist: string[];
  safety: string[];
  handout: Handout;
  media: ModuleMedia;
};

export type User = { id: number; name: string; isAdmin: boolean };

export type Project = {
  id: number;
  slug: string;
  name: string;
  description: string;
};

export type Domain = {
  id: number;
  slug: string;
  name: string;
  summary: string;
  position: number;
};

export type ModuleSummary = {
  id: number;
  number: number;
  kind: ModuleKind;
  title: string;
  summary: string;
  published: boolean;
  hasUnpublishedEdits: boolean;
  isLive: boolean;
  liveVersion: number | null;
  lastEditedAt: string | null;
  lastEditedBy: string | null;
  handoutSource: "generated" | "uploaded";
  domain: Domain;
};

export type ModuleDetail = ModuleSummary & {
  content: ModuleContent;
  provenance: "source" | "drafted";
};

export type Revision = {
  id: number;
  version: number;
  state: "draft" | "published" | "original";
  editor: string | null;
  createdAt: string;
};

export type SessionRecord = {
  id: number;
  studyId: string;
  moduleId: number;
  moduleNumber: number;
  moduleTitle: string;
  domainSlug: string;
  domainName: string;
  coachId: number;
  coachName: string;
  date: string;
  status: SessionStatus;
  /** Saved position in the guide. Present only on the owner's open drafts. */
  step: number | null;
};

export type MediaItem = {
  id: string;
  kind: "pdf" | "image";
  name: string;
  size: number;
  moduleId: number;
  moduleTitle: string;
  moduleNumber: number;
  domainSlug: string;
  domainName: string;
  uploadedBy: string;
  uploadedAt: string;
  usedInLive: boolean;
  usedInDraft: boolean;
};
