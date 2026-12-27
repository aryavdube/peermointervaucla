import type { Metadata } from "next";
import Link from "next/link";
import { toOptions } from "@/features/sessions/options";
import { SessionForm } from "@/features/sessions/SessionForm";
import { today } from "@/lib/dates";
import { listModules } from "@/lib/modules";
import { listStudyIds } from "@/lib/projects";
import { requireAccess } from "@/lib/request";

export const metadata: Metadata = { title: "Log a past session" };

export default async function NewSessionPage({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const access = await requireAccess((await params).project, "logSessions");
  const { project, user } = access;
  const modules = listModules(access);
  const studyIds = listStudyIds(access);

  return (
    <div style={{ maxWidth: 640 }}>
      <div className="page-head">
        <div>
          <h1>Log a past session</h1>
          <p>
            Use this when you did not have the guide open during the call. To
            work through a module now,{" "}
            <Link href={`/projects/${project.slug}`}>
              start from your caseload
            </Link>
            .
          </p>
        </div>
      </div>
      {modules.length && studyIds.length ? (
        <SessionForm
          projectSlug={project.slug}
          projectName={project.name}
          coachName={user.name}
          today={today()}
          studyIds={studyIds}
          options={toOptions(modules)}
        />
      ) : (
        <div className="empty">
          <strong>This project is not ready for sessions</strong>A site
          administrator needs to add study IDs, and an editor needs to publish a
          module.
        </div>
      )}
    </div>
  );
}
