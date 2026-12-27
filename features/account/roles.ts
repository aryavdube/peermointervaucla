import type { Role } from "@/lib/types";

export const roleSummaries: Record<Role, string> = {
  coach: "Runs sessions with the manual and keeps their own session log.",
  editor: "Edits and publishes manual content and handouts.",
  investigator: "Reads the manuals and reviews coaching activity.",
  admin: "Manages projects, members, content and reports.",
};
