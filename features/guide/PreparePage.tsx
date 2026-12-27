"use client";

import Link from "next/link";
import { ActionForm, SubmitButton } from "@/components/ActionForm";
import { startSessionAction } from "@/features/sessions/actions";
import { formatDate } from "@/lib/dates";
import { modulePath } from "@/lib/labels";
import type { ModuleContent, ModuleDetail, SessionRecord } from "@/lib/types";
import styles from "./Guide.module.css";
import type { RecordOptions } from "./WrapUpStage";

type Neighbor = { number: number; title: string } | null;

export type PrepareProps = {
  projectSlug: string;
  module: ModuleDetail;
  recording?: RecordOptions;
  /** This coach's other open drafts for the module. */
  openDrafts: SessionRecord[];
  previous: Neighbor;
  next: Neighbor;
  onRead: () => void;
};

/** Everything a coach needs before dialing, and the form that opens a session. */
export function PreparePage({
  projectSlug,
  module,
  recording,
  openDrafts,
  previous,
  next,
  onRead,
}: PrepareProps) {
  const { content, domain, number } = module;
  return (
    <div className={styles.prepare}>
      <PrepareContent content={content} />
      <div>
        <StartPanel
          projectSlug={projectSlug}
          path={modulePath(projectSlug, domain.slug, number)}
          recording={recording}
          openDrafts={openDrafts}
          onRead={onRead}
        />
        <nav className={styles.moduleNav} aria-label="Other modules">
          {previous && (
            <Link href={modulePath(projectSlug, domain.slug, previous.number)}>
              Module {previous.number}, {previous.title}
            </Link>
          )}
          {next && (
            <Link href={modulePath(projectSlug, domain.slug, next.number)}>
              Module {next.number}, {next.title}
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}

/** Shared with the editor preview. */
export function PrepareContent({ content }: { content: ModuleContent }) {
  return (
    <section className={styles.prepareText}>
      <p className={styles.purpose}>{content.purpose}</p>
      <section>
        <h2>Learning objectives</h2>
        <ul className={styles.objectives}>
          {content.objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Prepare before the call</h2>
        {content.preparation.map((item) => (
          <label key={item} className="checkbox">
            <input type="checkbox" />
            {item}
          </label>
        ))}
      </section>
      <section>
        <h2>Peer coaching approach</h2>
        <p style={{ maxWidth: "68ch" }}>{content.approach}</p>
      </section>
    </section>
  );
}

function StartPanel({
  projectSlug,
  path,
  recording,
  openDrafts,
  onRead,
}: {
  projectSlug: string;
  path: string;
  recording?: RecordOptions;
  openDrafts: SessionRecord[];
  onRead: () => void;
}) {
  if (!recording) {
    return (
      <div className={`${styles.panel} stack`}>
        <h2>Read the guide</h2>
        <p>
          You can read all six steps and the handout. Only coaches can start and
          record a session.
        </p>
        <button
          type="button"
          className="button button-primary"
          onClick={onRead}
        >
          Go to step 1
        </button>
      </div>
    );
  }

  if (recording.record) {
    return (
      <div className={`${styles.panel} stack`}>
        <h2>Session open with {recording.record.studyId}</h2>
        <p>
          Dated {formatDate(recording.record.date)}. Your place is saved each
          time you change steps.
        </p>
        <button
          type="button"
          className="button button-primary"
          onClick={onRead}
        >
          Go to step 1
        </button>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <h2>Start a session</h2>
      <ActionForm
        action={startSessionAction.bind(null, projectSlug, path)}
        className="stack"
      >
        <input type="hidden" name="moduleId" value={recording.moduleId} />
        <label className="field">
          <span>Study ID</span>
          <select
            className="input"
            name="studyId"
            required
            defaultValue={recording.suggestedStudyId}
          >
            <option value="" disabled>
              Choose a study ID
            </option>
            {recording.studyIds.map((id) => (
              <option key={id}>{id}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Session date</span>
          <input
            className="input"
            type="date"
            name="date"
            required
            max={recording.today}
            defaultValue={recording.today}
          />
        </label>
        <div className="row">
          <SubmitButton pendingLabel="Starting…">Start session</SubmitButton>
          <button type="button" className="text-button" onClick={onRead}>
            Read without starting
          </button>
        </div>
        <p className="small muted">
          Starting saves a draft in your session log, so you can stop and come
          back.
        </p>
      </ActionForm>
      {openDrafts.length > 0 && (
        <ul className={styles.openDrafts}>
          {openDrafts.map((draft) => (
            <li key={draft.id}>
              <span>
                {draft.studyId}, draft from {formatDate(draft.date, false)}
              </span>
              <Link href={`${path}?session=${draft.id}`}>Resume</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
