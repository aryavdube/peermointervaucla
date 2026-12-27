import Link from "next/link";
import { formatDate } from "@/lib/dates";
import { modulePath, stageTitles } from "@/lib/labels";
import type { CaseloadEntry } from "@/lib/sessions";
import styles from "./Sessions.module.css";

type Props = { projectSlug: string; entry: CaseloadEntry | undefined };

/** The single most useful next action for this coach. */
export function ContinueCoaching({ projectSlug, entry }: Props) {
  if (!entry || (!entry.openDraft && !entry.next)) {
    return (
      <section className={styles.continue}>
        <div>
          <h2>Continue coaching</h2>
          <div className={styles.moduleTitle}>No sessions yet</div>
        </div>
        <p>
          Choose a study ID and a module under “Start a session” to begin your
          first call.
        </p>
      </section>
    );
  }

  const draft = entry.openDraft;
  if (draft) {
    const step = draft.step ?? 0;
    const href = modulePath(projectSlug, draft.domainSlug, draft.moduleNumber);
    return (
      <section className={styles.continue}>
        <div>
          <h2>Continue coaching</h2>
          <div className={styles.studyId}>{draft.studyId}</div>
        </div>
        <div>
          <div className={styles.moduleTitle}>{draft.moduleTitle}</div>
          <p>
            {draft.domainName}, module {draft.moduleNumber}. Draft from{" "}
            {formatDate(draft.date)}, saved at{" "}
            {step > 0
              ? `step ${step}, ${stageTitles[step - 1].toLowerCase()}`
              : "the preparation page"}
            .
          </p>
        </div>
        <Link
          className="button button-primary button-large"
          href={`${href}?session=${draft.id}`}
        >
          Resume session
        </Link>
      </section>
    );
  }

  const next = entry.next!;
  const href = modulePath(projectSlug, next.domain.slug, next.number);
  return (
    <section className={styles.continue}>
      <div>
        <h2>Continue coaching</h2>
        <div className={styles.studyId}>{entry.studyId}</div>
      </div>
      <div>
        <div className={styles.moduleTitle}>{next.title}</div>
        <p>
          {next.domain.name}, module {next.number}. Last session on{" "}
          {formatDate(entry.lastRecord.date)}.
        </p>
      </div>
      <Link
        className="button button-primary button-large"
        href={`${href}?study=${entry.studyId}`}
      >
        Prepare session
      </Link>
    </section>
  );
}
