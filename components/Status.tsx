import { statusLabels } from "@/lib/labels";
import type { SessionStatus } from "@/lib/types";
import styles from "./Status.module.css";

export function StatusMark({ status }: { status: SessionStatus }) {
  return (
    <span className={styles.status}>
      <i className={`${styles.mark} ${styles[status]}`} aria-hidden="true" />
      {statusLabels[status]}
    </span>
  );
}

export function PublicationMark({ published }: { published: boolean }) {
  return (
    <span className={styles.status}>
      <i
        className={`${styles.mark} ${published ? styles.published : ""}`}
        aria-hidden="true"
      />
      {published ? "Published" : "Draft for review"}
    </span>
  );
}
