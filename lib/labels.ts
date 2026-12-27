import type { ModuleKind, Role, SessionStatus } from "./types";

export const roleLabels: Record<Role, string> = {
  coach: "Coach",
  editor: "Content editor",
  investigator: "Investigator",
  admin: "Site administrator",
};

export const statusLabels: Record<SessionStatus, string> = {
  draft: "Draft",
  completed: "Completed",
  not_completed: "Not completed",
};

export const sessionStatuses = Object.keys(statusLabels) as SessionStatus[];

export const kindLabels: Record<ModuleKind, string> = {
  session: "",
  review: "Review session",
  plan: "Final plan",
};

/** The six conversation stages, in the order used by the Module 4 coach guide. */
export const stageTitles = [
  "Check in and review",
  "Explore monitoring patterns",
  "Introduce the skills",
  "Debrief the practice",
  "Agree on a small next step",
  "Wrap up and document",
] as const;

export const stageCount = stageTitles.length;

export function moduleCode(number: number) {
  return String(number).padStart(2, "0");
}

export function modulePath(
  projectSlug: string,
  domainSlug: string,
  number: number,
) {
  return `/projects/${projectSlug}/manuals/${domainSlug}/${moduleCode(number)}`;
}

export function editorPath(
  projectSlug: string,
  domainSlug: string,
  number: number,
) {
  return `/projects/${projectSlug}/admin/modules/${domainSlug}/${moduleCode(number)}`;
}
