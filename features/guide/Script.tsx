import styles from "./Guide.module.css";

/** Words the coach can read aloud or adapt. The first one is the main prompt. */
export function Say({ prompts }: { prompts: string[] }) {
  if (!prompts.length) return null;
  return (
    <div className={`${styles.line} ${styles.sayLine}`}>
      <div className={styles.speaker}>Say</div>
      <div>
        {prompts.map((prompt) => (
          <p key={prompt} className={styles.say}>
            {prompt}
          </p>
        ))}
      </div>
    </div>
  );
}

/** Any other line of the script. The label says who it is for. */
export function ScriptLine({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.line}>
      <div className={styles.speaker}>{label}</div>
      <div className={styles.coachText}>{children}</div>
    </div>
  );
}

export function CoachOnly({ notes }: { notes: string[] }) {
  if (!notes.length) return null;
  return (
    <ScriptLine label="Coach only">
      {notes.map((note) => (
        <p key={note}>{note}</p>
      ))}
    </ScriptLine>
  );
}
