import Link from "next/link";
import { SessionLine } from "@/components/SessionLine";
import { StatusMark } from "@/components/Status";
import { RecordDetails } from "@/features/sessions/RecordDetails";
import { formatDate } from "@/lib/dates";
import { progressByModule } from "@/lib/sessions";
import type { ModuleSummary, SessionRecord } from "@/lib/types";
import styles from "./Report.module.css";

type Props = {
  record: SessionRecord;
  allRecords: SessionRecord[];
  modules: ModuleSummary[];
  closePath: string;
};

/** One record, with the rest of that participant's sessions for context. */
export function RecordPanel({ record, allRecords, modules, closePath }: Props) {
  const history = allRecords.filter(
    (item) =>
      item.studyId === record.studyId && item.domainSlug === record.domainSlug,
  );
  const inDomain = modules.filter(
    (item) => item.domain.slug === record.domainSlug,
  );
  const completed = Object.values(progressByModule(history)).filter(
    (status) => status === "completed",
  ).length;

  return (
    <aside id="record" className={styles.details} aria-label="Session details">
      <div className={styles.detailsHead}>
        <h2>Session details</h2>
        <Link href={closePath} scroll={false}>
          Close
        </Link>
      </div>
      <RecordDetails record={record} />
      <h3>
        {record.studyId} in {record.domainName}
      </h3>
      <SessionLine
        modules={inDomain}
        progress={progressByModule(history)}
        next={record.moduleNumber}
        label={`${completed} of ${inDomain.length} modules completed`}
      />
      <p className="small muted" style={{ margin: "8px 0 10px" }}>
        {completed} of {inDomain.length} modules completed. The outlined mark is
        this session.
      </p>
      <ul className={styles.visits}>
        {history.map((item) => (
          <li key={item.id}>
            <span>
              {formatDate(item.date, false)}, module {item.moduleNumber}
            </span>
            <StatusMark status={item.status} />
          </li>
        ))}
      </ul>
    </aside>
  );
}
