import type { ModuleKind, SessionStatus } from "@/lib/types";
import styles from "./SessionLine.module.css";

type Props = {
  modules: { number: number; kind: ModuleKind }[];
  progress: Record<number, SessionStatus>;
  next?: number;
  /** Read out in place of the individual marks. */
  label: string;
};

/** Taller marks are the review sessions and the final plan. */
export function SessionLine({ modules, progress, next, label }: Props) {
  return (
    <div className={styles.line} role="img" aria-label={label}>
      {modules.map((item) => {
        const status = progress[item.number];
        const classes = [
          styles.mark,
          item.kind !== "session" && styles.tall,
          status && styles[status],
          item.number === next && styles.next,
        ];
        return (
          <span
            key={item.number}
            className={classes.filter(Boolean).join(" ")}
          />
        );
      })}
    </div>
  );
}

export function SessionLineLegend() {
  const entries: [string, string][] = [
    [styles.completed, "Completed"],
    [styles.draft, "Draft open"],
    [styles.not_completed, "Not completed"],
    ["", "Not started"],
    [styles.tall, "Review or final plan"],
  ];
  return (
    <div className={styles.legend}>
      {entries.map(([className, label]) => (
        <span key={label}>
          <i className={`${styles.mark} ${className}`} aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  );
}
