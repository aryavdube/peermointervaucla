"use server";

import { redirect } from "next/navigation";
import { currentUser, endLogin, saving, startLogin } from "@/lib/request";
import { demoEnabled } from "@/lib/access";
import { bestPathFor, safeNextPath } from "@/lib/paths";
import { listStaff } from "@/lib/projects";

/** Goes to the requested page, or to the project home if the role cannot open it. */
async function openAs(userId: number, next: string): Promise<never> {
  await startLogin(userId);
  const user = listStaff().find((person) => person.id === userId)!;
  redirect(bestPathFor(user, next));
}

/** Demo only. Signs in as the chosen fictional account and opens the requested page. */
export async function signInAs(data: FormData) {
  return saving(async () => {
    if (!demoEnabled()) redirect("/login");
    await openAs(Number(data.get("userId")), safeNextPath(data.get("next")));
  });
}

/** Changes role during a presentation and stays on the page when that is allowed. */
export async function switchAccount(data: FormData) {
  return saving(async () => {
    if (!demoEnabled()) redirect("/login");
    await openAs(Number(data.get("userId")), safeNextPath(data.get("next")));
  });
}

export async function signOutAction() {
  return saving(async () => {
    if (await currentUser()) await endLogin();
    redirect("/login");
  });
}
