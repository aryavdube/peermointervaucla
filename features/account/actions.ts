"use server";

import { redirect } from "next/navigation";
import { currentUser, endLogin, saving, startLogin } from "@/lib/request";
import { demoEnabled } from "@/lib/access";
import { bestPathFor, safeNextPath } from "@/lib/paths";
import { listStaff } from "@/lib/projects";

/** Demo only. Signs in as the chosen fictional account and opens the requested page. */
export async function signInAs(data: FormData) {
  return saving(async () => {
    if (!demoEnabled()) redirect("/login");
    await startLogin(Number(data.get("userId")));
    redirect(safeNextPath(data.get("next")));
  });
}

/** Changes role during a presentation and stays on the page when that is allowed. */
export async function switchAccount(data: FormData) {
  return saving(async () => {
    if (!demoEnabled()) redirect("/login");
    const userId = Number(data.get("userId"));
    const next = safeNextPath(data.get("next"));
    await startLogin(userId);
    const user = listStaff().find((person) => person.id === userId)!;
    redirect(bestPathFor(user, next));
  });
}

export async function signOutAction() {
  return saving(async () => {
    if (await currentUser()) await endLogin();
    redirect("/login");
  });
}
