import { can, findAccess, type Capability } from "./access";
import type { User } from "./types";

export const primaryProject = "mobile-monitoring";

/** What a role needs in order to open a page. The page itself makes the final check. */
function capabilityForPath(path: string): Capability {
  const section = path.split("?")[0].split("/").slice(3).join("/");
  if (section.startsWith("sessions")) return "logSessions";
  if (section.startsWith("reports")) return "viewReports";
  if (section.startsWith("admin/members")) return "manageProject";
  if (section.startsWith("admin")) return "editContent";
  return "view";
}

/** Only paths inside this app are accepted, so a link cannot send staff elsewhere. */
export function safeNextPath(value: unknown) {
  const isLocal =
    typeof value === "string" &&
    /^\/(projects|demo)([/?]|$)/.test(value) &&
    !value.includes("\\");
  return isLocal ? value : `/projects/${primaryProject}`;
}

/** Keeps the page when the new account may open it, otherwise uses the project home. */
export function bestPathFor(user: User, path: string) {
  const projectSlug = path.split(/[/?]/)[2];
  if (!path.startsWith("/projects/") || !projectSlug) return path;
  const access = findAccess(user, projectSlug);
  if (!access) return "/projects";
  // A draft belongs to one coach, so do not carry its link to another account.
  const withoutDraft = path
    .replace(/([?&])session=\d+&?/, "$1")
    .replace(/[?&]$/, "");
  return can(access.role, capabilityForPath(path))
    ? withoutDraft
    : `/projects/${projectSlug}`;
}
