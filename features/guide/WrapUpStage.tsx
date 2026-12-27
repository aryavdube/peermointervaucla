"use client";

import { ActionForm, SubmitButton } from "@/components/ActionForm";
import { saveSessionAction } from "@/features/sessions/actions";
import type { ModuleContent, SessionRecord } from "@/lib/types";
import styles from "./Guide.module.css";
import { describeChoice, type PracticeChoice } from "./Practice";
import { CoachOnly, Say, ScriptLine } from "./Script";
import type { GoalNotes } from "./Stages";

export type RecordOptions = {
  projectSlug: string;
  moduleId: number;
  coachName: string;
  studyIds: string[];
  suggestedStudyId: string;
  today: string;
  /** The open draft, when the session was started from the guide. */
  record: SessionRecord | null;
};

type Props = {
  content: ModuleContent;
  choice: PracticeChoice;
  notes: GoalNotes;
  /** Missing in previews and for roles that cannot record sessions. */
  recording?: RecordOptions;
  onSave?: () => void;
};

export function WrapUpStage({
  content,
  choice,
  notes,
  recording,
  onSave,
}: Props) {
  return (
    <>
      <Say prompts={content.wrapUp.say} />
      <CoachOnly notes={content.wrapUp.coach} />
      <ScriptLine label="Before you hang up">
        {content.closingChecklist.map((item) => (
          <label key={item} className="checkbox">
            <input type="checkbox" />
            {item}
          </label>
        ))}
      </ScriptLine>
      <ScriptLine label="Session summary">
        <dl className={styles.summary}>
          <dt>Practice</dt>
          <dd>{describeChoice(choice, content.practice)}</dd>
          <dt>Next step</dt>
          <dd>{notes.goal || "None set"}</dd>
          <dt>Barrier and backup</dt>
          <dd>{notes.barrier || "Not discussed"}</dd>
          <dt>Confidence</dt>
          <dd>
            {notes.confidence ? `${notes.confidence} of 10` : "Not discussed"}
          </dd>
        </dl>
        <p className="small muted">
          This summary is only for reading back to the Veteran. It is not saved.
          Document the session in the study-approved system.
        </p>
      </ScriptLine>
      <ScriptLine label="Record">
        {recording ? (
          <RecordForm {...recording} onSave={onSave} />
        ) : (
          <p>Only coaches on this project can record a session.</p>
        )}
      </ScriptLine>
    </>
  );
}

function RecordForm({
  projectSlug,
  moduleId,
  coachName,
  studyIds,
  suggestedStudyId,
  today,
  record,
  onSave,
}: RecordOptions & { onSave?: () => void }) {
  return (
    <div id="record" className={styles.recordBox} onSubmit={onSave}>
      <ActionForm
        action={saveSessionAction.bind(null, projectSlug, record?.id ?? null)}
        className="stack"
      >
        <h3>Record this session</h3>
        <p className="small">
          Saved: study ID, module, date, status and your name, {coachName}.
          Nothing else.
        </p>
        <input type="hidden" name="moduleId" value={moduleId} />
        <div className="form-row">
          {record ? (
            <div className="field">
              <span>Study ID</span>
              <strong>{record.studyId}</strong>
              <input type="hidden" name="studyId" value={record.studyId} />
            </div>
          ) : (
            <label className="field">
              <span>Study ID</span>
              <select
                className="input"
                name="studyId"
                required
                defaultValue={suggestedStudyId}
              >
                <option value="" disabled>
                  Choose a study ID
                </option>
                {studyIds.map((id) => (
                  <option key={id}>{id}</option>
                ))}
              </select>
            </label>
          )}
          <label className="field">
            <span>Session date</span>
            <input
              className="input"
              type="date"
              name="date"
              required
              max={today}
              defaultValue={record?.date ?? today}
            />
          </label>
        </div>
        <div className="row">
          <SubmitButton
            name="status"
            value="completed"
            className="button button-primary button-large"
          >
            Complete session
          </SubmitButton>
          <SubmitButton name="status" value="draft" className="button">
            Keep as draft
          </SubmitButton>
          <SubmitButton name="status" value="not_completed" className="button">
            Mark not completed
          </SubmitButton>
        </div>
      </ActionForm>
    </div>
  );
}
