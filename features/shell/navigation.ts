import { can, type ProjectAccess } from "@/lib/access";

export type NavigationLink = { href: string; label: string };

/** Each role sees only the places it works in. */
export function projectLinks(access: ProjectAccess): NavigationLink[] {
  const base = `/projects/${access.project.slug}`;
  const isCoach = can(access.role, "logSessions");
  const links = [
    { href: base, label: isCoach ? "Caseload" : "Overview" },
    { href: `${base}/manuals`, label: "Manuals" },
  ];
  if (isCoach) links.push({ href: `${base}/sessions`, label: "Session log" });
  if (can(access.role, "viewReports")) {
    links.push({ href: `${base}/reports`, label: "Report" });
  }
  if (can(access.role, "editContent")) {
    links.push(
      { href: `${base}/admin/modules`, label: "Content" },
      { href: `${base}/admin/media`, label: "Media" },
    );
  }
  if (can(access.role, "manageProject")) {
    links.push({ href: `${base}/admin/members`, label: "Members" });
  }
  return links;
}
