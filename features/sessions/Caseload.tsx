import Link from "next/link";
import { SessionLine, SessionLineLegend } from "@/components/SessionLine";
import { addDays, formatDate } from "@/lib/dates";
import { modulePath } from "@/lib/labels";
import type { CaseloadEntry } from "@/lib/sessions";
import type { ModuleSummary } from "@/lib/types";
import styles from "./Sessions.module.css";

type Props = {
  projectSlug: string;
  entries: CaseloadEntry[];
  modules: ModuleSummary[];
};

const daysBetweenCalls = 14;

export function Caseload({ projectSlug, entries, modules }: Props) {
  if (!entries.length) {
    return (
      <div className="empty">
        <strong>Your caseload is empty</strong>
        Study IDs appear here after you save a first session with them.
      </div>
    );
  }
  return (
    <>
      <table className={`table table-stack ${styles.caseload}`}>
        <thead>
          <tr>
            <th>Study ID</th>
            <th>Progress through the manual</th>
            <th>Next session</th>
            <th>
              <span className="visually-hidden">Action</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <CaseloadRow
              key={`${entry.studyId}/${entry.domainSlug}`}
              projectSlug={projectSlug}
              entry={entry}
              modules={modules.filter(
                (item) => item.domain.slug === entry.domainSlug,
              )}
            />
          ))}
        </tbody>
      </table>
      <div className={styles.legendRow}>
        <SessionLineLegend />
      </div>
    </>
  );
}

function CaseloadRow({
  projectSlug,
  entry,
  modules,
}: {
  projectSlug: string;
  entry: CaseloadEntry;
  modules: ModuleSummary[];
}) {
  const { openDraft: draft, next } = entry;
  const completed = Object.values(entry.progress).filter(
    (status) => status === "completed",
  ).length;

  return (
    <tr>
      <td className="table-title nowrap">{entry.studyId}</td>
      <td>
        <div className={styles.manualName}>
          <span>{entry.domainName}</span>
          <span className="small muted">
            {completed} of {modules.length} completed
          </span>
        </div>
        <SessionLine
          modules={modules}
          progress={entry.progress}
          next={draft?.moduleNumber ?? next?.number}
          label={`${completed} of ${modules.length} sessions completed`}
        />
      </td>
      <td>
        {next ? (
          <>
            {next.number}. {next.title}
          </>
        ) : (
          "Manual finished"
        )}
        <div className="small muted">
          {draft
            ? `Draft from ${formatDate(draft.date, false)}`
            : `Last call ${formatDate(entry.lastRecord.date, false)}, next around ${formatDate(addDays(entry.lastRecord.date, daysBetweenCalls), false)}`}
        </div>
      </td>
      <td className="actions">
        {draft && (
          <Link
            href={`${modulePath(projectSlug, draft.domainSlug, draft.moduleNumber)}?session=${draft.id}`}
          >
            Resume
            <span className="visually-hidden"> {entry.studyId}</span>
          </Link>
        )}
        {!draft && next && (
          <Link
            href={`${modulePath(projectSlug, next.domain.slug, next.number)}?study=${entry.studyId}`}
          >
            Prepare
            <span className="visually-hidden"> {entry.studyId}</span>
          </Link>
        )}
      </td>
    </tr>
  );
}
