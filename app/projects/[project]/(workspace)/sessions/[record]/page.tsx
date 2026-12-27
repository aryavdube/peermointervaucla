import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { toOptions } from "@/features/sessions/options";
import { RecordDetails } from "@/features/sessions/RecordDetails";
import { SessionForm } from "@/features/sessions/SessionForm";
import { today } from "@/lib/dates";
import { modulePath } from "@/lib/labels";
import { listModules } from "@/lib/modules";
import { listStudyIds } from "@/lib/projects";
import { requireAccess } from "@/lib/request";
import { findOwnRecord } from "@/lib/sessions";

export const metadata: Metadata = { title: "Session record" };

export default async function SessionRecordPage({
  params,
}: {
  params: Promise<{ project: string; record: string }>;
}) {
  const { project: projectSlug, record: recordId } = await params;
  const access = await requireAccess(projectSlug, "logSessions");
  const record = findOwnRecord(access, Number(recordId));
  if (!record) notFound();
  const { project, user } = access;
  const isDraft = record.status === "draft";

  return (
    <div style={{ maxWidth: 640 }}>
      <p style={{ marginBottom: 12 }}>
        <Link href={`/projects/${project.slug}/sessions`}>Session log</Link>
      </p>
      <div className="page-head">
        <div>
          <h1>
            {record.studyId}, {record.moduleTitle}
          </h1>
          <p>
            {isDraft
              ? "This draft is open. Correct the details here, or go back to the guide."
              : "This session is closed and can no longer be changed."}
          </p>
        </div>
      </div>
      {isDraft ? (
        <>
          <p style={{ marginBottom: 20 }}>
            <Link
              className="button"
              href={`${modulePath(project.slug, record.domainSlug, record.moduleNumber)}?session=${record.id}`}
            >
              Resume in the guide
            </Link>
          </p>
          <SessionForm
            projectSlug={project.slug}
            projectName={project.name}
            coachName={user.name}
            today={today()}
            studyIds={listStudyIds(access)}
            options={toOptions(listModules(access))}
            record={record}
          />
        </>
      ) : (
        <RecordDetails record={record} />
      )}
    </div>
  );
}
