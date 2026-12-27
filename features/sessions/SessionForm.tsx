"use client";

import { useState } from "react";
import { ActionForm, SubmitButton } from "@/components/ActionForm";
import { useLeaveGuard } from "@/components/useLeaveGuard";
import { sessionStatuses, statusLabels } from "@/lib/labels";
import type { SessionRecord } from "@/lib/types";
import { saveSessionAction } from "./actions";
import { ModulePicker } from "./ModulePicker";
import type { ModuleOption } from "./options";

type Props = {
  projectSlug: string;
  projectName: string;
  coachName: string;
  today: string;
  studyIds: string[];
  options: ModuleOption[];
  /** The draft being edited. Leave out to log a new session. */
  record?: SessionRecord;
};

export function SessionForm({
  projectSlug,
  projectName,
  coachName,
  today,
  studyIds,
  options,
  record,
}: Props) {
  const [changed, setChanged] = useState(false);
  const leaveDialog = useLeaveGuard(
    changed,
    "The details on this form have not been saved.",
  );

  return (
    <div onChange={() => setChanged(true)} onSubmit={() => setChanged(false)}>
      {leaveDialog}
      <ActionForm
        action={saveSessionAction.bind(null, projectSlug, record?.id ?? null)}
        className="stack"
      >
        <p>
          <strong>{coachName}</strong> in {projectName}. The coach is taken from
          your sign-in.
        </p>
        <div className="form-row">
          <label className="field">
            <span>Study ID</span>
            <select
              className="input"
              name="studyId"
              required
              defaultValue={record?.studyId ?? ""}
            >
              <option value="" disabled>
                Choose a study ID
              </option>
              {studyIds.map((id) => (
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
              max={today}
              defaultValue={record?.date ?? today}
            />
          </label>
        </div>
        <ModulePicker options={options} initialId={record?.moduleId} />
        <fieldset>
          <legend className="field-label">Status</legend>
          <div className="row">
            {sessionStatuses.map((status) => (
              <label key={status} className="checkbox">
                <input
                  type="radio"
                  name="status"
                  value={status}
                  required
                  defaultChecked={status === (record?.status ?? "completed")}
                />
                {statusLabels[status]}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="small muted">
          These are the only details this site keeps about a session. Record
          everything else in the study-approved system.
        </p>
        <div>
          <SubmitButton>
            {record ? "Save changes" : "Save session"}
          </SubmitButton>
        </div>
      </ActionForm>
    </div>
  );
}
