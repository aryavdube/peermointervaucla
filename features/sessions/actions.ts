"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  discardDraft,
  logSession,
  saveStep,
  startSession,
  updateDraft,
} from "@/lib/sessions";
import {
  actionAccess,
  errorMessage,
  saving,
  type FormState,
} from "@/lib/request";

function readSession(data: FormData) {
  return {
    studyId: String(data.get("studyId") ?? ""),
    moduleId: Number(data.get("moduleId")),
    date: String(data.get("date") ?? ""),
  };
}

function refresh(projectSlug: string) {
  revalidatePath(`/projects/${projectSlug}`, "layout");
}

/** Creates the draft record and reloads the guide with the session attached. */
export async function startSessionAction(
  projectSlug: string,
  modulePath: string,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  return saving(async () => {
    let recordId: number;
    try {
      const access = await actionAccess(projectSlug);
      recordId = startSession(access, readSession(data));
    } catch (error) {
      return { error: errorMessage(error) };
    }
    refresh(projectSlug);
    redirect(`${modulePath}?session=${recordId}`);
  });
}

export async function saveStepAction(
  projectSlug: string,
  recordId: number,
  step: number,
): Promise<FormState> {
  return saving(async () => {
    try {
      saveStep(await actionAccess(projectSlug), recordId, step);
      return { message: "Saved" };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}

/**
 * Saves the activity record from the guide, the log form or the draft form.
 * Without a record ID a new record is created.
 */
export async function saveSessionAction(
  projectSlug: string,
  recordId: number | null,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  return saving(async () => {
    let savedId: number;
    try {
      const access = await actionAccess(projectSlug);
      const input = {
        ...readSession(data),
        status: String(data.get("status") ?? ""),
      };
      if (recordId === null) {
        savedId = logSession(access, input);
      } else {
        updateDraft(access, recordId, input);
        savedId = recordId;
      }
    } catch (error) {
      return { error: errorMessage(error) };
    }
    refresh(projectSlug);
    redirect(`/projects/${projectSlug}/sessions?saved=${savedId}`);
  });
}

export async function discardDraftAction(
  projectSlug: string,
  recordId: number,
): Promise<FormState> {
  return saving(async () => {
    try {
      discardDraft(await actionAccess(projectSlug), recordId);
      refresh(projectSlug);
      return { message: "Draft deleted" };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}
