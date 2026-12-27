import Link from "next/link";
import { StatusMark } from "@/components/Status";
import { formatDate } from "@/lib/dates";
import { modulePath } from "@/lib/labels";
import type { SessionRecord } from "@/lib/types";

type Props = {
  projectSlug: string;
  records: SessionRecord[];
  showCoach?: boolean;
  /** Row to highlight, for example the one that was just saved. */
  selectedId?: number;
  actions?: (record: SessionRecord) => React.ReactNode;
};

/** One table for the coach's log, recent activity and the investigator report. */
export function RecordTable({
  projectSlug,
  records,
  showCoach,
  selectedId,
  actions,
}: Props) {
  return (
    <table className="table table-stack">
      <thead>
        <tr>
          <th>Date</th>
          <th>Study ID</th>
          <th>Module</th>
          {showCoach && <th>Coach</th>}
          <th>Status</th>
          {actions && (
            <th>
              <span className="visually-hidden">Actions</span>
            </th>
          )}
        </tr>
      </thead>
      <tbody>
        {records.map((record) => (
          <tr
            key={record.id}
            className={record.id === selectedId ? "selected" : undefined}
          >
            <td data-label="Date" className="nowrap">
              {formatDate(record.date)}
            </td>
            <td data-label="Study ID" className="nowrap">
              {record.studyId}
            </td>
            <td data-label="Module">
              <span>
                <Link
                  href={modulePath(
                    projectSlug,
                    record.domainSlug,
                    record.moduleNumber,
                  )}
                >
                  {record.moduleTitle}
                </Link>
                <span className="small muted" style={{ display: "block" }}>
                  {record.domainName}, module {record.moduleNumber}
                </span>
              </span>
            </td>
            {showCoach && (
              <td data-label="Coach" className="nowrap">
                {record.coachName}
              </td>
            )}
            <td data-label="Status">
              <StatusMark status={record.status} />
            </td>
            {actions && <td className="actions">{actions(record)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
