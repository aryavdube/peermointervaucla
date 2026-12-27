import type { ModuleContent } from "@/lib/types";
import styles from "./Guide.module.css";

/** Stays in place while the coach moves between steps, so open notes stay open. */
export function SupportingMaterial({ content }: { content: ModuleContent }) {
  const { media } = content;
  return (
    <aside className={styles.aside} aria-label="Supporting material">
      <details open>
        <summary>Safety and role boundaries</summary>
        <div>
          {content.safety.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </details>
      <details>
        <summary>Common barriers</summary>
        <div>
          {content.barriers.map((barrier) => (
            <p key={barrier.heading}>
              <strong>{barrier.heading}.</strong> {barrier.text}
            </p>
          ))}
        </div>
      </details>
      <details>
        <summary>Learning objectives</summary>
        <div>
          <ul>
            {content.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </div>
      </details>
      <details>
        <summary>Coaching approach</summary>
        <div>
          <p>{content.approach}</p>
        </div>
      </details>
      {media.videoUrl && (
        <details>
          <summary>Training video</summary>
          <div>
            <TrainingVideo url={media.videoUrl} title={media.videoTitle} />
          </div>
        </details>
      )}
    </aside>
  );
}

export function TrainingVideo({ url, title }: { url: string; title: string }) {
  if (!url.startsWith("/")) {
    return (
      <p>
        <a href={url} target="_blank" rel="noreferrer">
          {title}
        </a>
        <span className="small muted" style={{ display: "block" }}>
          Opens on {new URL(url).hostname}
        </span>
      </p>
    );
  }
  return (
    <>
      <video controls muted preload="metadata" src={url} aria-label={title} />
      <p className="small">{title}. Silent, with on-screen text.</p>
    </>
  );
}
