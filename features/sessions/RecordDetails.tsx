import { StatusMark } from "@/components/Status";
import { formatDate } from "@/lib/dates";
import type { SessionRecord } from "@/lib/types";
import styles from "./Sessions.module.css";

/** Every field the site stores about one session. */
export function RecordDetails({ record }: { record: SessionRecord }) {
  return (
    <dl className={styles.record}>
      <dt>Record</dt>
      <dd>{record.id}</dd>
      <dt>Study ID</dt>
      <dd>{record.studyId}</dd>
      <dt>Session date</dt>
      <dd>{formatDate(record.date)}</dd>
      <dt>Manual</dt>
      <dd>{record.domainName}</dd>
      <dt>Module</dt>
      <dd>
        {record.moduleNumber}. {record.moduleTitle}
      </dd>
      <dt>Coach</dt>
      <dd>{record.coachName}</dd>
      <dt>Status</dt>
      <dd>
        <StatusMark status={record.status} />
      </dd>
    </dl>
  );
}
