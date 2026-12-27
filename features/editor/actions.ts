"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { editorPath } from "@/lib/labels";
import { deleteMedia } from "@/lib/media";
import {
  createModule,
  discardEdits,
  publishModule,
  readRevision,
  returnToReview,
  saveDraft,
} from "@/lib/modules";
import { createDomain } from "@/lib/projects";
import {
  actionAccess,
  errorMessage,
  saving,
  type FormState,
} from "@/lib/request";
import type { ModuleContent } from "@/lib/types";

export type SaveResult = { version: number } | { error: string };
export type RevisionResult = { content: ModuleContent } | { error: string };

type SaveInput = {
  moduleId: number;
  content: ModuleContent;
  basedOnVersion: number;
};

function refresh(projectSlug: string) {
  revalidatePath(`/projects/${projectSlug}`, "layout");
}

export async function saveDraftAction(
  projectSlug: string,
  input: SaveInput,
): Promise<SaveResult> {
  return saving(async () => {
    try {
      const version = saveDraft(await actionAccess(projectSlug), input);
      refresh(projectSlug);
      return { version };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}

export async function publishAction(
  projectSlug: string,
  input: SaveInput,
): Promise<SaveResult> {
  return saving(async () => {
    try {
      const version = publishModule(await actionAccess(projectSlug), input);
      refresh(projectSlug);
      return { version };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}

export async function readRevisionAction(
  projectSlug: string,
  moduleId: number,
  version: number,
): Promise<RevisionResult> {
  try {
    const access = await actionAccess(projectSlug);
    return { content: readRevision(access, moduleId, version) };
  } catch (error) {
    return { error: errorMessage(error) };
  }
}

export async function discardEditsAction(
  projectSlug: string,
  moduleId: number,
): Promise<FormState> {
  return saving(async () => {
    try {
      discardEdits(await actionAccess(projectSlug), moduleId);
      refresh(projectSlug);
      return { message: "Unpublished edits discarded." };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}

export async function returnToReviewAction(
  projectSlug: string,
  moduleId: number,
): Promise<FormState> {
  return saving(async () => {
    try {
      returnToReview(await actionAccess(projectSlug), moduleId);
      refresh(projectSlug);
      return { message: "Marked as a draft for review." };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}

export async function createModuleAction(
  projectSlug: string,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  return saving(async () => {
    let created: { domainSlug: string; number: number };
    try {
      created = createModule(await actionAccess(projectSlug), {
        domainId: Number(data.get("domainId")),
        title: String(data.get("title") ?? ""),
      });
    } catch (error) {
      return { error: errorMessage(error) };
    }
    refresh(projectSlug);
    redirect(editorPath(projectSlug, created.domainSlug, created.number));
  });
}

export async function createDomainAction(
  projectSlug: string,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  return saving(async () => {
    try {
      const name = String(data.get("name") ?? "");
      createDomain(await actionAccess(projectSlug), {
        name,
        summary: String(data.get("summary") ?? ""),
      });
      refresh(projectSlug);
      return {
        message: `${name.trim()} added. You can now add modules to it.`,
      };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}

export async function deleteMediaAction(
  projectSlug: string,
  id: string,
): Promise<FormState> {
  return saving(async () => {
    try {
      deleteMedia(await actionAccess(projectSlug), id);
      refresh(projectSlug);
      return { message: "File deleted." };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}
