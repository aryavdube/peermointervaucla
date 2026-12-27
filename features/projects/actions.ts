"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  addStaffAccount,
  addStudyId,
  assignableRoles,
  createProject,
  setMemberRole,
} from "@/lib/projects";
import {
  actionAccess,
  currentUser,
  errorMessage,
  saving,
  type FormState,
} from "@/lib/request";

export async function createProjectAction(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  return saving(async () => {
    let slug: string;
    try {
      const user = await currentUser();
      if (!user) return { error: "Your sign-in has ended. Sign in again." };
      slug = createProject(user, {
        name: String(data.get("name") ?? ""),
        description: String(data.get("description") ?? ""),
      });
    } catch (error) {
      return { error: errorMessage(error) };
    }
    redirect(`/projects/${slug}/admin/members`);
  });
}

export async function setRoleAction(
  projectSlug: string,
  userId: number,
  roleName: string,
): Promise<FormState> {
  return saving(async () => {
    try {
      const role = assignableRoles.find((value) => value === roleName) ?? null;
      setMemberRole(await actionAccess(projectSlug), userId, role);
      revalidatePath(`/projects/${projectSlug}/admin/members`);
      return { message: "Saved" };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}

export async function addStaffAction(
  projectSlug: string,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  return saving(async () => {
    try {
      const name = String(data.get("name") ?? "");
      addStaffAccount(await actionAccess(projectSlug), name);
      revalidatePath(`/projects/${projectSlug}/admin/members`);
      return { message: `${name.trim()} can now be given a role above.` };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}

export async function addStudyIdAction(
  projectSlug: string,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  return saving(async () => {
    try {
      const studyId = String(data.get("studyId") ?? "");
      addStudyId(await actionAccess(projectSlug), studyId);
      revalidatePath(`/projects/${projectSlug}/admin/members`);
      return { message: `${studyId.trim().toUpperCase()} added.` };
    } catch (error) {
      return { error: errorMessage(error) };
    }
  });
}
