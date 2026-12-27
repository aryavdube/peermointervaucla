"use client";

import { ActionForm, SubmitButton } from "@/components/ActionForm";
import { createProjectAction } from "./actions";

export function CreateProjectForm() {
  return (
    <ActionForm action={createProjectAction} className="form-row">
      <label className="field" style={{ flex: "1 1 220px" }}>
        <span>Project name</span>
        <input className="input" name="name" required maxLength={60} />
      </label>
      <label className="field" style={{ flex: "3 1 340px" }}>
        <span>Short description</span>
        <input className="input" name="description" required maxLength={240} />
      </label>
      <SubmitButton pendingLabel="Creating…">Create project</SubmitButton>
    </ActionForm>
  );
}
